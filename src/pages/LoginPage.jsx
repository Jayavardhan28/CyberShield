import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, KeyRound, Mail, ArrowRight, Eye, EyeOff, Check, X } from 'lucide-react';
import GlassCard from '../components/GlassCard';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('agent@cybershield.ai');
  const [password, setPassword] = useState('AdminSecret123!');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Password strength checker helper
  const getPasswordStrength = () => {
    let score = 0;
    if (!password) return { score, label: 'None', color: 'bg-slate-700' };
    if (password.length > 7) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (score) {
      case 0:
      case 1:
        return { score, label: 'Weak', color: 'bg-rose-500', text: 'text-rose-400' };
      case 2:
        return { score, label: 'Fair', color: 'bg-amber-500', text: 'text-amber-400' };
      case 3:
        return { score, label: 'Good', color: 'bg-sky-400', text: 'text-sky-400' };
      case 4:
      default:
        return { score, label: 'Excellent', color: 'bg-emerald-500', text: 'text-emerald-400' };
    }
  };

  const strength = getPasswordStrength();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all security fields.');
      return;
    }

    setIsLoading(true);
    
    // Simulate encryption validation loading
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] cyber-grid flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Visual neon backdrops */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-sky-500/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none" />

      {/* Main logo header */}
      <div className="relative z-10 flex items-center gap-2.5 mb-8">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
          <Shield className="w-6 h-6 fill-sky-400/10" />
        </div>
        <div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
            CyberShield
          </span>
          <span className="block text-[8px] uppercase tracking-widest text-slate-400 font-bold -mt-0.5">
            Human Firewall
          </span>
        </div>
      </div>

      {/* Auth Card */}
      <GlassCard className="w-full max-w-md relative p-8 border-slate-700/50 shadow-2xl" hoverGlow glowColor="primary">
        <div className="scanline" />
        
        {/* Toggle tabs */}
        <div className="flex border-b border-slate-800 pb-4 mb-6">
          <button 
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`flex-1 text-center font-bold text-sm pb-2.5 transition-colors relative ${isLogin ? 'text-sky-400' : 'text-slate-500 hover:text-slate-350'}`}
          >
            Sign In
            {isLogin && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-500 shadow-glow-primary" />}
          </button>
          <button 
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`flex-1 text-center font-bold text-sm pb-2.5 transition-colors relative ${!isLogin ? 'text-sky-400' : 'text-slate-500 hover:text-slate-350'}`}
          >
            Register Gateway
            {!isLogin && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-500 shadow-glow-primary" />}
          </button>
        </div>

        {/* Dynamic header text */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white mb-1.5">
            {isLogin ? 'Authorize Connection' : 'Generate Security Keys'}
          </h2>
          <p className="text-xs text-slate-400">
            {isLogin ? 'Access your dashboard with credential handshake.' : 'Register a new defense account profile.'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs font-semibold flex items-center gap-2">
            <X className="w-4 h-4" />
            {error}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Security Email</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="agent@cybershield.ai"
                className="w-full h-11 pl-10 pr-4 text-xs rounded-xl glass-input"
              />
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Passphrase</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full h-11 pl-10 pr-11 text-xs rounded-xl glass-input"
              />
              <KeyRound className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-350"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Simulated password strength UI */}
            {password && (
              <div className="mt-2.5">
                <div className="flex justify-between items-center text-[10px] font-semibold mb-1">
                  <span className="text-slate-500">Security Grade:</span>
                  <span className={`${strength.text}`}>{strength.label}</span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 rounded-full transition-all duration-300 ${i < strength.score ? strength.color : 'bg-slate-800'}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {isLogin && (
            <div className="flex justify-end">
              <a href="#reset" className="text-[10px] text-sky-400 font-semibold hover:underline">Forgot Passphrase?</a>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:opacity-95 text-white font-bold text-xs tracking-wider uppercase transition-opacity shadow-glow-primary/10 mt-6"
          >
            {isLoading ? (
              <span className="inline-flex h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>
                {isLogin ? 'Initiate Link' : 'Generate Credentials'}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Social Authentication divider */}
        <div className="relative my-6 text-center">
          <hr className="border-slate-800" />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#121B2F] px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Or Shake Hands With
          </span>
        </div>

        {/* OAuth Buttons */}
        <div className="grid grid-cols-2 gap-3.5">
          <button 
            type="button" 
            onClick={() => navigate('/dashboard')}
            className="h-10 border border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-slate-300 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Google
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/dashboard')}
            className="h-10 border border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-slate-300 transition-colors"
          >
            <svg className="w-4 h-4 fill-current text-slate-300" viewBox="0 0 24 24">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            GitHub
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
