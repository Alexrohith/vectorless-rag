import React, { useState, useRef, useEffect } from 'react';
import ChatInput from '../components/ChatInput';
import ChatMessage from '../components/ChatMessage';
import ModeSelector from '../components/ModeSelector';
import { queryAPI } from '../services/api';

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await queryAPI(userMessage);
      const data = response.data;
      
      let aiText = data.answer || "Processing complete.";
      
      // Formatting sources if they exist (optional fallback)
      if (data.sources && data.sources.length > 0) {
          aiText += "\n\nSources:\n" + data.sources.map(s => `- ${s}`).join("\n");
      }

      setMessages((prev) => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      console.error("API error:", error);
      setMessages((prev) => [
        ...prev, 
        { role: 'ai', text: 'Sorry, I encountered an error connecting to the server. Please check if the backend is running.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-hidden flex flex-col items-center px-4 w-full max-w-5xl mx-auto relative h-full">
        
        {messages.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center w-full mt-[-10vh]">
            <div className="w-12 h-12 mb-6 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 shadow-lg shadow-purple-500/50 flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-full translate-x-[1px]"></div>
            </div>
            <h1 className="text-4xl text-primary font-semibold mb-2 drop-shadow-lg">Hi, I'm AvectorRag</h1>
            <p className="text-secondary text-lg mb-12">How can I help you today?</p>
            
            <div className="w-full max-w-4xl relative z-20">
              <div className="glass-panel p-[2px] rounded-3xl">
                <ChatInput 
                  value={input} 
                  onChange={setInput} 
                  onSend={handleSend} 
                  isLoading={isLoading} 
                />
              </div>
              <ModeSelector />
            </div>
          </div>
        ) : (
          /* Chat State */
          <div className="flex flex-col w-full h-full relative">
            <div className="flex-1 w-full overflow-y-auto pr-4 custom-scrollbar">
              <div className="mt-4 mb-4 space-y-4">
                {messages.map((msg, idx) => (
                  <ChatMessage key={idx} role={msg.role} text={msg.text} />
                ))}
                {isLoading && (
                  <ChatMessage role="ai" text="Thinking..." />
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Fixed at Bottom */}
            <div className="w-full pt-4 sticky bottom-0 z-10">
              <div className="glass-panel p-[2px] rounded-3xl backdrop-blur-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
                <ChatInput 
                  value={input} 
                  onChange={setInput} 
                  onSend={handleSend} 
                  isLoading={isLoading} 
                />
              </div>
              <div className="pb-2">
                 <ModeSelector />
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
