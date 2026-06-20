import React, { useState, useEffect } from 'react';
import { Shield, KeyRound, Eye, EyeOff, Check, X, ShieldAlert, ShieldCheck } from 'lucide-react';
import GlassCard from '../components/GlassCard';

export default function PasswordChecker() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [strengthScore, setStrengthScore] = useState(0); // 0-5
  const [crackTime, setCrackTime] = useState('Instant');

  // Requirements state
  const [reqs, setReqs] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  });

  // Common weak words check (mocked)
  const commonWeakWords = ['password', '123456', 'qwerty', 'admin', 'welcome'];

  useEffect(() => {
    evaluatePassword(password);
  }, [password]);

  const evaluatePassword = (pwd) => {
    // 1. Check requirements
    const rLength = pwd.length >= 12;
    const rUpper = /[A-Z]/.test(pwd);
    const rLower = /[a-z]/.test(pwd);
    const rNumber = /[0-9]/.test(pwd);
    const rSpecial = /[^A-Za-z0-9]/.test(pwd);

    setReqs({
      length: rLength,
      uppercase: rUpper,
      lowercase: rLower,
      number: rNumber,
      special: rSpecial
    });

    // 2. Calculate raw score
    let score = 0;
    if (pwd.length > 0) score += 1;
    if (rLength) score += 1;
    if (rUpper && rLower) score += 1;
    if (rNumber) score += 1;
    if (rSpecial) score += 1;

    // Penalty for common weak passwords
    const lowerPwd = pwd.toLowerCase();
    const isWeakWord = commonWeakWords.some(word => lowerPwd.includes(word));
    if (isWeakWord && score > 1) {
      score = 1; // Cap score if it uses a terribly common pattern
    }

    setStrengthScore(score);

    // 3. Estimate crack time (highly simplified for educational purpose)
    if (pwd.length === 0) setCrackTime('Instant');
    else if (isWeakWord || score <= 1) setCrackTime('Instantly');
    else if (score === 2) setCrackTime('A few minutes');
    else if (score === 3) setCrackTime('Several days');
    else if (score === 4) setCrackTime('400+ Years');
    else if (score === 5) setCrackTime('200 Million Years');
  };

  const getStrengthLabel = () => {
    switch(strengthScore) {
      case 0: return { label: 'Empty', color: 'bg-slate-700', text: 'text-slate-400' };
      case 1: return { label: 'Very Weak', color: 'bg-rose-500', text: 'text-rose-400' };
      case 2: return { label: 'Weak', color: 'bg-amber-500', text: 'text-amber-400' };
      case 3: return { label: 'Moderate', color: 'bg-yellow-400', text: 'text-yellow-400' };
      case 4: return { label: 'Strong', color: 'bg-emerald-400', text: 'text-emerald-400' };
      case 5: return { label: 'Unbreakable', color: 'bg-indigo-400', text: 'text-indigo-400' };
      default: return { label: 'Empty', color: 'bg-slate-700', text: 'text-slate-400' };
    }
  };

  const strengthData = getStrengthLabel();
  const scorePercent = (strengthScore / 5) * 100;

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-sky-400" />
            Password Strength Analyzer
          </h2>
          <p className="text-xs text-slate-400 mt-1">Test the resilience of your passwords against modern brute-force algorithms.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left Col: Input and Main Status */}
        <div className="space-y-6">
          <GlassCard className="p-8 border-slate-800 relative overflow-hidden min-h-[300px]">
            <div className="scanline" />
            
            <div className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Test Password Input</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter a password to test..."
                    className="w-full h-14 pl-4 pr-12 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-lg focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/50 transition-all placeholder:text-slate-600 placeholder:font-sans"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Strength Meter */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Overall Strength</span>
                  <span className={`text-sm font-black uppercase tracking-widest ${strengthData.text}`}>
                    {strengthData.label}
                  </span>
                </div>
                
                <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden flex gap-1">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div 
                      key={level} 
                      className={`h-full flex-1 rounded-sm transition-all duration-500 ${level <= strengthScore ? strengthData.color : 'bg-slate-800'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Time to Crack */}
              <div className={`p-5 rounded-xl border flex items-center gap-4 transition-colors duration-500 ${password.length > 0 ? (strengthScore >= 4 ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-rose-500/10 border-rose-500/20') : 'bg-slate-900/50 border-slate-800'}`}>
                <div className={`p-3 rounded-lg ${password.length > 0 ? (strengthScore >= 4 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400') : 'bg-slate-800 text-slate-500'}`}>
                  {strengthScore >= 4 ? <ShieldCheck className="w-6 h-6" /> : <ShieldAlert className="w-6 h-6" />}
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Estimated Time to Crack</p>
                  <p className={`text-xl font-black tracking-tight ${password.length > 0 ? (strengthScore >= 4 ? 'text-emerald-400' : 'text-rose-400') : 'text-slate-400'}`}>
                    {password.length === 0 ? '--' : crackTime}
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Col: Requirements Checklist */}
        <div className="space-y-6">
          <GlassCard className="p-6 border-slate-800">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Security Requirements</h3>
            <div className="space-y-3">
              <RequirementItem met={reqs.length} text="Minimum 12 characters" />
              <RequirementItem met={reqs.uppercase} text="At least one uppercase letter (A-Z)" />
              <RequirementItem met={reqs.lowercase} text="At least one lowercase letter (a-z)" />
              <RequirementItem met={reqs.number} text="At least one number (0-9)" />
              <RequirementItem met={reqs.special} text="At least one symbol (!@#$%^&*)" />
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
              <h4 className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-3">Pro Tips</h4>
              <ul className="text-xs text-slate-400 space-y-2.5 leading-relaxed">
                <li className="flex gap-2"><span className="text-sky-500">•</span> <strong>Use a Passphrase:</strong> Try stringing 4+ random words together (e.g. "correct-horse-battery-staple"). It's long, extremely secure, and easy to remember.</li>
                <li className="flex gap-2"><span className="text-sky-500">•</span> <strong>Never Reuse:</strong> A strong password is useless if it was exposed in a breach from another site.</li>
                <li className="flex gap-2"><span className="text-sky-500">•</span> <strong>Use a Password Manager:</strong> Don't try to memorize unique passwords. Let a manager generate and store them.</li>
              </ul>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

function RequirementItem({ met, text }) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg border transition-colors duration-300 ${met ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-slate-900/50 border-slate-800'}`}>
      <div className={`flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${met ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-500'}`}>
        {met ? <Check className="w-3.5 h-3.5 font-bold" /> : <X className="w-3.5 h-3.5" />}
      </div>
      <span className={`text-xs font-medium ${met ? 'text-emerald-400' : 'text-slate-400'}`}>
        {text}
      </span>
    </div>
  );
}
