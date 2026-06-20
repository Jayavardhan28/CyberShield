import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  ShieldAlert, 
  MailWarning, 
  Globe, 
  HelpCircle, 
  Activity, 
  Trophy, 
  Flame, 
  Zap, 
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Cpu
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Gauge from '../components/Gauge';
import { analyticsData, recentActivity } from '../data/mockData';

export default function Dashboard() {
  const navigate = useNavigate();
  const stats = analyticsData.statsSummary;

  const quickActions = [
    { name: 'Risk Assessment', desc: 'Diagnose your local credential security & update safety habits.', path: '/dashboard/risk-assessment', icon: ShieldAlert, color: 'text-rose-400', hoverColor: 'danger', bg: 'bg-rose-500/10' },
    { name: 'Phishing Simulator', desc: 'Defeat simulated smishing and email spoof threats.', path: '/dashboard/phishing-game', icon: MailWarning, color: 'text-sky-400', hoverColor: 'primary', bg: 'bg-sky-500/10' },
    { name: 'AI URL Scanner', desc: 'Scan external domains for SSL, host reputation & exploits.', path: '/dashboard/url-scanner', icon: Globe, color: 'text-emerald-400', hoverColor: 'success', bg: 'bg-emerald-500/10' },
    { name: 'Security timed Quiz', desc: 'Test your threat instincts under quick fire timers.', path: '/dashboard/quiz', icon: HelpCircle, color: 'text-amber-400', hoverColor: 'warning', bg: 'bg-amber-500/10' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <GlassCard className="relative overflow-hidden border-sky-500/10 bg-gradient-to-r from-slate-900/60 to-sky-950/20 py-8 px-6">
        <div className="absolute top-0 right-0 h-full w-1/3 opacity-10 bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-sky-400 to-transparent pointer-events-none" />
        <div className="scanline" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              Welcome Back, Defender <span className="inline-flex text-sky-400"><Zap className="w-5 h-5 fill-sky-400/20" /></span>
            </h2>
            <p className="text-slate-400 text-xs leading-normal max-w-xl">
              Your human firewall is running. You have secured <span className="text-sky-400 font-bold">{stats.completedModules} profiles</span>, and your score remains in the safe zone. Stay vigilant!
            </p>
          </div>
          <div className="flex gap-4">
            <div className="px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
              <Flame className="w-5 h-5 text-amber-500 fill-amber-500/15 animate-bounce" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Phish Streak</p>
                <p className="text-sm font-black text-slate-200">{stats.phishStreak} Days</p>
              </div>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
              <Trophy className="w-5 h-5 text-yellow-400 fill-yellow-400/15" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Level Rank</p>
                <p className="text-sm font-black text-slate-200">Lv. 4 (SecOps)</p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Grid: Gauge score & Stats Widgets */}
      <div className="grid md:grid-cols-12 gap-6">
        {/* Gauge Score Card */}
        <GlassCard className="md:col-span-5 lg:col-span-4 flex flex-col items-center justify-center p-6 border-slate-800/80">
          <h3 className="font-bold text-sm text-slate-300 mb-6 uppercase tracking-wider">Firewall Strength Index</h3>
          <Gauge value={stats.securityScore} label="Protection Index" />
          <div className="mt-6 text-center space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/15">
              <ShieldCheck className="w-3.5 h-3.5" />
              Healthy Status
            </span>
            <p className="text-[10px] text-slate-500 pt-2 leading-relaxed">
              Updated automatically based on latest diagnostics.
            </p>
          </div>
        </GlassCard>

        {/* Stats Grid */}
        <div className="md:col-span-7 lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900/35 border border-slate-800/50 flex flex-col justify-between">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Score Points</span>
            <p className="text-2xl font-black text-sky-400 mt-4 text-glow-primary">{stats.pointsTotal}</p>
            <span className="text-[9px] text-emerald-400 font-bold block mt-2">+150 pts from last quiz</span>
          </div>
          
          <div className="p-5 rounded-2xl bg-slate-900/35 border border-slate-800/50 flex flex-col justify-between">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Global Rank</span>
            <p className="text-2xl font-black text-indigo-400 mt-4">#{stats.globalRank}</p>
            <span className="text-[9px] text-slate-500 block mt-2">Top 8% of defenders</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/35 border border-slate-800/50 flex flex-col justify-between">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">URL Scans Run</span>
            <p className="text-2xl font-black text-emerald-400 mt-4">{stats.scansCompleted}</p>
            <span className="text-[9px] text-slate-500 block mt-2">18 flagged malicious</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/35 border border-slate-800/50 flex flex-col justify-between">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Compliance Level</span>
            <p className="text-2xl font-black text-amber-500 mt-4">98%</p>
            <span className="text-[9px] text-amber-500 font-bold block mt-2">Outstanding readiness</span>
          </div>
        </div>
      </div>

      {/* Grid: Quick Actions & Timeline */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Quick Actions Panel */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 pl-1">Interactive Shield Modules</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {quickActions.map((act) => {
              const Icon = act.icon;
              return (
                <GlassCard 
                  key={act.name}
                  hoverGlow
                  glowColor={act.hoverColor}
                  onClick={() => navigate(act.path)}
                  className="flex gap-4 p-5 items-start text-left border-slate-800"
                >
                  <div className={`p-3 rounded-xl ${act.bg} ${act.color} border border-white/5`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h4 className="font-bold text-sm text-slate-200 tracking-tight flex items-center gap-1 group-hover:text-sky-400">
                      {act.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {act.desc}
                    </p>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <GlassCard className="lg:col-span-4 border-slate-800 p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-4 h-4 text-sky-400" />
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-300">Activity Log</h3>
          </div>

          <div className="space-y-4 flex-1">
            {recentActivity.map((act, idx) => (
              <div key={act.id} className="flex gap-3 relative pb-1">
                {idx !== recentActivity.length - 1 && (
                  <span className="absolute left-2.5 top-6 bottom-[-16px] w-[1px] bg-slate-800" />
                )}
                <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center relative z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xs text-slate-300 truncate leading-tight">{act.title}</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">{act.desc}</p>
                  <span className="text-[8px] text-slate-600 block mt-1 uppercase font-bold">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
