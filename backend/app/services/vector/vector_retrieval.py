from app.services.vector.embedding import embed_query


def vector_search(vectordb, query):
    q_emb = embed_query(query)
    return vectordb.search(q_emb)