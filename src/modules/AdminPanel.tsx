import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Key, 
  Database, 
  Cpu, 
  HardDrive, 
  ShieldAlert,
  Server,
  Activity,
  Zap,
  TrendingDown
} from 'lucide-react';

export default function AdminPanel() {
  const users = [
    { id: 1, name: 'Admin_Root', role: 'Superuser', status: 'Online', lastActive: 'Now' },
    { id: 2, name: 'Sec_Analyst_B', role: 'Analyst', status: 'Online', lastActive: '5m' },
    { id: 3, name: 'Audit_Watcher', role: 'Auditor', status: 'Offline', lastActive: '2d' },
    { id: 4, name: 'Dev_Ops_L', role: 'Operator', status: 'Offline', lastActive: '12h' },
  ];

  const systemMetrics = [
    { label: 'Neural Throughput', value: '85.4 GB/s', icon: Cpu, color: 'text-cyan-500' },
    { label: 'Disk Integrity', value: '100%', icon: HardDrive, color: 'text-green-500' },
    { label: 'Active Sessions', value: '1,204', icon: Users, color: 'text-blue-500' },
    { label: 'Blockchain Sync', value: 'Verifying...', icon: Database, color: 'text-purple-500' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center gap-4 mb-8">
        <Server className="w-10 h-10 text-cyan-400" />
        <div>
          <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">Security Control Hub</h2>
          <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mt-1">Direct Administrator Access Confirmed</p>
        </div>
      </div>

      {/* System Health Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {systemMetrics.map((m, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-slate-900/40 p-6 rounded-xl border border-slate-800 relative group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <m.icon className="w-16 h-16" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-2 font-mono">{m.label}</p>
            <h4 className="text-2xl font-black text-white font-mono uppercase">{m.value}</h4>
            <div className="mt-4 flex items-center gap-2">
               <span className={`w-1.5 h-1.5 rounded-full ${m.color.replace('text', 'bg')}`} />
               <span className="text-[9px] text-slate-500 font-bold uppercase">System Nominal</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Management */}
        <div className="lg:col-span-2 bg-slate-900/40 rounded-xl border border-slate-800 overflow-hidden">
          <div className="p-6 bg-slate-950/40 border-b border-slate-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Users className="text-cyan-400 w-5 h-5" />
              <h3 className="font-bold uppercase tracking-widest text-[11px] italic">Access Control List</h3>
            </div>
            <button className="text-[10px] font-bold text-cyan-400 hover:text-white transition-colors uppercase border border-cyan-400/20 px-3 py-1 rounded">View Full Registry</button>
          </div>
          <div className="p-2">
            <table className="w-full font-mono text-xs">
              <thead className="text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="p-4 text-left font-normal">Operator</th>
                  <th className="p-4 text-left font-normal">Rank</th>
                  <th className="p-4 text-left font-normal">Status</th>
                  <th className="p-4 text-left font-normal">Pulse</th>
                  <th className="p-4 text-right font-normal">Privileges</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/20">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-slate-800/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-400">
                           <Key className="w-4 h-4" />
                         </div>
                         <span className="text-white font-bold">{user.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-400">{user.role}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                        user.status === 'Online' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-slate-800 text-slate-500 border border-slate-700/30'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500">{user.lastActive}</td>
                    <td className="p-4 text-right">
                       <button className="text-cyan-500 hover:text-cyan-400 font-bold uppercase text-[10px]">Modify</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Security Summary */}
        <div className="space-y-6">
           <div className="glass rounded-2xl p-8 border border-slate-800/50 flex flex-col bg-red-500/[0.02]">
              <div className="flex items-center gap-3 mb-6">
                <ShieldAlert className="text-red-500 w-6 h-6" />
                <h3 className="font-bold uppercase tracking-widest text-sm italic">Critical Warnings</h3>
              </div>
              <div className="space-y-4">
                 <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10">
                    <p className="text-xs font-bold text-red-500 uppercase mb-1">Brute Force Cluster</p>
                    <p className="text-[10px] text-slate-400 font-mono">1,024 failed attempts from subnet 84.x.x.x</p>
                 </div>
                 <div className="p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/10">
                    <p className="text-xs font-bold text-yellow-500 uppercase mb-1">Untrusted Kernel Mod</p>
                    <p className="text-[10px] text-slate-400 font-mono">Unsigned driver detected in Node-A9</p>
                 </div>
              </div>
           </div>

           <div className="glass rounded-2xl p-8 border border-slate-800/50 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                <Activity className="w-full h-full text-cyan-500 p-8" />
              </div>
              <Zap className="w-12 h-12 text-cyan-400 mb-4" />
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-1">Neural Core Load</h4>
              <p className="text-4xl font-black text-white font-mono italic">24%</p>
              <div className="mt-4 flex gap-2">
                 <TrendingDown className="text-green-500 w-4 h-4" />
                 <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">-5% from median</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
