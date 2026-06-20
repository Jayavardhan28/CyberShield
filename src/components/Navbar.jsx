import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Search, ShieldAlert, BadgeInfo, CheckCircle, Trophy } from 'lucide-react';

const pageTitleMap = {
  '/dashboard': 'System Overview',
  '/dashboard/risk-assessment': 'Cyber Risk Assessment',
  '/dashboard/phishing-game': 'AI Phishing Simulation',
  '/dashboard/url-scanner': 'AI Threat Scanner',
  '/dashboard/quiz': 'Security Awareness Quiz',
  '/dashboard/analytics': 'Learning & Analytics',
  '/dashboard/chat': 'AI Security Assistant',
};

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'warning', text: 'Suspicious device connected to your network tier.', time: '2h ago', icon: ShieldAlert },
    { id: 2, type: 'success', text: 'You unlocked a new badge: Phishing Detective!', time: '1d ago', icon: Trophy },
    { id: 3, type: 'info', text: 'Security assessment recommendation: Update router firmware.', time: '2d ago', icon: BadgeInfo }
  ]);

  const activeTitle = pageTitleMap[location.pathname] || 'Dashboard';

  const clearNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 border-b border-slate-800/80 bg-[#0F172A]/75 backdrop-blur-md">
      {/* Page Title & Mobile Hamburger */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-1.5 rounded-lg border border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-slate-400 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">{activeTitle}</h1>
          <p className="hidden sm:block text-[11px] text-slate-400 mt-0.5">Real-time Human Firewall monitoring active.</p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Mock Search Bar */}
        <div className="relative hidden md:block w-64">
          <input
            type="text"
            placeholder="Search diagnostics..."
            className="w-full h-10 pl-10 pr-4 text-xs rounded-xl glass-input placeholder-slate-500"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
        </div>

        {/* Notifications Button */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-slate-400 hover:text-sky-400 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {notifications.length > 0 && (
              <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 mt-3 w-80 z-50 rounded-2xl glass-panel border border-slate-700/50 shadow-2xl p-4 animate-fade-in">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
                  <h3 className="font-semibold text-sm text-white">Threat Center alerts</h3>
                  <span className="text-[10px] bg-sky-500/10 text-sky-400 px-2 py-0.5 rounded-full font-semibold">
                    {notifications.length} New
                  </span>
                </div>

                {notifications.length === 0 ? (
                  <div className="py-8 text-center">
                    <CheckCircle className="w-8 h-8 text-emerald-500/30 mx-auto mb-2" />
                    <p className="text-xs text-slate-500">No active threat alerts detected.</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {notifications.map((n) => {
                      const Icon = n.icon;
                      const textClass = n.type === 'warning' ? 'text-rose-400' : n.type === 'success' ? 'text-emerald-400' : 'text-sky-400';
                      return (
                        <div key={n.id} className="flex gap-3 p-2.5 rounded-xl bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/50 transition-colors relative group">
                          <div className={`p-1.5 rounded-lg bg-slate-950 border border-slate-800 ${textClass}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0 pr-4">
                            <p className="text-xs font-medium text-slate-300 leading-normal">{n.text}</p>
                            <span className="text-[9px] text-slate-500 block mt-1">{n.time}</span>
                          </div>
                          <button 
                            onClick={() => clearNotification(n.id)}
                            className="absolute top-2 right-2 text-slate-500 hover:text-slate-300 text-[10px]"
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-800/80">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-glow-success" />
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:inline-block">FIREWALL ONLINE</span>
        </div>
      </div>
    </header>
  );
}
