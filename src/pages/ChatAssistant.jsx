import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Cpu, ShieldCheck, HelpCircle, AlertCircle, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { chatbotKnowledge } from '../data/mockData';

export default function ChatAssistant() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'assistant', text: "Hello! I am your CyberShield Assistant. Ask me anything about phishing, passwords, MFA, public WiFi, or antivirus protection, or click one of the suggested prompts below.", time: '12:00 PM' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Append User Message
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text.trim(),
      time: now
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response logic
    setTimeout(() => {
      let matchedResponse = null;
      const lowerText = text.toLowerCase();

      // Find keyword match
      for (const res of chatbotKnowledge.responses) {
        const matches = res.keywords.some(kw => lowerText.includes(kw));
        if (matches) {
          matchedResponse = res.answer;
          break;
        }
      }

      const replyText = matchedResponse || chatbotKnowledge.fallback;
      const assistantMsg = {
        id: Date.now() + 1,
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 h-[calc(100vh-140px)] animate-fade-in">
      {/* Chat Container */}
      <GlassCard className="lg:col-span-8 p-0 border-slate-800 flex flex-col h-full overflow-hidden relative">
        <div className="scanline" />
        
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/30">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-400">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-xs text-slate-200">CyberShield Assistant</h3>
              <span className="text-[9px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                Active Diagnostics Node
              </span>
            </div>
          </div>
          <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500">Secure TLS Session</span>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 font-sans text-xs">
          {messages.map((msg) => {
            const isAI = msg.sender === 'assistant';
            return (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${isAI ? 'mr-auto text-left' : 'ml-auto flex-row-reverse text-right'}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 
                  ${isAI 
                    ? 'bg-sky-500/10 text-sky-400 border-sky-500/25' 
                    : 'bg-slate-800 text-slate-350 border-slate-700'
                  }
                `}>
                  {isAI ? <Cpu className="w-4.5 h-4.5" /> : <span className="font-black text-[10px]">US</span>}
                </div>

                {/* Bubble content */}
                <div className="space-y-1">
                  <div className={`p-3.5 rounded-2xl leading-relaxed whitespace-pre-wrap
                    ${isAI 
                      ? 'bg-slate-900/60 border border-slate-800 text-slate-250 rounded-tl-none' 
                      : 'bg-gradient-to-r from-sky-500/15 to-indigo-500/15 border border-sky-500/20 text-sky-300 rounded-tr-none'
                    }
                  `}>
                    {msg.text}
                  </div>
                  <span className="text-[8px] text-slate-650 font-bold block px-1">{msg.time}</span>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 mr-auto text-left max-w-[80%]">
              <div className="w-8 h-8 rounded-lg border bg-sky-500/10 text-sky-400 border-sky-500/25 flex items-center justify-center shrink-0">
                <Cpu className="w-4.5 h-4.5 animate-bounce" />
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 rounded-tl-none flex items-center gap-1 h-10 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce"></span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggestions Panel footer */}
        <div className="px-4 py-3 border-t border-slate-850 bg-slate-900/15">
          <div className="flex flex-wrap gap-2 justify-start max-h-[85px] overflow-y-auto pr-1">
            {chatbotKnowledge.suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSuggestionClick(sug)}
                className="px-3 h-7 text-[10px] rounded-lg border border-slate-800 bg-slate-950/60 hover:bg-slate-900 hover:border-sky-500/30 text-slate-400 hover:text-sky-300 transition-all font-medium leading-none"
              >
                {sug}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/30">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="flex gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about credentials, WiFi networks, phishing indicators..."
              disabled={isTyping}
              className="flex-1 h-11 px-4 text-xs rounded-xl glass-input placeholder-slate-500"
            />
            <button
              type="submit"
              disabled={isTyping || !input.trim()}
              className="w-11 h-11 rounded-xl bg-sky-500 hover:opacity-95 text-slate-950 flex items-center justify-center transition-opacity disabled:opacity-40 disabled:pointer-events-none shadow-glow-primary/10 shrink-0"
            >
              <Send className="w-4 h-4 fill-slate-950" />
            </button>
          </form>
        </div>
      </GlassCard>

      {/* Recommended Tips Panel */}
      <div className="lg:col-span-4 flex flex-col gap-4 h-full overflow-hidden">
        <h3 className="text-sm font-bold text-slate-400 pl-1 uppercase tracking-wider shrink-0">Cyber Security Tip Sheets</h3>
        
        <GlassCard className="p-5 border-slate-800 overflow-y-auto flex-1 space-y-4">
          <div className="space-y-3">
            <h4 className="text-xs font-black text-slate-200 flex items-center gap-2">
              <ShieldCheck className="w-4.5 h-4.5 text-emerald-400" />
              Password Safety Routine
            </h4>
            <ul className="text-[10px] text-slate-400 space-y-2 list-disc pl-4 leading-relaxed font-sans">
              <li>Deploy unique 16+ character passphrases on every service.</li>
              <li>Avoid simple substitutions (like P@ssword1). Hackers crack these in seconds.</li>
              <li>Enable Master Authenticator logins on your password manager.</li>
            </ul>
          </div>

          <div className="space-y-3 border-t border-slate-850 pt-4">
            <h4 className="text-xs font-black text-slate-200 flex items-center gap-2">
              <ShieldAlert className="w-4.5 h-4.5 text-amber-400 animate-pulse" />
              Spotting Phishing Scenarios
            </h4>
            <ul className="text-[10px] text-slate-400 space-y-2 list-disc pl-4 leading-relaxed font-sans">
              <li>Inspect full sender headers. Spoofed names are easy; domains are not.</li>
              <li>Ignore high panic warnings demanding actions under threats of closing accounts.</li>
              <li>Hover over hyperlink anchors to examine the true destination paths.</li>
            </ul>
          </div>

          <div className="space-y-3 border-t border-slate-850 pt-4">
            <h4 className="text-xs font-black text-slate-200 flex items-center gap-2">
              <Sparkles className="w-4.5 h-4.5 text-purple-400" />
              Zero Trust Principles
            </h4>
            <ul className="text-[10px] text-slate-400 space-y-2 list-disc pl-4 leading-relaxed font-sans">
              <li>Never assume internal messages (HR/CEO) are safe. Verify out-of-band.</li>
              <li>Assume public hotspots are hostile networks. Always secure with a VPN.</li>
              <li>Set automatic patches for operating systems to stop zero-days.</li>
            </ul>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
