import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lock, 
  Unlock, 
  Plus, 
  Trash2, 
  Power, 
  Globe, 
  ShieldCheck,
  Search,
  Settings2
} from 'lucide-react';

interface Rule {
  id: string;
  name: string;
  type: 'ALLOW' | 'BLOCK';
  port: string;
  protocol: string;
  status: 'Active' | 'Inactive';
  source: string;
}

export default function FirewallControls() {
  const [rules, setRules] = useState<Rule[]>([
    { id: '1', name: 'HTTP/HTTPS Inbound', type: 'ALLOW', port: '80, 443', protocol: 'TCP', status: 'Active', source: 'Any' },
    { id: '2', name: 'SSH Debug Access', type: 'BLOCK', port: '22', protocol: 'TCP', status: 'Inactive', source: '10.0.0.45' },
    { id: '3', name: 'Legacy API Endpoint', type: 'ALLOW', port: '8080', protocol: 'TCP', status: 'Active', source: 'Internal' },
    { id: '4', name: 'Database Port Lockdown', type: 'BLOCK', port: '5432', protocol: 'UDP', status: 'Active', source: 'Public-IP' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleStatus = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, status: r.status === 'Active' ? 'Inactive' : 'Active' } : r));
  };

  const deleteRule = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">Perimeter Defense</h2>
          <p className="text-slate-500 font-mono text-xs uppercase tracking-widest mt-1">Direct Kernel Access Protocol v2.4</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-3 px-6 py-3 bg-cyan-500 text-black font-bold uppercase text-xs tracking-widest rounded-lg hover:bg-cyan-400 active:scale-95 transition-all shadow-[0_0_20px_rgba(34,211,238,0.2)]"
        >
          <Plus className="w-4 h-4" />
          Inject New Rule
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Management */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-slate-900/40 rounded-xl p-8 border border-slate-800">
            <div className="flex items-center gap-3 mb-6">
              <Settings2 className="text-cyan-400 w-5 h-5" />
              <h3 className="font-bold uppercase tracking-widest text-[11px] italic">Global Logic</h3>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Deep Packet Inspection', active: true },
                { label: 'Heuristic Filtering', active: true },
                { label: 'Auto-Mitigation', active: false },
                { label: 'Stealth Mode Overlay', active: true },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">{item.label}</span>
                  <button className={`w-10 h-5 rounded-full relative transition-colors ${item.active ? 'bg-cyan-500' : 'bg-slate-800'}`}>
                    <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${item.active ? 'left-6' : 'left-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-8 border-slate-800/50 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <ShieldCheck className="w-24 h-24 text-green-500" />
             </div>
             <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Defense Status</h3>
             <p className="text-4xl font-black text-green-400 font-mono italic">FORTIFIED</p>
             <p className="text-[10px] text-slate-500 mt-4 leading-relaxed font-mono uppercase">
               Last kernel sync: {new Date().toLocaleTimeString()}
             </p>
          </div>
        </div>

        {/* Right Column: Rules List */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-slate-900/40 rounded-xl border border-slate-800 overflow-hidden flex flex-col shadow-2xl">
            <div className="p-4 bg-slate-950/40 border-b border-slate-800/50 flex items-center justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Filter rules..." 
                  className="w-full bg-slate-900/50 border border-slate-800 rounded py-2 pl-10 pr-4 text-[10px] text-white outline-none focus:border-cyan-500/50 uppercase tracking-widest font-mono"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-800/30">
              <AnimatePresence>
                {rules.map((rule) => (
                  <motion.div 
                    key={rule.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="p-6 flex items-center justify-between hover:bg-slate-800/20 group transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                        rule.type === 'ALLOW' ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'
                      }`}>
                        {rule.type === 'ALLOW' ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">{rule.name}</h4>
                        <div className="flex items-center gap-3 mt-1 font-mono text-[10px] text-slate-500 uppercase">
                          <span className="text-cyan-400/60 font-bold">{rule.protocol}</span>
                          <span>Port: {rule.port}</span>
                          <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {rule.source}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <span className={`text-[10px] font-black uppercase tracking-widest ${
                          rule.status === 'Active' ? 'text-green-400' : 'text-slate-600'
                        }`}>
                          {rule.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => toggleStatus(rule.id)}
                          className={`p-2 rounded-lg border transition-all ${
                            rule.status === 'Active' ? 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5' : 'border-slate-800 text-slate-600 hover:text-cyan-400 hover:border-cyan-500/30'
                          }`}
                        >
                          <Power className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteRule(rule.id)}
                          className="p-2 rounded-lg border border-slate-800 text-slate-600 hover:text-red-500 hover:border-red-500/30 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
