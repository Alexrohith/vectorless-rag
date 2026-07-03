import React from 'react';
import { Paperclip, Mic, SendHorizontal } from 'lucide-react';

export default function ChatInput({ value, onChange, onSend, isLoading }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-6">
      <div className="relative flex items-center w-full glass-input px-3 py-2">
        {/* Attach Button */}
        <button className="p-2 text-white/50 hover:text-white transition-colors rounded-full hover:bg-white/10">
          <Paperclip className="w-5 h-5" />
        </button>

        {/* Input Field */}
        <div className="flex-1 mx-2">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything..."
            className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/40 resize-none max-h-32 pt-2"
            rows="1"
            style={{ minHeight: '40px' }}
          />
        </div>

        {/* Right Buttons */}
        <div className="flex items-center gap-2">
          <button className="p-2 text-white/50 hover:text-white transition-colors rounded-full hover:bg-white/10">
            <Mic className="w-5 h-5" />
          </button>
          <button 
            onClick={onSend}
            disabled={!value.trim() || isLoading}
            className="w-10 h-10 flex items-center justify-center rounded-full glass-button-glow text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <SendHorizontal className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
