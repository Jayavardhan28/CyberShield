import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ShieldAlert, MailWarning, Globe, HelpCircle, BarChart3, ArrowRight, Star, Heart, Lock, Award, Users, CheckCircle2 } from 'lucide-react';
import GlassCard from '../components/GlassCard';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] cyber-grid relative overflow-hidden flex flex-col">
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      {/* Landing Header */}
      <header className="relative z-10 max-w-7xl mx-auto w-full px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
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
        
        <Link 
          to="/login" 
          className="px-5 py-2.5 text-xs font-semibold rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500/40 text-slate-200 hover:text-white transition-all duration-200 hover:shadow-glow-primary/10"
        >
          Sign In
        </Link>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 pt-16 pb-20 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold mb-6 animate-pulse">
            <Lock className="w-3.5 h-3.5" />
            Hackathon Edition: Real-Time Human Defense
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6 font-sans">
            Build your personal <br />
            <span className="bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent text-glow-primary">
              Human Firewall
            </span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed mb-8">
            Empower yourself against modern cyber attacks. Test your skills in realistic phishing simulations, assess your current security vulnerabilities, and train your instincts with AI-driven cyber challenges.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link 
              to="/dashboard/risk-assessment" 
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-semibold text-sm hover:opacity-95 hover:shadow-glow-primary/45 transition-all duration-200 group"
            >
              Start Assessment
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link 
              to="/dashboard/phishing-game" 
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500/40 text-slate-300 hover:text-white transition-all duration-200"
            >
              Play Phishing Challenge
            </Link>
          </div>
        </div>

        {/* Hero Cyber Dashboard Mockup */}
        <div className="lg:col-span-5 relative w-full flex justify-center items-center">
          <div className="absolute w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[60px] pointer-events-none" />
          <GlassCard className="w-full relative border-sky-500/25 p-5 animate-fade-in shadow-2xl shadow-sky-500/5">
            <div className="scanline" />
            {/* Window bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/40 block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/40 block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/40 block"></span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">cybershield_ai_terminal.sh</span>
            </div>
            
            {/* Console output */}
            <div className="space-y-3 font-mono text-xs text-left">
              <p className="text-slate-500">// Booting safety algorithms...</p>
              <p className="text-sky-400">&gt; npm run start:firewall</p>
              <p className="text-emerald-400">✔ Neural Scanner Initialized [OK]</p>
              <p className="text-emerald-400">✔ Simulated Phishing Engines Active [OK]</p>
              <p className="text-slate-300">&gt; Security level: <span className="text-emerald-400 font-bold">OPTIMAL (88%)</span></p>
              
              <div className="mt-4 p-3 rounded-lg bg-slate-950 border border-slate-800/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-400 animate-pulse" />
                  <div>
                    <p className="font-bold text-slate-200">Alert Detected</p>
                    <p className="text-[10px] text-slate-400">Insecure WiFi Hotspot Node</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">WARNING</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 border-y border-slate-800 bg-slate-950/40 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-sky-400 text-glow-primary">95%</p>
            <p className="text-xs text-slate-400 font-medium mt-1 uppercase tracking-wider">Breaches from Human Error</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400 text-glow-success">90%+</p>
            <p className="text-xs text-slate-400 font-medium mt-1 uppercase tracking-wider">Security Score Goal</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-purple-400">2,450+</p>
            <p className="text-xs text-slate-400 font-medium mt-1 uppercase tracking-wider">Training Points Earned</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-amber-400 text-glow-warning">100%</p>
            <p className="text-xs text-slate-400 font-medium mt-1 uppercase tracking-wider">Gamified Engagement</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-7xl mx-auto w-full px-6 py-24 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">Defense Capabilities</h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto mb-16">
          Equip yourself with specialized awareness tools engineered to simulate modern vector attacks.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GlassCard hoverGlow glowColor="primary" className="flex flex-col items-center p-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mb-5">
              <MailWarning className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Phishing Simulator</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Identify spoofed emails, SMiShing messages, and text alerts with visual point breakdowns.
            </p>
          </GlassCard>

          <GlassCard hoverGlow glowColor="warning" className="flex flex-col items-center p-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-5">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Risk Assessment</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Answer multi-step questions regarding credentials, hardware safety, and networks to receive score metrics.
            </p>
          </GlassCard>

          <GlassCard hoverGlow glowColor="success" className="flex flex-col items-center p-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-5">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Awareness Quiz</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Test your foundational cybersecurity knowledge under timed countdowns with corrective feedback.
            </p>
          </GlassCard>

          <GlassCard hoverGlow glowColor="primary" className="flex flex-col items-center p-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mb-5">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Learning Analytics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Track your firewall scores, category gaps, and study hours with detailed SVG chart diagrams.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative z-10 max-w-7xl mx-auto w-full px-6 py-20 border-t border-slate-800/80">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-16">Endorsed by Security Teams</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              quote: "The phishing simulator is the best I've seen. Showing the exact visual markers of a spoofed header helps train the eye like no standard slideshow can.",
              author: "Marcus Vance",
              role: "Chief Information Security Officer (CISO)",
              stars: 5
            },
            {
              quote: "CyberShield turned standard security compliance training into something our team actually competes on. Outstanding glassmorphic UI.",
              author: "Elena Rostova",
              role: "VP of DevSecOps Infrastructure",
              stars: 5
            },
            {
              quote: "A flawless hackathon demonstration. The score trends, risk diagnostics, and AI Security assistant feel like an enterprise SaaS platform.",
              author: "Devon Reed",
              role: "Security Consultant & Auditor",
              stars: 5
            }
          ].map((t, idx) => (
            <GlassCard key={idx} className="flex flex-col justify-between p-6">
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-300 italic leading-relaxed mb-6">"{t.quote}"</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-sky-400 border border-slate-700">
                  {t.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-200">{t.author}</h4>
                  <p className="text-[10px] text-slate-500">{t.role}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 mt-auto border-t border-slate-800 bg-slate-950/80 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-sky-400" />
            <span className="font-bold text-sm text-slate-300">CyberShield</span>
            <span className="text-xs text-slate-500">| Hackathon 2026 Sandbox</span>
          </div>
          <div className="flex gap-6 text-xs text-slate-400">
            <a href="#privacy" className="hover:text-sky-400">Privacy Policy</a>
            <a href="#terms" className="hover:text-sky-400">Terms of Use</a>
            <a href="#docs" className="hover:text-sky-400">API Docs</a>
          </div>
          <p className="text-[10px] text-slate-500">
            © 2026 CyberShield. All rights reserved. Created for educational awareness.
          </p>
        </div>
      </footer>
    </div>
  );
}
