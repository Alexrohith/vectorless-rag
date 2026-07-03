import requests
import csv
import numpy as np
from sentence_transformers import SentenceTransformer, util

API_URL = "http://127.0.0.1:8000/compare"

model = SentenceTransformer("all-MiniLM-L6-v2")

queries = [
    "what is yolo",
    "what are yolo features",
    "advantages of yolo",
    "what is object detection",
    "how does yolo work",
]


# -------------------------
# METRICS
# -------------------------

def keyword_overlap(query, text):
    q = set(query.lower().split())
    t = set(text.lower().split())
    return len(q & t) / len(q) if q else 0


def answer_length(ans):
    return len(ans.split())


def faithfulness(answer, sources):
    source_text = " ".join([s["content"] for s in sources]).lower()
    words = answer.lower().split()
    if not words:
        return 0
    return sum(1 for w in words if w in source_text) / len(words)


def diversity(sources):
    contents = [s["content"] for s in sources]
    return len(set(contents)) / len(contents) if contents else 0


def redundancy(answer):
    words = answer.split()
    return len(set(words)) / len(words) if words else 0


def context_coverage(answer, sources):
    context = " ".join([s["content"] for s in sources]).lower()
    words = answer.lower().split()
    if not context or not words:
        return 0
    return sum(1 for w in words if w in context) / len(words)


def semantic_relevance(query, sources):
    if not sources:
        return 0

    q_emb = model.encode(query, convert_to_tensor=True)
    scores = []

    for s in sources:
        c_emb = model.encode(s["content"], convert_to_tensor=True)
        sim = util.cos_sim(q_emb, c_emb).item()
        scores.append(sim)

    return np.mean(scores) if scores else 0


def retrieval_success(sources):
    return 1 if sources else 0


# -------------------------
# RUN
# -------------------------

results = []

for q in queries:
    print(f"\n🔍 {q}")

    try:
        res = requests.post(API_URL, params={"q": q}, timeout=60)
        data = res.json()

        vl = data["vectorless"]
        vec = data["vector"]

        vl_ans = vl["answer"]
        vec_ans = vec["answer"]

        vl_src = vl["sources"]
        vec_src = vec["sources"]

        row = {
            "query": q,

            # latency
            "vl_latency": vl["latency"],
            "vec_latency": vec["latency"],

            # length
            "vl_len": answer_length(vl_ans),
            "vec_len": answer_length(vec_ans),

            # overlap
            "vl_overlap": keyword_overlap(q, vl_ans),
            "vec_overlap": keyword_overlap(q, vec_ans),

            # faithfulness
            "vl_faith": faithfulness(vl_ans, vl_src),
            "vec_faith": faithfulness(vec_ans, vec_src),

            # NEW METRICS 🔥
            "vl_diversity": diversity(vl_src),
            "vec_diversity": diversity(vec_src),

            "vl_redundancy": redundancy(vl_ans),
            "vec_redundancy": redundancy(vec_ans),

            "vl_coverage": context_coverage(vl_ans, vl_src),
            "vec_coverage": context_coverage(vec_ans, vec_src),

            "vl_semantic": semantic_relevance(q, vl_src),
            "vec_semantic": semantic_relevance(q, vec_src),

            "vl_success": retrieval_success(vl_src),
            "vec_success": retrieval_success(vec_src),
        }

        results.append(row)
        print("✅ done")

    except Exception as e:
        print("❌ error:", e)


# -------------------------
# SAVE
# -------------------------

if results:
    with open("evaluation_results.csv", "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=results[0].keys())
        writer.writeheader()
        writer.writerows(results)

    print("\n📊 saved to evaluation_results.csv")
else:
    print("❌ no results")