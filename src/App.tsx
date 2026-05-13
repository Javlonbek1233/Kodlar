import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Activity, 
  Search, 
  Map as MapIcon, 
  Settings, 
  LogOut, 
  Bell,
  Cpu,
  Lock,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { io, Socket } from 'socket.io-client';

// Modules
import ThreatMonitor from './modules/ThreatMonitor';
import AISecurityScanner from './modules/AISecurityScanner';
import AttackMap from './modules/AttackMap';
import RiskAnalytics from './modules/RiskAnalytics';
import FirewallControls from './modules/FirewallControls';
import ActivityLogs from './modules/ActivityLogs';
import AdminPanel from './modules/AdminPanel';

export default function App() {
  const [activeTab, setActiveTab] = useState('threats');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('new-threat', (threat) => {
      setNotifications(prev => [threat, ...prev].slice(0, 5));
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const menuItems = [
    { id: 'threats', label: 'Threat Monitoring', icon: Shield },
    { id: 'scanner', label: 'AI Security Scanner', icon: Cpu },
    { id: 'map', label: 'Live Attack Map', icon: MapIcon },
    { id: 'analytics', label: 'Risk Analytics', icon: Activity },
    { id: 'firewall', label: 'Firewall Controls', icon: Lock },
    { id: 'logs', label: 'User Activity Logs', icon: Search },
    { id: 'admin', label: 'Admin Security Center', icon: Settings },
  ];

  return (
    <div className="h-screen w-full bg-slate-950 text-slate-200 font-sans overflow-hidden flex flex-col">
      {/* Header Section */}
      <header className="h-16 border-b border-cyan-500/30 bg-slate-900/50 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-sm flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <Shield className="w-4 h-4 text-slate-950" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-cyan-400 uppercase">
            AEGIS<span className="text-slate-500">_OS</span>
          </h1>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden lg:flex gap-6 text-[10px] uppercase tracking-widest font-semibold">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-green-500">System Secure</span>
            </div>
            <div className="text-slate-400">Node: <span className="text-cyan-400">US-EAST-08</span></div>
            <div className="text-slate-400 font-mono">142:12:{new Date().getSeconds().toString().padStart(2, '0')}</div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="relative group">
                <Bell className="w-5 h-5 text-slate-400 cursor-pointer hover:text-cyan-400 transition-colors" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-pink-500 rounded-full animate-ping" />
                )}
             </div>
             <div className="w-10 h-10 rounded-full border border-cyan-500/50 p-1">
                <div className="w-full h-full bg-slate-700 rounded-full flex items-center justify-center text-xs font-bold">JD</div>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Nav */}
        <nav className="w-16 border-r border-slate-800 bg-slate-900/30 flex flex-col items-center py-6 gap-6 z-40 shrink-0">
          {menuItems.map((item) => (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              title={item.label}
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-200 group relative ${
                activeTab === item.id 
                  ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]' 
                  : 'text-slate-500 hover:text-cyan-400 hover:bg-slate-900/50 border border-transparent'
              }`}
            >
              <item.icon className="w-5 h-5" />
            </button>
          ))}
          
          <div className="mt-auto flex flex-col items-center gap-6">
            <Settings className="w-5 h-5 text-slate-500 cursor-pointer hover:text-cyan-400 transition-colors" />
            <LogOut className="w-5 h-5 text-slate-500 cursor-pointer hover:text-pink-500 transition-colors" />
          </div>
        </nav>

        {/* Dynamic Content Area */}
        <main className="flex-1 flex flex-col relative overflow-hidden bg-slate-950 cyber-grid">
           {/* Section Title Bar */}
           <div className="px-8 py-4 border-b border-slate-800/50 bg-slate-900/10 flex items-center justify-between">
              <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-[0.2em] italic">
                {menuItems.find(i => i.id === activeTab)?.label}
              </h2>
              <div className="flex gap-4">
                 <div className="h-4 w-12 bg-slate-800 rounded-sm"></div>
                 <div className="h-4 w-12 bg-cyan-500/20 rounded-sm"></div>
              </div>
           </div>

           <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="max-w-7xl mx-auto"
                >
                  {activeTab === 'threats' && <ThreatMonitor />}
                  {activeTab === 'scanner' && <AISecurityScanner />}
                  {activeTab === 'map' && <AttackMap />}
                  {activeTab === 'analytics' && <RiskAnalytics />}
                  {activeTab === 'firewall' && <FirewallControls />}
                  {activeTab === 'logs' && <ActivityLogs />}
                  {activeTab === 'admin' && <AdminPanel />}
                </motion.div>
              </AnimatePresence>
           </div>
        </main>
      </div>

      {/* Status Footer */}
      <footer className="h-8 bg-cyan-500/5 border-t border-cyan-500/30 px-6 flex items-center justify-between text-[10px] tracking-widest text-slate-500 shrink-0">
        <div className="flex gap-6">
          <span>CPU: <span className="text-cyan-400 font-mono">08%</span></span>
          <span>RAM: <span className="text-cyan-400 font-mono">1.2GB</span></span>
          <span>LATENCY: <span className="text-green-400 font-mono">0.02ms</span></span>
          <span>ENTROPY: <span className="text-pink-400 font-mono">QUANTUM</span></span>
        </div>
        <div className="uppercase opacity-60">LINK_SECURE_AES_512_HYBRID</div>
      </footer>
    </div>
  );
}
