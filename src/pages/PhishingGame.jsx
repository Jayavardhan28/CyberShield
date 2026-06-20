import React, { useState } from 'react';
import { MailWarning, Flame, Trophy, CheckCircle2, ArrowRight, RotateCcw, AlertOctagon } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { phishingEmails, leaderboard } from '../data/mockData';

export default function PhishingGame() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null); // 'safe', 'suspicious', 'phishing'
  const [hasAnswered, setHasAnswered] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const emailData = phishingEmails[currentIndex] || {};

  const handleAnswer = (answer) => {
    if (hasAnswered) return;
    setSelectedAnswer(answer);
    setHasAnswered(true);

    const isCorrect = answer === emailData.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + emailData.points);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setHasAnswered(false);
    
    if (currentIndex < phishingEmails.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setGameFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setGameFinished(false);
  };

  const isCorrect = selectedAnswer === emailData?.correctAnswer;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <MailWarning className="w-5 h-5 text-sky-400" />
            AI Phishing Simulation lab
          </h2>
          <p className="text-xs text-slate-400 mt-1">Hone your defensive intuition. Categorize the message channels to survive.</p>
        </div>
        
        <div className="flex gap-4">
          <div className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-400 fill-yellow-400/10" />
            <div>
              <p className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Lab Points</p>
              <p className="text-sm font-black text-slate-200">{score} XP</p>
            </div>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500/10 animate-pulse" />
            <div>
              <p className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Streak</p>
              <p className="text-sm font-black text-slate-200">{streak} Levels</p>
            </div>
          </div>
        </div>
      </div>

      {!gameFinished ? (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Main Simulator Card */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-400 px-1">
              <span>Scenario {currentIndex + 1} of {phishingEmails.length}</span>
              <span className="text-sky-400 font-bold">Category: {emailData.type.toUpperCase()}</span>
            </div>

            <GlassCard className="p-6 border-slate-800/80 min-h-[440px] flex flex-col justify-between relative">
              <div className="scanline" />
              
              {/* Message Header detail */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 font-mono text-xs space-y-2 text-left relative overflow-hidden">
                  <div className="absolute top-2 right-2 flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-slate-800"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-800"></span>
                  </div>
                  <div><span className="text-slate-500">From:</span> <span className="text-sky-300 font-semibold">{emailData.sender}</span></div>
                  <div><span className="text-slate-500">To:</span> <span className="text-slate-350">{emailData.recipient}</span></div>
                  <div><span className="text-slate-500">Subject:</span> <span className="text-slate-200 font-bold">{emailData.subject}</span></div>
                  <div><span className="text-slate-500">Date:</span> <span className="text-slate-450">{emailData.date}</span></div>
                </div>

                {/* Message Body Render container */}
                <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/10 min-h-[160px] text-slate-300 text-xs text-left leading-relaxed whitespace-pre-wrap font-sans">
                  {emailData.body}
                </div>
              </div>

              {/* Action Handlers / Feedbacks */}
              <div className="pt-6 mt-6 border-t border-slate-800/80">
                {!hasAnswered ? (
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-400 text-center uppercase tracking-widest mb-1">Select Analysis Verdict</p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <button
                        onClick={() => handleAnswer('safe')}
                        className="h-12 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/30 hover:border-emerald-500 text-emerald-400 text-xs font-bold transition-all"
                      >
                        Safe Message
                      </button>
                      <button
                        onClick={() => handleAnswer('suspicious')}
                        className="h-12 rounded-xl bg-amber-500/10 hover:bg-amber-500/25 border border-amber-500/30 hover:border-amber-500 text-amber-400 text-xs font-bold transition-all"
                      >
                        Suspicious (Verify)
                      </button>
                      <button
                        onClick={() => handleAnswer('phishing')}
                        className="h-12 rounded-xl bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/30 hover:border-rose-500 text-rose-400 text-xs font-bold transition-all"
                      >
                        Phishing Threat
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Verdict Result Header */}
                    <div className={`p-4 rounded-xl border flex items-start gap-3.5 text-left ${isCorrect ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-400' : 'bg-rose-500/10 border-rose-500/35 text-rose-400'}`}>
                      <div className="p-1 rounded-lg bg-slate-900 border border-slate-800 mt-0.5">
                        {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertOctagon className="w-5 h-5 text-rose-400" />}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-xs uppercase tracking-wider">
                          {isCorrect ? 'Threat Properly Categorized!' : 'Shield Pierced - Incorrect Verdict'}
                        </h4>
                        <p className="text-xs text-slate-300 leading-normal">{emailData.explanation}</p>
                      </div>
                    </div>

                    {/* Threat markers list */}
                    {emailData?.suspiciousElements?.length > 0 && (
                      <div className="space-y-2.5 text-left">
                        <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Threat Indicators Found:</h5>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {emailData.suspiciousElements.map((el, i) => (
                            <div key={i} className="p-3 rounded-lg border border-slate-800 bg-slate-900/30">
                              <p className="text-xs font-extrabold text-sky-400">{el.text}</p>
                              <p className="text-[10px] text-slate-400 mt-1 leading-snug">{el.detail}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <button
                        onClick={handleNext}
                        className="px-6 h-11 rounded-xl bg-sky-500 hover:opacity-95 text-slate-950 font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 transition-opacity shadow-glow-primary/10"
                      >
                        {currentIndex === phishingEmails.length - 1 ? 'View Lab Report' : 'Next Scenario'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Sidebar Leaderboard */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-sm font-bold text-slate-400 pl-1 uppercase tracking-wider">Top Defenders</h3>
            <GlassCard className="p-5 border-slate-800">
              <div className="space-y-3.5">
                {leaderboard.map((user) => {
                  const isYou = user.name.includes('(You)');
                  return (
                    <div 
                      key={user.rank}
                      className={`
                        flex items-center justify-between p-2.5 rounded-xl transition-colors
                        ${isYou ? 'bg-sky-500/10 border border-sky-500/20' : 'bg-slate-900/10 border border-transparent'}
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-5 font-black text-xs text-center ${user.rank === 1 ? 'text-yellow-400' : user.rank === 2 ? 'text-slate-400' : user.rank === 3 ? 'text-amber-600' : 'text-slate-500'}`}>
                          #{user.rank}
                        </span>
                        <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800" />
                        <div>
                          <h4 className={`text-xs font-bold ${isYou ? 'text-sky-300' : 'text-slate-300'}`}>{user.name}</h4>
                          <span className="text-[9px] text-slate-500">{user.badge}</span>
                        </div>
                      </div>
                      <span className={`text-xs font-black ${isYou ? 'text-sky-400' : 'text-slate-400'}`}>
                        {user.points} XP
                      </span>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>
        </div>
      ) : (
        /* End Game Card */
        <GlassCard className="max-w-xl mx-auto p-8 border-slate-800 text-center space-y-6 animate-fade-in relative">
          <div className="scanline" />
          <div className="w-16 h-16 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8 fill-sky-400/5 animate-pulse" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-white">Simulation Completed!</h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
              You completed all the test templates. Your total score is <span className="text-sky-400 font-bold">{score} XP</span> and you maintained a peak streak of <span className="text-amber-400 font-bold">{streak} correct decisions</span>.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 max-w-sm mx-auto grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Verdicts Correct</p>
              <p className="text-lg font-black text-emerald-400">80% Accuracy</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Ranking Status</p>
              <p className="text-lg font-black text-indigo-400">#4 (Sentinel)</p>
            </div>
          </div>

          <div className="flex gap-4 max-w-sm mx-auto">
            <button
              onClick={handleRestart}
              className="flex-1 h-11 flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-350 hover:text-white text-xs font-bold transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Reset simulation
            </button>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
