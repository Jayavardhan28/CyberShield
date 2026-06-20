import React, { useState } from 'react';
import { Globe, ShieldCheck, ShieldAlert, AlertTriangle, Search, Cpu, CheckCircle2, XCircle, ArrowRight, Shield } from 'lucide-react';
import GlassCard from '../components/GlassCard';

export default function UrlScanner() {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [result, setResult] = useState(null);

  const scanSteps = [
    'Connecting to DNS routing layers...',
    'Validating SSL certificate signature...',
    'Analyzing WHOIS registrar records (Domain Age)...',
    'Heuristic search matching known phishing databases...',
    'Finalizing neural threat analysis...'
  ];

  const handleScan = (e) => {
    e.preventDefault();
    if (!url) return;

    setIsScanning(true);
    setResult(null);
    setScanStep(0);

    // Simulate multi-layered scanner
    const interval = setInterval(() => {
      setScanStep((prev) => {
        if (prev < scanSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          generateScanResult();
          return prev;
        }
      });
    }, 600);
  };

  const generateScanResult = () => {
    const cleanedUrl = url.toLowerCase().trim();
    
    // Core database matching rules
    let status = 'safe';
    let https = 'active';
    let reputation = 'Excellent';
    let confidenceScore = 98;
    let indicators = [];
    let recommendations = 'This domain is safe. Our crawlers found no history of credential harvesting, malware hosting, or typosquatting campaigns.';

    const isMaliciousKeyword = ['paypa1', 'paypal-security', 'free-gift', 'verify-account', 'netflix-billing', 'crypto-bonus', 'login-verify'].some(kw => cleanedUrl.includes(kw));
    const isSuspiciousExtension = ['.info', '.tk', '.xyz', '.cc', '.scr'].some(ext => cleanedUrl.endsWith(ext) || cleanedUrl.includes(ext + '/'));
    const isNoHttps = cleanedUrl.startsWith('http://') || (!cleanedUrl.startsWith('https://') && !cleanedUrl.includes('www.'));

    if (isMaliciousKeyword || isSuspiciousExtension) {
      status = 'danger';
      https = isNoHttps ? 'missing' : 'active';
      reputation = 'Dangerous';
      confidenceScore = 15;
      indicators = [
        'Domain matches trademark typosquatting signatures.',
        'WHOIS record indicates domain was registered less than 7 days ago.',
        'Uses keywords highly related to financial credentials phishing.',
      ];
      if (isSuspiciousExtension) {
        indicators.push('Uses a high-risk generic Top-Level Domain (gTLD).');
      }
      recommendations = 'CRITICAL: Do not visit this page or submit any personal information. This URL is highly likely to be a credential harvesting page masquerading as a trusted brand.';
    } else if (isNoHttps) {
      status = 'suspicious';
      https = 'missing';
      reputation = 'Medium';
      confidenceScore = 65;
      indicators = [
        'Connection is unencrypted (HTTP). Traffic could be intercepted.',
        'Lacks active SSL certificate verified by CA authority.'
      ];
      recommendations = 'WARNING: Proceed with caution. While not explicitly blacklisted, this domain lacks SSL encryption, meaning passwords or credit cards sent to this site are sent in cleartext.';
    }

    setResult({
      url,
      status,
      https,
      reputation,
      confidenceScore,
      indicators,
      recommendations
    });
    setIsScanning(false);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Globe className="w-5 h-5 text-sky-400" />
            URL Threat Intelligence Scanner
          </h2>
          <p className="text-xs text-slate-400 mt-1">Simulate scanning links or SMS attachments before interacting with them.</p>
        </div>
      </div>

      {/* URL Input Form */}
      <GlassCard className="p-6 border-slate-800/80">
        <form onSubmit={handleScan} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="e.g. https://paypal-security-update.com/restore-access"
              disabled={isScanning}
              className="w-full h-12 pl-11 pr-4 text-xs rounded-xl glass-input placeholder-slate-500"
            />
            <Search className="absolute left-4 top-4 w-4 h-4 text-slate-500" />
          </div>
          <button
            type="submit"
            disabled={isScanning || !url}
            className="h-12 px-8 rounded-xl bg-sky-500 hover:opacity-95 text-slate-950 font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-opacity disabled:opacity-45 disabled:pointer-events-none shadow-glow-primary/10"
          >
            {isScanning ? 'Scanning...' : 'Scan Domain'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </GlassCard>

      {/* Loading scanner animation */}
      {isScanning && (
        <GlassCard className="p-8 border-slate-800 flex flex-col items-center justify-center text-center space-y-6 min-h-[300px] relative overflow-hidden">
          <div className="scanline" />
          
          <div className="relative">
            {/* Spinning network nodes */}
            <div className="w-16 h-16 rounded-full border-2 border-sky-500/20 border-t-sky-400 animate-spin flex items-center justify-center">
              <Cpu className="w-6 h-6 text-sky-400 animate-pulse" />
            </div>
          </div>
          
          <div className="space-y-2">
            <p className="text-xs font-mono font-bold text-sky-400">STAGE {scanStep + 1} OF 5</p>
            <p className="text-sm font-semibold text-slate-200">{scanSteps[scanStep]}</p>
          </div>
        </GlassCard>
      )}

      {/* Results Display Card */}
      {result && !isScanning && (
        <div className="grid md:grid-cols-12 gap-6 animate-fade-in">
          {/* Main Verdict Info */}
          <GlassCard className="md:col-span-5 p-6 border-slate-800 text-center flex flex-col items-center justify-center">
            <h3 className="font-extrabold text-[10px] uppercase tracking-widest text-slate-500 mb-6">Threat Verdict</h3>
            
            <div className="mb-6">
              {result.status === 'safe' && (
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-glow-success">
                  <ShieldCheck className="w-8 h-8" />
                </div>
              )}
              {result.status === 'suspicious' && (
                <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto shadow-glow-warning">
                  <AlertTriangle className="w-8 h-8 animate-pulse" />
                </div>
              )}
              {result.status === 'danger' && (
                <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto shadow-glow-danger">
                  <ShieldAlert className="w-8 h-8 animate-bounce" />
                </div>
              )}
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-bold block truncate max-w-[200px] mx-auto">{result.url}</span>
              <p className={`text-base font-black tracking-tight ${result.status === 'safe' ? 'text-emerald-400' : result.status === 'suspicious' ? 'text-amber-400' : 'text-rose-400'}`}>
                {result.status.toUpperCase()} DOMAIN
              </p>
            </div>

            {/* Score progress slider */}
            <div className="w-full mt-6 space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-slate-500">
                <span>Trust Score</span>
                <span className={result.status === 'safe' ? 'text-emerald-400' : result.status === 'suspicious' ? 'text-amber-400' : 'text-rose-400'}>
                  {result.confidenceScore}%
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${result.status === 'safe' ? 'bg-emerald-500 shadow-glow-success' : result.status === 'suspicious' ? 'bg-amber-500 shadow-glow-warning' : 'bg-rose-500 shadow-glow-danger'}`}
                  style={{ width: `${result.confidenceScore}%` }}
                />
              </div>
            </div>
          </GlassCard>

          {/* Details & Logs */}
          <div className="md:col-span-7 space-y-4">
            <h3 className="text-sm font-bold text-slate-400 pl-1 uppercase tracking-wider">Analysis Log Details</h3>
            
            <GlassCard className="p-6 border-slate-800 space-y-5">
              {/* SSL & Rep */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">HTTPS Status</p>
                  <p className={`text-xs font-black mt-1 flex items-center gap-1.5 ${result.https === 'active' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {result.https === 'active' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Active (TLS 1.3)
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 shrink-0" />
                        Missing (Plain HTTP)
                      </>
                    )}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Domain Reputation</p>
                  <p className={`text-xs font-black mt-1 ${result.status === 'safe' ? 'text-emerald-400' : result.status === 'suspicious' ? 'text-amber-400' : 'text-rose-400'}`}>
                    {result.reputation}
                  </p>
                </div>
              </div>

              {/* Risk Indicators */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] uppercase tracking-widest font-black text-slate-500">Risk Indicators Checklist</h4>
                {result.indicators.length === 0 ? (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    No threat markers or brand-spoofing indicators detected.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {result.indicators.map((ind, i) => (
                      <div key={i} className="flex gap-2.5 p-3 rounded-lg bg-slate-900/50 border border-slate-800 text-slate-350 text-xs">
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span className="leading-normal">{ind}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recommendations */}
              <div className="space-y-2 border-t border-slate-800/80 pt-4">
                <h4 className="text-[10px] uppercase tracking-widest font-black text-slate-500">Security Recommendation</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{result.recommendations}</p>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
}
