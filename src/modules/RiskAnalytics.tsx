import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement,
  RadialLinearScale,
} from 'chart.js';
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Target, 
  ShieldCheck, 
  Activity,
  AlertTriangle,
  Info
} from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function RiskAnalytics() {
  const lineData = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
    datasets: [
      {
        label: 'Threat Intensity',
        data: [12, 19, 32, 28, 45, 38, 22],
        borderColor: '#00f3ff',
        backgroundColor: 'rgba(0, 243, 255, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 4,
        pointBackgroundColor: '#00f3ff',
      },
      {
        label: 'Mitigation Efficacy',
        data: [98, 97, 95, 96, 92, 94, 98],
        borderColor: '#ff00ff',
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleFont: { family: 'JetBrains Mono', size: 10 },
        bodyFont: { family: 'JetBrains Mono', size: 10 },
        padding: 12,
        borderColor: 'rgba(0, 243, 255, 0.2)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 9 } },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 9 } },
      },
    },
  };

  const donutData = {
    labels: ['Ransomware', 'Internal Leak', 'Phishing', 'Zero-Day'],
    datasets: [{
      data: [35, 15, 40, 10],
      backgroundColor: [
        '#00f3ff',
        '#ff00ff',
        '#0066ff',
        '#6366f1',
      ],
      borderWidth: 0,
      hoverOffset: 10,
    }]
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top row: Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6 border-slate-800/50"
        >
          <div className="flex items-center gap-3 mb-4">
            <Target className="text-pink-500 w-5 h-5" />
            <h3 className="font-bold uppercase tracking-widest text-sm text-slate-400">Total Incidents</h3>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black text-white font-mono">14,204</span>
            <span className="text-xs text-red-500 font-bold font-mono">+12.4%</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-2xl p-6 border-slate-800/50"
        >
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="text-green-400 w-5 h-5" />
            <h3 className="font-bold uppercase tracking-widest text-sm text-slate-400">Threats Neutralized</h3>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black text-white font-mono">99.8%</span>
            <span className="text-xs text-green-400 font-bold font-mono">NOMINAL</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6 border-slate-800/50"
        >
          <div className="flex items-center gap-3 mb-4">
            <Activity className="text-cyan-400 w-5 h-5" />
            <h3 className="font-bold uppercase tracking-widest text-sm text-slate-400">System Uptime</h3>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black text-white font-mono">0.14ms</span>
            <span className="text-xs text-slate-500 font-mono italic">LATENCY</span>
          </div>
        </motion.div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trend Line Chart */}
        <div className="lg:col-span-2 bg-slate-900/40 rounded-xl p-8 border border-slate-800">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-cyan-400 w-6 h-6" />
              <h2 className="text-xl font-bold uppercase italic tracking-wider">Temporal Threat Propagation</h2>
            </div>
            <select className="bg-slate-950 text-[10px] text-slate-400 px-3 py-1.5 rounded border border-slate-700 uppercase font-bold outline-none">
              <option>Last 24 Hours</option>
              <option>Last 7 Days</option>
              <option>Q1 2024</option>
            </select>
          </div>
          <div className="h-[400px]">
            <Line data={lineData} options={chartOptions as any} />
          </div>
        </div>

        {/* Vector Distribution Donut */}
        <div className="bg-slate-900/40 rounded-xl p-8 border border-slate-800 flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <AlertTriangle className="text-pink-400 w-6 h-6" />
            <h2 className="text-xl font-bold uppercase italic tracking-wider">Attack Vectors</h2>
          </div>
          <div className="flex-1 relative flex items-center justify-center min-h-[300px]">
            <Doughnut data={donutData} options={{ 
              cutout: '75%', 
              plugins: { legend: { display: false } } 
            }} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-4xl font-black text-white font-mono">1.2k</span>
               <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Total Nodes</span>
            </div>
          </div>
          <div className="mt-8 space-y-3">
            {donutData.labels.map((label, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: donutData.datasets[0].backgroundColor[i] }} />
                  <span className="text-xs text-slate-400">{label}</span>
                </div>
                <span className="text-xs font-bold font-mono text-slate-300">{donutData.datasets[0].data[i]}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Insights */}
      <div className="glass rounded-2xl p-6 border-slate-800/50 bg-gradient-to-r from-cyan-500/[0.03] to-transparent">
        <div className="flex gap-4 items-start">
          <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
            <Info className="text-cyan-400 w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-1">Predictive Analytics: High Probability</h4>
            <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">
              Current telemetry indicates a 84% probability of a synchronized brute-force attempt targeting edge nodes in the <span className="text-cyan-400">EU-CENTRAL-1</span> region within the next 4 hours. Automated counter-measures have been pre-staged.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
