export default function SourceViewer({ sources }) {
  return (
    <div>
      <h3>Sources</h3>

      {sources.map((s, i) => (
        <div key={i} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <p>{s.content.slice(0, 250)}...</p>

          <small>
            Score: {s.score.toFixed(2)} |
            PG: {s.pg_score.toFixed(2)} |
            BM25: {s.bm25_score.toFixed(2)}
          </small>
        </div>
      ))}
    </div>
  );
}