import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Terminal, 
  Clock, 
  User, 
  Globe, 
  ShieldCheck,
  FileText,
  Download
} from 'lucide-react';

export default function ActivityLogs() {
  const logs = [
    { id: 1, user: 'Admin_Root', action: 'FIREWALL_UPDATE', resource: 'Rule #402', ip: '192.168.1.104', timestamp: '2024-05-20 14:32:11' },
    { id: 2, user: 'Sys_Svc_Auth', action: 'TOKEN_REFRESH', resource: 'Node-77-G', ip: '127.0.0.1', timestamp: '2024-05-20 14:31:05' },
    { id: 3, user: 'Sec_Analyst_B', action: 'SCAN_INITIATE', resource: 'Asset-Public-LB', ip: '10.50.2.14', timestamp: '2024-05-20 14:28:55' },
    { id: 4, user: 'Guest_220', action: 'ACCESS_DENIED', resource: 'Internal_Wiki', ip: '172.2.14.88', timestamp: '2024-05-20 14:22:12' },
    { id: 5, user: 'Admin_Root', action: 'THREAT_NEUTRALIZE', resource: 'Malware-Vector-9', ip: '192.168.1.104', timestamp: '2024-05-20 14:15:33' },
    { id: 6, user: 'Sys_Svc_Backup', action: 'DATA_SYNC', resource: 'Vault-Primary', ip: '10.0.4.1', timestamp: '2024-05-20 14:10:00' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
            <Terminal className="text-cyan-400 w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter leading-none">Journal of Operations</h2>
            <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mt-1">Immutable Ledger Phase IV</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 font-bold uppercase text-[10px] tracking-widest rounded transition-colors hover:text-cyan-400 border border-slate-700">
           <Download className="w-4 h-4" />
           Export CSV Metadata
        </button>
      </div>

      <div className="bg-slate-900/40 rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-slate-800/50 bg-slate-900/40 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Query the ledger (e.g. action:NEUTRALIZE ip:192.*)" 
              className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500/50 rounded py-3 pl-12 pr-4 text-xs text-slate-200 outline-none font-mono"
            />
          </div>
          <div className="flex gap-2">
             <button className="px-4 py-2 rounded border border-slate-700 bg-slate-900/40 text-[10px] font-bold uppercase text-slate-400 hover:text-white transition-colors">By Severity</button>
             <button className="px-4 py-2 rounded border border-slate-700 bg-slate-900/40 text-[10px] font-bold uppercase text-slate-400 hover:text-white transition-colors">System Events</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono">
            <thead>
              <tr className="bg-slate-900/60 border-b border-slate-800/50 text-[10px] text-slate-500 uppercase tracking-widest">
                <th className="px-8 py-5">Sequence</th>
                <th className="px-8 py-5">Origin Host</th>
                <th className="px-8 py-5">Entity</th>
                <th className="px-8 py-5">Directive</th>
                <th className="px-8 py-5">Resource Target</th>
                <th className="px-8 py-5">Status</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {logs.map((log, i) => (
                <motion.tr 
                  key={log.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-slate-800/30 hover:bg-slate-800/20 group cursor-default"
                >
                  <td className="px-8 py-5 text-slate-500">{log.timestamp}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-cyan-400/80">
                      <Globe className="w-3 h-3" />
                      {log.ip}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                     <span className="flex items-center gap-2 text-white font-bold">
                       <User className="w-3 h-3 text-slate-500" />
                       {log.user}
                     </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-2 py-0.5 rounded border text-[9px] font-black tracking-tight ${
                      log.action.includes('DENIED') ? 'border-red-500/50 text-red-400' : 
                      log.action.includes('NEUTRALIZE') || log.action.includes('UPDATE') ? 'border-cyan-500/50 text-cyan-400' : 
                      'border-slate-700 text-slate-400'
                    }`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-slate-300 italic">{log.resource}</td>
                  <td className="px-8 py-5">
                     <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-green-500 opacity-50" />
                        <span className="text-[10px] uppercase text-slate-500 font-bold">VERIFIED</span>
                     </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 bg-slate-900/40 border-t border-slate-800/50 flex justify-center">
           <div className="flex gap-1">
             {[1, 2, 3, '...', 42].map((p, i) => (
                <button key={i} className={`w-8 h-8 rounded border font-mono text-xs flex items-center justify-center transition-colors ${
                  p === 1 ? 'border-cyan-500 bg-cyan-500/20 text-cyan-400' : 'border-slate-800 text-slate-500 hover:text-white'
                }`}>
                  {p}
                </button>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
