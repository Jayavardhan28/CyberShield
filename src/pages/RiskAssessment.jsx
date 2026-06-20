import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, ChevronRight, HelpCircle, RotateCcw, AlertTriangle, ArrowRight, Lightbulb } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Gauge from '../components/Gauge';
import { riskAssessmentQuestions } from '../data/mockData';

export default function RiskAssessment() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const totalQuestions = riskAssessmentQuestions.length;

  const handleSelectOption = (questionId, optionIndex) => {
    setSelections({
      ...selections,
      [questionId]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentStep < totalQuestions - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setSelections({});
    setIsCompleted(false);
  };

  // Calculate scores
  const calculateFinalScore = () => {
    let totalScore = 0;
    riskAssessmentQuestions.forEach((q) => {
      const selectedOptIdx = selections[q.id];
      if (selectedOptIdx !== undefined) {
        totalScore += q.options[selectedOptIdx].score;
      }
    });
    return Math.round(totalScore / totalQuestions);
  };

  const getScoreRating = (score) => {
    if (score >= 80) return { label: 'Low Risk - Secure', color: 'text-emerald-400', bannerBg: 'bg-emerald-500/10 border-emerald-500/20', desc: 'Your devices and habits are highly resilient against cyber vectors.' };
    if (score >= 50) return { label: 'Medium Risk - Vulnerable', color: 'text-amber-400', bannerBg: 'bg-amber-500/10 border-amber-500/20', desc: 'There are safety gaps that leave you exposed to malicious attacks.' };
    return { label: 'High Risk - Dangerous', color: 'text-rose-400', bannerBg: 'bg-rose-500/10 border-rose-500/20', desc: 'Immediate action required. Your credentials and habits are critically vulnerable.' };
  };

  const currentQuestion = riskAssessmentQuestions[currentStep];
  const finalScore = calculateFinalScore();
  const rating = getScoreRating(finalScore);

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Page Description Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-sky-400" />
            Security Assessment Portal
          </h2>
          <p className="text-xs text-slate-400 mt-1">Audit your configuration settings, public routines, and password rules.</p>
        </div>
      </div>

      {!isCompleted ? (
        <div className="space-y-6">
          {/* Question Card Header (Progress) */}
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Progress: Question {currentStep + 1} of {totalQuestions}</span>
            <span>{Math.round(((currentStep) / totalQuestions) * 100)}% Complete</span>
          </div>
          
          {/* Progress bar */}
          <div className="w-full h-1.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
            <div 
              className="h-full bg-sky-500 shadow-glow-primary transition-all duration-300"
              style={{ width: `${((currentStep + 1) / totalQuestions) * 100}%` }}
            />
          </div>

          {/* Active Question Box */}
          <GlassCard className="p-8 border-slate-800/80 min-h-[380px] flex flex-col justify-between relative">
            <div className="scanline" />
            
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                {currentQuestion.category}
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">{currentQuestion.question}</h3>
              
              <div className="space-y-3 pt-2">
                {currentQuestion.options.map((opt, optIdx) => {
                  const isSelected = selections[currentQuestion.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                      className={`
                        w-full p-4 rounded-xl border text-left text-xs font-medium transition-all leading-normal flex items-start gap-3
                        ${isSelected 
                          ? 'border-sky-500 bg-sky-500/10 text-sky-300' 
                          : 'border-slate-800 bg-slate-900/30 text-slate-350 hover:bg-slate-900/60 hover:text-slate-200'
                        }
                      `}
                    >
                      <span className={`
                        w-4 h-4 rounded-full border flex items-center justify-center mt-0.5 flex-shrink-0
                        ${isSelected ? 'border-sky-500 bg-sky-500 text-slate-950 font-extrabold' : 'border-slate-700'}
                      `}>
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                      </span>
                      {opt.text}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stepper Footer Controls */}
            <div className="flex justify-between items-center pt-6 mt-8 border-t border-slate-800/85">
              <button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="px-5 h-10 flex items-center justify-center text-xs font-bold text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                Back
              </button>
              
              <button
                type="button"
                onClick={handleNext}
                disabled={selections[currentQuestion.id] === undefined}
                className="px-6 h-10 rounded-xl bg-sky-500 hover:opacity-95 text-slate-950 font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 transition-opacity disabled:opacity-40 disabled:pointer-events-none shadow-glow-primary/10"
              >
                {currentStep === totalQuestions - 1 ? 'Finish audit' : 'Next Question'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </GlassCard>
        </div>
      ) : (
        /* Final Score Page */
        <div className="space-y-6 animate-fade-in">
          <div className="grid md:grid-cols-12 gap-6">
            {/* Score Summary Panel */}
            <GlassCard className="md:col-span-5 p-8 border-slate-800 flex flex-col items-center justify-center text-center">
              <h3 className="font-extrabold text-sm uppercase tracking-widest text-slate-400 mb-6">Security Rating</h3>
              <Gauge value={finalScore} label="Safety Score" />
              
              <div className="mt-8 space-y-2">
                <p className={`text-base font-extrabold tracking-tight ${rating.color}`}>
                  {rating.label}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed max-w-[240px]">
                  {rating.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-8 w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold transition-all hover:bg-slate-900/60"
              >
                <RotateCcw className="w-4 h-4" />
                Retry Assessment
              </button>
            </GlassCard>

            {/* Recommendations Log */}
            <div className="md:col-span-7 space-y-4">
              <h3 className="text-sm font-bold text-slate-400 pl-1 uppercase tracking-wider">Human Firewall Action Items</h3>
              
              <div className="space-y-3.5">
                {riskAssessmentQuestions.map((q) => {
                  const selectedOptIdx = selections[q.id];
                  const chosenOpt = q.options[selectedOptIdx];
                  const isHealthy = chosenOpt.score >= 80;

                  return (
                    <div 
                      key={q.id}
                      className={`
                        p-4 rounded-xl border flex items-start gap-4 transition-colors
                        ${isHealthy 
                          ? 'border-emerald-500/20 bg-emerald-500/5' 
                          : chosenOpt.score >= 50
                            ? 'border-amber-500/20 bg-amber-500/5'
                            : 'border-rose-500/20 bg-rose-500/5'
                        }
                      `}
                    >
                      <div className={`p-1.5 rounded-lg bg-slate-900 border border-slate-800 mt-0.5 ${isHealthy ? 'text-emerald-400' : chosenOpt.score >= 50 ? 'text-amber-400' : 'text-rose-400'}`}>
                        {isHealthy ? <ShieldCheck className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4 animate-pulse" />}
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <h4 className="text-xs font-extrabold text-slate-350">{q.category}</h4>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 ${isHealthy ? 'text-emerald-400' : chosenOpt.score >= 50 ? 'text-amber-400' : 'text-rose-400'}`}>
                            {chosenOpt.score}/100
                          </span>
                        </div>
                        <p className="text-xs text-slate-200 leading-normal">{chosenOpt.text}</p>
                        <p className="text-[11px] text-slate-400 leading-normal flex items-start gap-1 pt-1 italic">
                          <Lightbulb className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>Tip: {chosenOpt.recommendation}</span>
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
