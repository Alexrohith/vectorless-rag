import React, { useState, useRef } from 'react';
import { UploadCloud, CheckCircle2, FileVideo, FileText, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TrainingData() {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | uploading | success | error
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      addFiles(e.target.files);
    }
  };

  const addFiles = (newFiles) => {
    const validFiles = Array.from(newFiles).filter(f => 
      f.type.includes('pdf') || f.type.includes('text') || f.name.endsWith('.docx')
    );
    setFiles(prev => [...prev, ...validFiles]);
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setStatus('uploading');

    try {
      // Ingest each document sequentially or parallel. Sequential for safety.
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        
        await fetch('http://localhost:8000/upload', {
          method: 'POST',
          body: formData,
        });
      }
      setStatus('success');
      setFiles([]);
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center px-4 w-full max-w-5xl mx-auto h-full">
      <div className="w-full max-w-2xl mt-8">
        <h1 className="text-3xl text-primary font-semibold mb-2 drop-shadow-md">Training Data</h1>
        <p className="text-secondary text-lg mb-8">Upload documents to expand AvectorRag's knowledge base.</p>

        <div className="glass-panel p-8">
          <form 
            onDragEnter={handleDrag} 
            onSubmit={e => e.preventDefault()}
            className="w-full"
          >
            <div 
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`relative flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-2xl transition-all duration-300 ${
                dragActive ? 'border-purple-400 bg-purple-500/10' : 'border-white/20 hover:border-white/40 hover:bg-white/5'
              }`}
            >
              <input 
                ref={inputRef}
                type="file"
                multiple
                accept=".txt,.pdf,.docx"
                onChange={handleChange}
                className="hidden"
              />
              
              <div className="w-16 h-16 rounded-full glass-pill flex items-center justify-center mb-4 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                <UploadCloud className="w-8 h-8" />
              </div>
              
              <h3 className="text-xl font-medium text-white mb-2">Drag & Drop files here</h3>
              <p className="text-white/50 text-sm mb-6">Supported: PDF, TXT, DOCX</p>
              
              <button 
                onClick={() => inputRef.current?.click()}
                className="px-6 py-2.5 rounded-full text-white font-medium bg-white/10 hover:bg-white/20 transition-colors border border-white/10"
              >
                Browse Files
              </button>
            </div>
          </form>

          {/* File List */}
          <AnimatePresence>
            {files.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 space-y-3"
              >
                {files.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl glass-card border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/5 text-purple-300">
                        {file.type.includes('pdf') ? <FileText className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white/90 truncate max-w-[200px] sm:max-w-xs">{file.name}</p>
                        <p className="text-xs text-white/40">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                      className="text-white/40 hover:text-red-400 p-2"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Button */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={handleUpload}
              disabled={files.length === 0 || status === 'uploading'}
              className="px-8 py-2.5 flex items-center gap-2 rounded-full glass-button-glow font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'idle' && 'Process & Ingest'}
              {status === 'uploading' && <><Loader2 className="w-5 h-5 animate-spin" /> Ingesting...</>}
              {status === 'success' && <><CheckCircle2 className="w-5 h-5" /> Done</>}
              {status === 'error' && 'Retry'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
