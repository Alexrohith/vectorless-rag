from sqlalchemy import text

def postgres_search(db, query):
    sql = text("""
        SELECT id, content,
        ts_rank(to_tsvector('english', content), plainto_tsquery(:query)) AS rank
        FROM chunks
        WHERE to_tsvector('english', content) @@ plainto_tsquery(:query)
        ORDER BY rank DESC
        LIMIT 20;
    """)

    result = db.execute(sql, {"query": query})
    return result.fetchall()