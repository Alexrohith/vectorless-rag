import React from 'react';
import { motion } from 'framer-motion';

export default function ChatMessage({ role, text }) {
  const isUser = role === 'user';
  const isThinking = text === 'Thinking...';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`w-full flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div 
        className={`max-w-[75%] px-5 py-4 text-[15px] leading-relaxed glass-card ${
          isUser 
            ? 'bg-purple-500/10 border-purple-400/20 rounded-br-sm' 
            : 'rounded-bl-sm border-white/10'
        }`}
      >
        {isThinking ? (
          <div className="flex gap-1.5 items-center h-6">
            <motion.div className="w-2 h-2 bg-purple-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
            <motion.div className="w-2 h-2 bg-purple-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
            <motion.div className="w-2 h-2 bg-purple-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
          </div>
        ) : (
          <p className="whitespace-pre-wrap text-white/90 font-light">{text}</p>
        )}
      </div>
    </motion.div>
  );
}
