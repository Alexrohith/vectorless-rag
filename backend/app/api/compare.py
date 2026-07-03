from fastapi import APIRouter
from app.db.session import SessionLocal

# vectorless
from app.services.retrieval import postgres_search
from app.services.bm25 import BM25Engine
from app.services.ranking import hybrid_rank

# vector
from app.services.vector.vector_retrieval import vector_search
from app.services.vector.store import vectordb  # 🔥 FIXED

# shared
from app.services.context_builder import build_context
from app.services.ollama import generate

import time

router = APIRouter()
bm25 = BM25Engine()


@router.post("/compare")
async def compare(q: str):
    db = SessionLocal()

    print("🔥 VECTOR DB SIZE:", len(vectordb.texts))  # DEBUG

    # -------------------------
    # VECTORLESS
    # -------------------------
    start_vl = time.time()

    pg_results = postgres_search(db, q)

    if pg_results:
        corpus = [r.content for r in pg_results]
        bm25.load(corpus)
        bm_scores = bm25.score(q)

        vl_ranked = hybrid_rank(pg_results, bm_scores, q)
        vl_context = build_context(vl_ranked)

        vl_answer = generate(f"""
Answer ONLY from context.

Context:
{vl_context}

Question:
{q}
""")
    else:
        vl_answer = "No data"
        vl_ranked = []

    vl_time = time.time() - start_vl

    # -------------------------
    # VECTOR
    # -------------------------
    start_vec = time.time()

    vec_results = vector_search(vectordb, q)

    if vec_results:
        vec_context = build_context(vec_results)

        vec_answer = generate(f"""
Answer ONLY from context.

Context:
{vec_context}

Question:
{q}
""")
    else:
        vec_answer = "No data"
    
    vec_time = time.time() - start_vec

    return {
        "query": q,
        "vectorless": {
            "answer": vl_answer,
            "sources": vl_ranked,
            "latency": vl_time
        },
        "vector": {
            "answer": vec_answer,
            "sources": vec_results,
            "latency": vec_time
        }
    }