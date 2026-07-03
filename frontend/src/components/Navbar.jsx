import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage }) {
  return (
    <nav className="w-full flex items-center justify-between p-4 glass-panel rounded-none border-t-0 border-x-0">
      {/* Left: Logo */}
      <div className="flex items-center gap-2 pl-4">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 shadow-lg shadow-purple-500/50 flex items-center justify-center">
          <div className="w-3 h-3 bg-white rounded-full translate-x-[-1px]"></div>
        </div>
        <span className="text-xl font-bold tracking-tight text-white">AvectorRag</span>
      </div>

      {/* Center: Menu Items */}
      <div className="hidden md:flex items-center gap-6 text-sm font-medium">
        <button 
          onClick={() => setCurrentPage?.('training')}
          className={`transition-colors ${currentPage === 'training' ? 'text-purple-400 font-semibold drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' : 'text-secondary hover:text-white'}`}
        >
          Training Data
        </button>
        <button 
          onClick={() => setCurrentPage?.('chat')}
          className={`flex items-center gap-1.5 transition-colors ${currentPage === 'chat' ? 'text-purple-400 font-semibold drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' : 'text-secondary hover:text-white'}`}
        >
          ✨ Instant Chat
        </button>
        <button className="text-secondary hover:text-white transition-colors">Embed Chatbot</button>
        <button className="text-secondary hover:text-white transition-colors">Leads</button>
      </div>

      {/* Right: Search, Notification, Profile */}
      <div className="flex items-center gap-3 pr-4">
        {/* Search */}
        <div className="relative group hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 group-focus-within:text-purple-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="glass-input pl-9 pr-4 py-1.5 w-48 text-sm text-primary placeholder:text-secondary focus:outline-none"
          />
        </div>
        
        {/* Icons */}
        <button className="p-2 ml-2 glass-pill text-white/70 hover:text-white">
          <Bell className="w-4 h-4" />
        </button>
        
        {/* Avatar */}
        <button className="w-8 h-8 rounded-full overflow-hidden border border-white/20 glass-pill flex items-center justify-center ml-2">
           <User className="w-5 h-5 text-white/80" />
        </button>
      </div>
    </nav>
  );
}
