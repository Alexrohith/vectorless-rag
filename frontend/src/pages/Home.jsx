import { useState } from "react";
import MainLayout from "../layout/MainLayout";
import GlassCard from "../components/GlassCard";
import GlassButton from "../components/GlassButton";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input) return;

    const newMsg = { role: "user", text: input };
    setMessages([...messages, newMsg]);

    // Fake AI response (replace later)
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { role: "ai", text: "This is a RAG response with sources." }
      ]);
    }, 500);

    setInput("");
  };

  return (
    <MainLayout
      rightPanel={
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Sources</h2>
          <GlassCard>
            <p className="text-sm text-white/70">
              Example retrieved chunk...
            </p>
          </GlassCard>
        </div>
      }
    >
      {/* CHAT AREA */}
      <GlassCard className="flex-1 overflow-y-auto space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl max-w-[70%] ${
              msg.role === "user"
                ? "ml-auto bg-purple-500/30"
                : "bg-white/10"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </GlassCard>

      {/* INPUT */}
      <GlassCard className="flex items-center gap-3">
        <input
          className="flex-1 bg-transparent outline-none text-white placeholder:text-white/50"
          placeholder="Ask anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <GlassButton className="glow" onClick={sendMessage}>
          Send
        </GlassButton>
      </GlassCard>
    </MainLayout>
  );
}