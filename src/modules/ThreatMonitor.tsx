import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, 
  Terminal, 
  Download, 
  ExternalLink, 
  Filter,
  Eye,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { io } from 'socket.io-client';

export default function ThreatMonitor() {
  const [threats, setThreats] = useState<any[]>([
    { id: 1, type: 'Malware Infiltration', severity: 'Critical', source: '89.162.145.2', target: 'Global Asset DB', status: 'Blocked', timestamp: new Date(Date.now() - 120000) },
    { id: 2, type: 'XSS Attack', severity: 'Medium', source: '201.21.32.11', target: 'Auth-Service/v1', status: 'Investigating', timestamp: new Date(Date.now() - 600000) },
    { id: 3, type: 'DDoS Burst', severity: 'High', source: 'Botnet-Node-G7', target: 'Edge Firewall 3', status: 'Mitigated', timestamp: new Date(Date.now() - 900000) },
  ]);

  useEffect(() => {
    const socket = io();
    socket.on('new-threat', (newThreat) => {
      setThreats(prev => [newThreat, ...prev].slice(0, 20));
    });
    return () => { socket.disconnect(); };
  }, []);

  const getSeverityColor = (sev: string) => {
    switch (sev.toLowerCase()) {
      case 'critical': return 'text-red-500 border-red-500/50 bg-red-500/10 shadow-[0_0_10px_rgba(239,68,68,0.3)]';
      case 'high': return 'text-orange-500 border-orange-500/50 bg-orange-500/10 shadow-[0_0_10px_rgba(249,115,22,0.3)]';
      case 'medium': return 'text-yellow-500 border-yellow-500/50 bg-yellow-500/10';
      default: return 'text-cyan-500 border-cyan-500/50 bg-cyan-500/10';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Threats', value: '42', icon: ShieldAlert, color: 'text-red-400' },
          { label: 'Mitigated (24h)', value: '1.2k', icon: Zap, color: 'text-cyan-400' },
          { label: 'Network Load', value: '14.8%', icon: Terminal, color: 'text-blue-400' },
          { label: 'Security Score', value: '98/100', icon: Eye, color: 'text-green-400' },
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="glass p-6 rounded-2xl border border-slate-800/50 flex items-center justify-between group hover:border-cyan-500/30 transition-all cursor-crosshair"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-1 font-mono">{stat.label}</p>
              <h3 className="text-3xl font-black text-white font-mono italic">{stat.value}</h3>
            </div>
            <div className={`${stat.color} opacity-40 group-hover:opacity-100 transition-opacity`}>
              <stat.icon className="w-8 h-8" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Threat Table */}
      <div className="glass rounded-xl border border-slate-800/50 overflow-hidden">
        <div className="p-6 border-b border-slate-800/50 flex items-center justify-between bg-slate-900/40 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-cyan-400 w-6 h-6" />
            <h2 className="text-xl font-bold uppercase italic tracking-wider">Intercepted Transmissions</h2>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
              <Download className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono">
            <thead>
              <tr className="bg-slate-900/40 border-b border-slate-800/50 text-[10px] text-slate-500 uppercase tracking-widest">
                <th className="px-6 py-4 font-normal">Timestamp</th>
                <th className="px-6 py-4 font-normal">Classification</th>
                <th className="px-6 py-4 font-normal">Origin Protocol</th>
                <th className="px-6 py-4 font-normal">Asset Target</th>
                <th className="px-6 py-4 font-normal">Risk Vector</th>
                <th className="px-6 py-4 font-normal">Status</th>
                <th className="px-6 py-4 font-normal">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              <AnimatePresence>
                {threats.map((threat) => (
                  <motion.tr 
                    key={threat.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="border-b border-slate-800/30 hover:bg-cyan-500/[0.03] transition-colors group"
                  >
                    <td className="px-6 py-5 text-slate-400">{new Date(threat.timestamp).toLocaleTimeString()}</td>
                    <td className="px-6 py-5 font-bold text-white uppercase">{threat.type}</td>
                    <td className="px-6 py-5 text-cyan-400/80">{threat.source || '8.8.8.8'}</td>
                    <td className="px-6 py-5">{threat.target}</td>
                    <td className="px-6 py-5">
                      <span className={`px-2 py-1 rounded border text-[10px] font-bold uppercase ${getSeverityColor(threat.severity)}`}>
                        {threat.severity}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${threat.status === 'Blocked' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                        <span className="text-slate-300 capitalize">{threat.status || 'Simulated'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button className="p-2 hover:text-cyan-400 transition-colors opacity-0 group-hover:opacity-100">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
