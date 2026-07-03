def normalize(scores):
    if not scores:
        return scores

    min_s = min(scores)
    max_s = max(scores)

    if max_s == min_s:
        return [1.0 for _ in scores]

    return [(s - min_s) / (max_s - min_s) for s in scores]


def keyword_overlap(query, text):
    q_words = set(query.lower().split())
    t_words = set(text.lower().split())

    if not q_words:
        return 0

    return len(q_words & t_words) / len(q_words)


def hybrid_rank(pg_results, bm25_scores, query):
    contents = [row.content for row in pg_results]

    # Extract raw scores
    pg_scores = [float(row.rank) if row.rank else 0 for row in pg_results]
    bm_scores = list(bm25_scores)

    # 🔥 NORMALIZE BOTH
    pg_scores = normalize(pg_scores)
    bm_scores = normalize(bm_scores)

    ranked = []
    seen = set()

    for i, content in enumerate(contents):
        content = content.strip()

        # remove duplicates
        if content in seen:
            continue
        seen.add(content)

        key_score = keyword_overlap(query, content)

        final_score = (
            0.5 * pg_scores[i] +
            0.3 * bm_scores[i] +
            0.2 * key_score
        )

        ranked.append({
            "content": content,
            "score": final_score,
            "pg_score": pg_scores[i],
            "bm25_score": bm_scores[i],
            "keyword_score": key_score
        })

    ranked.sort(key=lambda x: x["score"], reverse=True)

    return ranked[:5]