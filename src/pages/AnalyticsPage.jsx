import React from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  BarChart3, 
  ShieldCheck, 
  Mail, 
  Globe, 
  KeyRound, 
  Crown, 
  Lock, 
  Calendar, 
  Clock, 
  Flame, 
  Award 
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { analyticsData } from '../data/mockData';

// Map mock icons to Lucide components
const getBadgeIcon = (iconName) => {
  switch (iconName) {
    case 'ShieldCheck': return ShieldCheck;
    case 'MailCheck': return Mail;
    case 'Globe': return Globe;
    case 'KeyRound': return KeyRound;
    case 'Crown': return Crown;
    default: return ShieldCheck;
  }
};

export default function AnalyticsPage() {
  const { scoreTrend, quizScores, threatCategories, weeklyHeatmap, badges, statsSummary } = analyticsData;

  // Custom tooltips to match glassmorphism styling
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-slate-700 bg-slate-900/90 backdrop-blur-md p-3 shadow-2xl font-mono text-[10px] space-y-1">
          <p className="font-bold text-slate-200">{label}</p>
          {payload.map((item, idx) => (
            <p key={idx} style={{ color: item.color || item.fill }}>
              {item.name}: <span className="font-black">{item.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-sky-400" />
            Learning Analytics Dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1">Audit your firewall telemetry, quiz progress, and unlocked certificates.</p>
        </div>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/35 border border-slate-800/50 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20 shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Training Time</p>
            <p className="text-base font-black text-slate-200 mt-0.5">410 mins</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/35 border border-slate-800/50 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Module Accuracy</p>
            <p className="text-base font-black text-slate-200 mt-0.5">92.5% Avg</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/35 border border-slate-800/50 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
            <Flame className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Streak status</p>
            <p className="text-base font-black text-slate-200 mt-0.5">7 Days Active</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/35 border border-slate-800/50 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Total Badges</p>
            <p className="text-base font-black text-slate-200 mt-0.5">3 / 5 Unlocked</p>
          </div>
        </div>
      </div>

      {/* Grid: Charts */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Score Trend Line Graph */}
        <GlassCard className="lg:col-span-8 p-6 border-slate-800 flex flex-col justify-between min-h-[360px]">
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-350 mb-1">Human Firewall Score progression</h3>
            <p className="text-[10px] text-slate-550 mb-6">12-week historic security posture rating.</p>
          </div>
          
          <div className="w-full h-64 font-mono text-[9px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scoreTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="week" stroke="#475569" />
                <YAxis stroke="#475569" domain={[40, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  name="Security score" 
                  stroke="#38BDF8" 
                  strokeWidth={2.5} 
                  fill="url(#scoreGlow)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Pie Chart: Threats Blocked */}
        <GlassCard className="lg:col-span-4 p-6 border-slate-800 flex flex-col justify-between min-h-[360px]">
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-350 mb-1">Scanned URL classification</h3>
            <p className="text-[10px] text-slate-550 mb-4">Breakdown of scanned domain trust evaluations.</p>
          </div>
          
          <div className="w-full h-48 relative flex items-center justify-center font-mono text-[9px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={threatCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {threatCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center metric */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xl font-black text-slate-200">106</span>
              <span className="text-[8px] uppercase tracking-wider text-slate-550">Total Checked</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            {threatCategories.map((cat, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-[9px] font-semibold text-slate-400">
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: cat.color }} />
                <span className="truncate">{cat.name} ({cat.value}%)</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Grid: Bar chart & Heatmap */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Quiz Performance Bar Chart */}
        <GlassCard className="lg:col-span-8 p-6 border-slate-800 flex flex-col justify-between min-h-[365px]">
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-350 mb-1">Category Gaps Analysis</h3>
            <p className="text-[10px] text-slate-550 mb-6">Comparison of your score against the global user averages.</p>
          </div>

          <div className="w-full h-64 font-mono text-[9px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quizScores} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="category" stroke="#475569" />
                <YAxis stroke="#475569" domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '9px', paddingTop: '10px' }} />
                <Bar dataKey="user" name="Your Accuracy" fill="#38BDF8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="average" name="Global Avg" fill="#1e293b" stroke="#334155" strokeWidth={1} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Heatmap & Sessions */}
        <GlassCard className="lg:col-span-4 p-6 border-slate-800 flex flex-col justify-between min-h-[365px]">
          <div className="space-y-1">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-350">Weekly training log</h3>
            <p className="text-[10px] text-slate-550">Active minutes registered by day.</p>
          </div>

          <div className="space-y-4 my-6">
            <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-mono">
              {weeklyHeatmap.map((h, i) => (
                <div key={i} className="space-y-2">
                  <span className="text-slate-500 font-bold block">{h.day}</span>
                  <div 
                    className={`
                      w-full h-12 rounded-lg border flex items-center justify-center transition-all duration-200
                      ${h.mins >= 90 
                        ? 'bg-sky-500/25 border-sky-400/40 text-sky-400 font-bold shadow-glow-primary/10' 
                        : h.mins >= 45 
                          ? 'bg-sky-500/15 border-sky-400/20 text-sky-300' 
                          : 'bg-slate-900/60 border-slate-800/80 text-slate-500'
                      }
                    `}
                    title={`${h.sessions} sessions, ${h.mins} minutes`}
                  >
                    {h.mins}m
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl border border-slate-800 bg-slate-900/40 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-sky-400" />
            <p className="text-[10px] text-slate-450 leading-relaxed font-sans">
              Highest activity recorded on <span className="text-slate-200 font-bold">Saturday (120m)</span>. Your target is 30m daily.
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Section: Badges */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-400 pl-1 uppercase tracking-wider">Unlocked Defender Credentials</h3>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {badges.map((b) => {
            const Icon = getBadgeIcon(b.icon);
            const isLocked = b.status === 'locked';

            return (
              <GlassCard 
                key={b.id} 
                className={`
                  p-5 text-center flex flex-col items-center justify-between border-slate-850 relative min-h-[190px]
                  ${isLocked ? 'opacity-40 select-none bg-slate-950/20 border-slate-900' : 'hover:border-sky-500/30'}
                `}
              >
                {isLocked && <Lock className="absolute top-3 right-3 w-3.5 h-3.5 text-slate-650" />}
                
                <div className={`
                  w-11 h-11 rounded-xl flex items-center justify-center mb-4 border
                  ${isLocked 
                    ? 'bg-slate-900 text-slate-600 border-slate-800' 
                    : 'bg-sky-500/10 text-sky-400 border-sky-500/25 shadow-glow-primary/5'
                  }
                `}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="space-y-1.5">
                  <h4 className={`text-xs font-bold ${isLocked ? 'text-slate-500' : 'text-slate-200'}`}>{b.name}</h4>
                  <p className="text-[9px] text-slate-500 leading-normal max-w-[120px] mx-auto">{b.description}</p>
                </div>

                <span className={`text-[8px] font-black uppercase tracking-wider block mt-4 px-2 py-0.5 rounded ${isLocked ? 'bg-slate-900 text-slate-600' : 'bg-sky-500/10 text-sky-400 border border-sky-500/15'}`}>
                  {b.date}
                </span>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
