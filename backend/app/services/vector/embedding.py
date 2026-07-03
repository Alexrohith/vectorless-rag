from sentence_transformers import SentenceTransformer

# 🔥 LOAD ONCE
model = SentenceTransformer("all-MiniLM-L6-v2")


def embed_texts(texts):
    if not texts:
        return []
    return model.encode(texts)


def embed_query(query):
    return model.encode([query])[0]