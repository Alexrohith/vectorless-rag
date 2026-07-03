import faiss
import numpy as np


class VectorDB:
    def __init__(self, dim=384):
        self.index = faiss.IndexFlatL2(dim)
        self.texts = []

    def add(self, embeddings, texts):
        if len(embeddings) == 0:
            return

        self.index.add(np.array(embeddings).astype("float32"))
        self.texts.extend(texts)

    def search(self, query_embedding, top_k=5):
        if len(self.texts) == 0:
            return []

        D, I = self.index.search(
            np.array([query_embedding]).astype("float32"),
            top_k
        )

        results = []

        for idx, dist in zip(I[0], D[0]):
            if idx < len(self.texts):
                # 🔥 convert L2 distance → similarity
                score = 1 / (1 + dist)

                results.append({
                    "content": self.texts[idx],
                    "score": float(score)
                })

        return results