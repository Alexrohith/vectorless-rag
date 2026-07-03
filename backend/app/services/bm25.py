from rank_bm25 import BM25Okapi

class BM25Engine:
    def __init__(self):
        self.corpus = []
        self.tokenized = []
        self.model = None

    def load(self, texts):
        self.corpus = texts
        self.tokenized = [doc.split() for doc in texts]
        self.model = BM25Okapi(self.tokenized)

    def score(self, query):
        tokens = query.split()
        return self.model.get_scores(tokens)