import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scan, 
  Terminal, 
  AlertCircle, 
  CheckCircle2, 
  Cpu,
  RefreshCcw,
  Zap
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

export default function AISecurityScanner() {
  const [input, setInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [severity, setSeverity] = useState<'None' | 'Low' | 'Medium' | 'High'>('None');

  const runAIScan = async () => {
    if (!input.trim()) return;
    setIsScanning(true);
    setReport(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `System: You are an elite AI cybersecurity analyst. Analyze the following logs/code for vulnerabilities, backdoors, or suspicious patterns. Provide a technical report in markdown including severity level (Low, Medium, High, Critical), list of findings, and remediation steps.
      
      Target Data:
      ${input}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      const text = response.text || "Scan failed to produce a readable result.";
      setReport(text);
      
      // Heuristic for severity
      if (text.toLowerCase().includes('critical') || text.toLowerCase().includes('high')) setSeverity('High');
      else if (text.toLowerCase().includes('medium')) setSeverity('Medium');
      else setSeverity('Low');

    } catch (error) {
      console.error("AI Scan Error:", error);
      setReport("## SYSTEM FAILURE\nAI core unreachable. Please check link integrity.");
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
      {/* Left Pane: Input */}
      <div className="space-y-6">
        <div className="bg-slate-900/40 rounded-xl p-8 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500/0 via-cyan-500 to-cyan-500/0 opacity-30" />
          
          <div className="flex items-center gap-4 mb-6">
            <Cpu className="text-cyan-400 w-8 h-8" />
            <div>
              <h2 className="text-xl font-bold uppercase tracking-tight text-white mb-1 italic">Neural Analysis Core</h2>
              <p className="text-xs text-slate-500 font-mono">Feed raw transmission data for deep packet inspection.</p>
            </div>
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-80 bg-slate-950/80 border border-slate-800 rounded-lg p-4 font-mono text-sm text-cyan-50/70 focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-700 custom-scrollbar"
            placeholder="// Paste code snippet, access logs, or network packets here..."
          />

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[10px] uppercase font-mono text-slate-500">
              <Zap className="w-3 h-3 text-cyan-500" />
              <span>Token Load: {(input.length / 10).toFixed(0)} GPT-eq</span>
            </div>
            
            <button
              onClick={runAIScan}
              disabled={isScanning || !input}
              className={`flex items-center gap-3 px-8 py-3 rounded-lg font-bold uppercase tracking-widest text-sm transition-all shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] ${
                isScanning || !input
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
                : 'bg-cyan-500 text-black hover:bg-cyan-400 active:scale-95'
              }`}
            >
              {isScanning ? (
                <>
                  <RefreshCcw className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Scan className="w-4 h-4" />
                  Initiate AI Scan
                </>
              )}
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="glass rounded-2xl p-6 border border-yellow-500/10 bg-yellow-500/[0.02]">
          <div className="flex gap-4">
            <AlertCircle className="text-yellow-500 w-6 h-6 flex-shrink-0" />
            <p className="text-sm text-yellow-500/80 italic leading-relaxed">
              NOTICE: The AI Security Scanner uses heuristic neural networks. All findings should be verified against legacy protocol standards before neutralizing targets.
            </p>
          </div>
        </div>
      </div>

      {/* Right Pane: Report */}
      <div className="glass rounded-2xl border border-slate-800/50 flex flex-col overflow-hidden relative shadow-2xl">
        <div className="p-6 border-b border-slate-800/50 bg-slate-900/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Terminal className="text-green-400 w-6 h-6" />
            <h2 className="text-xl font-bold uppercase italic tracking-wider">Analysis Metadata</h2>
          </div>
          {severity !== 'None' && (
            <span className={`px-3 py-1 rounded text-[10px] font-bold uppercase border ${
              severity === 'High' ? 'text-red-500 border-red-500/50 bg-red-500/10' :
              severity === 'Medium' ? 'text-yellow-500 border-yellow-500/50 bg-yellow-500/10' :
              'text-cyan-500 border-cyan-500/50 bg-cyan-500/10'
            }`}>
              SYSTEM RISK: {severity}
            </span>
          )}
        </div>

        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar bg-black/40">
          <div className="markdown-body font-mono text-slate-300">
            {report ? (
              <ReactMarkdown>{report}</ReactMarkdown>
            ) : (
              <div className="h-full flex flex-col items-center justify-center opacity-30">
                <Scan className="w-16 h-16 mb-4 animate-pulse" />
                <p className="uppercase tracking-[0.3em] text-xs">Waiting for sequence data...</p>
              </div>
            )}
          </div>
        </div>

        {/* Animated Scanning Effect */}
        {isScanning && (
          <div className="absolute inset-0 bg-cyan-500/5 pointer-events-none flex flex-col items-center justify-center">
            <div className="w-full h-px bg-cyan-400 shadow-[0_0_15px_cyan] absolute top-1/4 animate-[scan_2s_linear_infinite]" />
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
               className="opacity-20 translate-y-[-50%]"
            >
              <Cpu className="w-64 h-64 text-cyan-400" />
            </motion.div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
        .markdown-body h1, .markdown-body h2, .markdown-body h3 {
          color: white;
          text-transform: uppercase;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
          font-weight: 800;
          font-style: italic;
        }
        .markdown-body h2 { font-size: 1.25rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.25rem; }
        .markdown-body ul { list-style: square; padding-left: 1.5rem; margin: 1rem 0; }
        .markdown-body li { margin-bottom: 0.5rem; }
        .markdown-body p { margin-bottom: 1rem; line-height: 1.6; }
        .markdown-body strong { color: var(--neon-cyan); }
      `}} />
    </div>
  );
}
