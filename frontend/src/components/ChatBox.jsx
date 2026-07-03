import { useState } from "react";
import { queryAPI } from "../services/api";
import SourceViewer from "./SourceViewer";

export default function ChatBox() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState(null);

  const handleAsk = async () => {
    const res = await queryAPI(query);
    setData(res.data);
  };

  return (
    <div>
      <h2>Ask Question</h2>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask something..."
      />

      <button onClick={handleAsk}>Ask</button>

      {data && (
        <>
          <h3>Answer:</h3>
          <p>{data.answer}</p>

          <SourceViewer sources={data.sources} />
        </>
      )}
    </div>
  );
}