import React, { useState, useEffect } from 'react';
import { HelpCircle, Clock, CheckCircle2, XCircle, RotateCcw, ArrowRight, Play } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Gauge from '../components/Gauge';
import { securityQuizQuestions } from '../data/mockData';

const SECONDS_PER_QUESTION = 20;

export default function QuizPage() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null); // index of selected option
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);
  const [isCompleted, setIsCompleted] = useState(false);

  const totalQuestions = securityQuizQuestions.length;
  const currentQuestion = securityQuizQuestions[currentIndex];

  const handleOptionClick = (optionIdx) => {
    if (hasSubmitted) return;
    setSelectedOption(optionIdx);
    setHasSubmitted(true);

    if (optionIdx === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  // Timer Tick effect
  useEffect(() => {
    if (!quizStarted || isCompleted || hasSubmitted) return;

    if (timeLeft === 0) {
      // Auto-submit when timer expires
      handleOptionClick(-1); // Submit with invalid index representing timeout
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, isCompleted, hasSubmitted]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasSubmitted(false);
    setScore(0);
    setTimeLeft(SECONDS_PER_QUESTION);
    setIsCompleted(false);
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasSubmitted(false);
      setTimeLeft(SECONDS_PER_QUESTION);
    } else {
      setIsCompleted(true);
    }
  };

  const getPerformanceSummary = (pct) => {
    if (pct >= 80) return { title: 'Security Architect', desc: 'Incredible awareness level. You correctly diagnosed all key vulnerability paths. Keep protecting the nodes!', color: 'text-emerald-400' };
    if (pct >= 60) return { title: 'Sentinel Guard', desc: 'Good baseline safety knowledge. Strengthen minor areas like public networks or update configurations to lock it down.', color: 'text-amber-400' };
    return { title: 'Compromised Node', desc: 'Critical knowledge gaps detected. Re-evaluate phishing signs, passwords, and data sniff scenarios immediately.', color: 'text-rose-400' };
  };

  const scorePercentage = Math.round((score / totalQuestions) * 100);
  const summary = getPerformanceSummary(scorePercentage);

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-sky-400" />
            Awareness Training Quiz
          </h2>
          <p className="text-xs text-slate-400 mt-1">Audit your cybersecurity awareness with randomized scenario challenges.</p>
        </div>
      </div>

      {!quizStarted ? (
        /* Welcome Start Screen */
        <GlassCard className="p-8 border-slate-800 text-center space-y-6 max-w-xl mx-auto py-12 relative">
          <div className="scanline" />
          <div className="w-16 h-16 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 flex items-center justify-center mx-auto">
            <HelpCircle className="w-8 h-8 fill-sky-400/5" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-extrabold text-white">Initiate Security Quiz</h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
              Test your knowledge on passwords, phishing, public networks, and social engineering. 
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 text-left max-w-sm mx-auto space-y-2.5 font-mono text-[11px] text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
              <span>Questions: {totalQuestions} scenarios</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
              <span>Countdown: {SECONDS_PER_QUESTION}s per question</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
              <span>Standard Pass grade: 80% or higher</span>
            </div>
          </div>

          <button
            onClick={handleStartQuiz}
            className="w-full max-w-xs h-11 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:opacity-95 text-slate-950 font-bold text-xs tracking-wider uppercase transition-opacity shadow-glow-primary/10 mx-auto"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            Launch Diagnostics
          </button>
        </GlassCard>
      ) : !isCompleted ? (
        /* Quiz Gameplay Screen */
        <div className="space-y-6">
          {/* Stepper info */}
          <div className="flex justify-between items-center text-xs font-semibold text-slate-400 px-1">
            <span>Question {currentIndex + 1} of {totalQuestions}</span>
            
            {/* Timer component */}
            <div className={`flex items-center gap-1.5 font-mono font-bold ${timeLeft <= 5 ? 'text-rose-400 animate-pulse' : 'text-slate-350'}`}>
              <Clock className="w-4 h-4" />
              <span>{timeLeft}s</span>
            </div>
          </div>

          {/* Time Limit meter */}
          <div className="w-full h-1 rounded-full bg-slate-900 overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${timeLeft <= 5 ? 'bg-rose-500' : 'bg-sky-500 shadow-glow-primary'}`}
              style={{ width: `${(timeLeft / SECONDS_PER_QUESTION) * 100}%` }}
            />
          </div>

          {/* Question Card */}
          <GlassCard className="p-8 border-slate-800/80 min-h-[380px] flex flex-col justify-between relative">
            <div className="scanline" />
            
            <div className="space-y-6">
              <h3 className="text-base sm:text-lg font-bold text-white leading-snug text-left">{currentQuestion.question}</h3>
              
              {/* Options */}
              <div className="space-y-3 pt-2">
                {currentQuestion.options.map((opt, optIdx) => {
                  const isSelected = selectedOption === optIdx;
                  const isCorrect = optIdx === currentQuestion.correctAnswer;
                  
                  let optionClass = 'border-slate-800 bg-slate-900/30 text-slate-350 hover:bg-slate-900/60 hover:text-slate-200';
                  
                  if (hasSubmitted) {
                    if (isCorrect) {
                      optionClass = 'border-emerald-500 bg-emerald-500/10 text-emerald-300 pointer-events-none';
                    } else if (isSelected) {
                      optionClass = 'border-rose-500 bg-rose-500/10 text-rose-300 pointer-events-none';
                    } else {
                      optionClass = 'border-slate-850 bg-slate-900/10 text-slate-500 pointer-events-none';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => handleOptionClick(optIdx)}
                      className={`w-full p-4 rounded-xl border text-xs font-semibold text-left transition-all leading-normal flex items-start gap-3 ${optionClass}`}
                    >
                      <span className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 text-[10px] font-black shrink-0 ${isSelected ? 'border-sky-500 text-sky-400' : 'border-slate-700 text-slate-500'}`}>
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation box on submit */}
            {hasSubmitted && (
              <div className="space-y-6 mt-8 pt-6 border-t border-slate-800/80">
                <div className={`p-4 rounded-xl border text-left flex items-start gap-3 ${selectedOption === currentQuestion.correctAnswer ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/5 border-rose-500/20 text-rose-400'}`}>
                  <div className="p-1 rounded-lg bg-slate-950 border border-slate-850 shrink-0 mt-0.5">
                    {selectedOption === currentQuestion.correctAnswer ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : selectedOption === -1 ? (
                      <Clock className="w-4 h-4 text-rose-400 animate-pulse" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-400" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider">
                      {selectedOption === currentQuestion.correctAnswer ? 'Verification Successful' : selectedOption === -1 ? 'Time Limit Expired' : 'Anomalous Entry Detected'}
                    </h4>
                    <p className="text-xs text-slate-350 leading-relaxed">{currentQuestion.explanation}</p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 h-11 rounded-xl bg-sky-500 hover:opacity-95 text-slate-950 font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 transition-opacity shadow-glow-primary/10"
                  >
                    {currentIndex === totalQuestions - 1 ? 'Calculate Score' : 'Next Scenario'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      ) : (
        /* Final results screen */
        <GlassCard className="p-8 border-slate-800 max-w-xl mx-auto text-center space-y-6 animate-fade-in relative">
          <div className="scanline" />
          <h3 className="font-extrabold text-[10px] uppercase tracking-widest text-slate-500 mb-2">Diagnostic Evaluation</h3>
          
          <div className="flex flex-col items-center justify-center">
            <Gauge value={scorePercentage} label={`${score}/${totalQuestions} Correct`} />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <p className={`text-base font-extrabold tracking-tight ${summary.color}`}>
              {summary.title}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {summary.desc}
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 text-left max-w-sm mx-auto space-y-2.5 font-mono text-[11px] text-slate-400">
            <div className="flex justify-between items-center">
              <span>Points Earned:</span>
              <span className="text-sky-400 font-extrabold">+{score * 50} XP</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Security Index Rank:</span>
              <span className="text-indigo-400 font-extrabold">Level Up (+1 rank)</span>
            </div>
          </div>

          <div className="flex gap-4 max-w-sm mx-auto">
            <button
              onClick={handleStartQuiz}
              className="flex-1 h-11 flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:opacity-95 text-slate-950 font-bold text-xs tracking-wider uppercase transition-opacity shadow-glow-primary/10"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Quiz
            </button>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
