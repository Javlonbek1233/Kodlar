import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  Crosshair, 
  ShieldAlert, 
  Wifi, 
  MapPin,
  Lock,
  Activity
} from 'lucide-react';

export default function AttackMap() {
  const [attacks, setAttacks] = useState<any[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sample data points (simplified for the visual map)
  const locations = [
    { name: 'US-East-1', x: 220, y: 150 },
    { name: 'EU-Central', x: 480, y: 120 },
    { name: 'APAC-South', x: 700, y: 250 },
    { name: 'SA-East', x: 300, y: 320 },
    { name: 'CN-North', x: 750, y: 140 },
    { name: 'RU-West', x: 550, y: 90 },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const sourceIdx = Math.floor(Math.random() * locations.length);
      let targetIdx = Math.floor(Math.random() * locations.length);
      while(targetIdx === sourceIdx) targetIdx = Math.floor(Math.random() * locations.length);

      const source = locations[sourceIdx];
      const target = locations[targetIdx];

      const newAttack = {
        id: Date.now(),
        source,
        target,
        type: ['DDoS', 'SQLi', 'BruteForce', 'Exploit'][Math.floor(Math.random() * 4)],
        severity: ['High', 'Critical', 'Medium'][Math.floor(Math.random() * 3)],
      };

      setAttacks(prev => [...prev, newAttack].slice(-10));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 pb-12">
      {/* Map visualization */}
      <div className="bg-slate-900/40 rounded-xl p-8 border border-slate-800 relative min-h-[600px] overflow-hidden group">
        <div className="absolute top-8 left-8 flex items-center gap-4 z-10">
          <div className="w-12 h-12 rounded bg-cyan-500/20 flex items-center justify-center border border-cyan-400">
            <Globe className="text-cyan-400 w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-black italic uppercase tracking-tighter text-white">Global Attack Vectors</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">Live Feed Sub-Link 04</p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-8 left-8 space-y-3 z-10 hidden md:block">
          <div className="flex items-center gap-3 glass p-3 rounded-lg border-slate-800/50">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_red]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Critical Breach</span>
          </div>
          <div className="flex items-center gap-3 glass p-3 rounded-lg border-slate-800/50 text-cyan-400">
            <ShieldAlert className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Mitigation Active</span>
          </div>
        </div>

        {/* SVG Map Container */}
        <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity">
          <svg viewBox="0 0 1000 500" className="w-full h-full">
            {/* Simple Stylized Continents */}
            <path d="M100 100 Q 200 50 300 150 T 400 300 T 200 400 T 50 250 Z" fill="rgba(34,211,238,0.1)" stroke="rgba(34,211,238,0.3)" />
            <path d="M450 80 Q 600 50 700 120 T 650 250 T 500 200 Z" fill="rgba(34,211,238,0.1)" stroke="rgba(34,211,238,0.3)" />
            <path d="M700 200 Q 850 250 800 400 T 700 350 Z" fill="rgba(34,211,238,0.1)" stroke="rgba(34,211,238,0.3)" />
            <path d="M150 350 Q 250 400 150 480 Z" fill="rgba(34,211,238,0.1)" stroke="rgba(34,211,238,0.3)" />

            {/* Grid */}
            {[...Array(20)].map((_, i) => (
              <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="500" stroke="rgba(34,211,238,0.05)" strokeWidth="1" />
            ))}
            {[...Array(10)].map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 50} x2="1000" y2={i * 50} stroke="rgba(34,211,238,0.05)" strokeWidth="1" />
            ))}

            {/* Hotspots */}
            {locations.map((loc, i) => (
              <g key={i}>
                <circle cx={loc.x} cy={loc.y} r="4" fill="var(--neon-cyan)" />
                <circle cx={loc.x} cy={loc.y} r="10" fill="transparent" stroke="var(--neon-cyan)" strokeWidth="1" className="animate-ping" style={{ animationDuration: '3s' }} />
                <text x={loc.x + 8} y={loc.y + 4} fontSize="10" fill="rgba(34,211,238,0.6)" className="font-mono uppercase">{loc.name}</text>
              </g>
            ))}

            {/* Attack Lines */}
            <AnimatePresence>
              {attacks.map((attack) => (
                <g key={attack.id}>
                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                    d={`M ${attack.source.x} ${attack.source.y} Q ${(attack.source.x + attack.target.x) / 2} ${(attack.source.y + attack.target.y) / 2 - 100} ${attack.target.x} ${attack.target.y}`}
                    fill="none"
                    stroke={attack.severity === 'Critical' ? '#ef4444' : '#f97316'}
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    className="drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                  />
                  <motion.circle
                    initial={{ offset: 0, opacity: 0 }}
                    animate={{ 
                      cx: [attack.source.x, attack.target.x], 
                      cy: [attack.source.y, attack.target.y],
                      opacity: [0, 1, 0]
                    }}
                    transition={{ duration: 1.5, ease: "linear" }}
                    r="3"
                    fill="white"
                  />
                </g>
              ))}
            </AnimatePresence>
          </svg>
        </div>

        {/* Active Session Overlay */}
        <div className="absolute top-8 right-8 text-right font-mono space-y-1">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">Active Ingress Points</p>
          <p className="text-xl font-bold text-cyan-400">04,812</p>
          <div className="h-1 w-32 bg-slate-800 rounded-full overflow-hidden ml-auto">
            <motion.div 
               animate={{ width: ['20%', '80%', '40%'] }}
               transition={{ repeat: Infinity, duration: 4 }}
               className="h-full bg-cyan-500 shadow-[0_0_10px_cyan]" 
            />
          </div>
        </div>
      </div>

      {/* Bottom Activity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass rounded-2xl p-6 border-slate-800/50">
          <div className="flex items-center gap-3 mb-6">
            <Wifi className="text-cyan-400 w-5 h-5" />
            <h3 className="font-bold uppercase italic text-sm tracking-widest">Satellite Nodes</h3>
          </div>
          <div className="space-y-4">
            {['ORBIT-01', 'ORBIT-02', 'ORBIT-03'].map(node => (
              <div key={node} className="flex items-center justify-between p-3 rounded-lg bg-black/40 border border-slate-800/30">
                <span className="text-xs font-mono text-slate-400 tracking-wider">{node}</span>
                <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_green]" />
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6 border-slate-800/50">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="text-pink-500 w-5 h-5" />
            <h3 className="font-bold uppercase italic text-sm tracking-widest">Ingress Hotspots</h3>
          </div>
          <div className="space-y-4">
            {['Singapore', 'Amsterdam', 'São Paulo'].map(city => (
              <div key={city} className="flex items-center justify-between p-3 rounded-lg bg-black/40 border border-slate-800/30">
                <span className="text-xs font-mono text-slate-400 tracking-wider">{city}</span>
                <span className="text-[10px] font-bold text-pink-500 uppercase">High Load</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6 border-slate-800/50">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="text-orange-400 w-5 h-5" />
            <h3 className="font-bold uppercase italic text-sm tracking-widest">Quantum Encryption</h3>
          </div>
          <div className="flex flex-col items-center justify-center h-24">
             <Activity className="w-12 h-12 text-slate-800 animate-pulse mb-2" />
             <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest animate-pulse">Syncing entropy...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
