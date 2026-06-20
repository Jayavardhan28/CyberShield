import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Shield, 
  LayoutDashboard, 
  ShieldAlert, 
  MailWarning, 
  Globe, 
  HelpCircle, 
  BarChart3, 
  MessageSquare, 
  LogOut,
  X,
  KeyRound
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { path: '/dashboard/risk-assessment', name: 'Risk Assessment', icon: ShieldAlert },
  { path: '/dashboard/phishing-game', name: 'Phishing Game', icon: MailWarning },
  { path: '/dashboard/url-scanner', name: 'URL Scanner', icon: Globe },
  { path: '/dashboard/password-checker', name: 'Password Strength', icon: KeyRound },
  { path: '/dashboard/quiz', name: 'Security Quiz', icon: HelpCircle },
  { path: '/dashboard/analytics', name: 'Learning Analytics', icon: BarChart3 },
  { path: '/dashboard/chat', name: 'AI Assistant', icon: MessageSquare },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 border-r border-slate-800/80 bg-[#0F172A]/90 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-slate-800/80">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setIsOpen(false)}>
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400">
              <Shield className="w-5 h-5 fill-sky-400/10" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                CyberShield
              </span>
              <span className="block text-[8px] uppercase tracking-widest text-slate-400 font-bold -mt-0.5">
                Human Firewall
              </span>
            </div>
          </Link>
          <button 
            className="p-1 rounded-md hover:bg-slate-800 text-slate-400 lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Card */}
        <div className="p-4 mx-4 mt-6 rounded-xl bg-slate-900/60 border border-slate-800/40">
          <div className="flex items-center gap-3">
            <img 
              src="https://api.dicebear.com/7.x/bottts/svg?seed=User" 
              alt="Avatar" 
              className="w-10 h-10 rounded-lg bg-sky-950 border border-sky-500/20"
            />
            <div className="overflow-hidden">
              <h4 className="font-semibold text-sm text-slate-200 truncate">User_9024</h4>
              <span className="inline-flex items-center text-[10px] text-emerald-400 font-medium bg-emerald-500/10 px-1.5 py-0.5 rounded mt-0.5">
                Active Protect
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-glow-primary/5' 
                    : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-200 border border-transparent'
                  }
                `}
              >
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-sky-400' : 'text-slate-400 group-hover:text-sky-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800/80">
          <Link
            to="/login"
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 rounded-xl transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Link>
        </div>
      </aside>
    </>
  );
}
