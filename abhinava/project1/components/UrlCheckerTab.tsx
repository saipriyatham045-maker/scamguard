
import React, { useState } from 'react';
import { Search, Clipboard, Loader2, CheckCircle2, AlertTriangle, AlertOctagon, History, Share2 } from 'lucide-react';
import { RiskLevel, ScamResult } from '../types';
import { checkUrlSafetyAI } from '../services/geminiService';

interface UrlCheckerTabProps {
  history: ScamResult[];
  onNewHistory: (res: ScamResult) => void;
}

const UrlCheckerTab: React.FC<UrlCheckerTabProps> = ({ history, onNewHistory }) => {
  const [urlInput, setUrlInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentResult, setCurrentResult] = useState<ScamResult | null>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrlInput(text);
    } catch (err) {
      console.error('Failed to read clipboard');
    }
  };

  const analyzeUrl = async () => {
    if (!urlInput) return;
    setIsAnalyzing(true);
    setCurrentResult(null);
    
    try {
      const result = await checkUrlSafetyAI(urlInput);
      setCurrentResult(result);
      onNewHistory(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.SAFE: return 'text-green-500';
      case RiskLevel.WARNING: return 'text-yellow-500';
      case RiskLevel.DANGER: return 'text-red-500';
    }
  };

  const getRiskBg = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.SAFE: return 'bg-green-500/10 border-green-500/30';
      case RiskLevel.WARNING: return 'bg-yellow-500/10 border-yellow-500/30';
      case RiskLevel.DANGER: return 'bg-red-500/10 border-red-500/30';
    }
  };

  const getRiskIcon = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.SAFE: return <CheckCircle2 className="w-10 h-10 text-green-500" />;
      case RiskLevel.WARNING: return <AlertTriangle className="w-10 h-10 text-yellow-500" />;
      case RiskLevel.DANGER: return <AlertOctagon className="w-10 h-10 text-red-500" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-white">Safety Checker</h2>
        <p className="text-sm text-slate-400">Deep link analysis powered by Gemini AI.</p>
      </div>

      <div className="space-y-3">
        <div className="relative">
          <input 
            type="text" 
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Paste URL to scan..."
            className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <button 
            onClick={handlePaste}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <Clipboard className="w-5 h-5" />
          </button>
        </div>
        
        <button 
          onClick={analyzeUrl}
          disabled={!urlInput || isAnalyzing}
          className="w-full bg-red-600 hover:bg-red-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              ANALYZING...
            </>
          ) : (
            'START SCAN'
          )}
        </button>
      </div>

      {currentResult && (
        <div className={`p-6 rounded-3xl border-2 transition-all animate-in slide-in-from-bottom-4 duration-300 ${getRiskBg(currentResult.level)}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              {getRiskIcon(currentResult.level)}
              <div>
                <p className="text-xs font-bold opacity-70 uppercase tracking-widest">Risk Category</p>
                <h3 className={`text-xl font-bold ${getRiskColor(currentResult.level)}`}>{currentResult.category}</h3>
              </div>
            </div>
            <div className="text-right">
                <p className="text-xs font-bold opacity-70 uppercase">Score</p>
                <p className={`text-2xl font-black ${getRiskColor(currentResult.level)}`}>{currentResult.riskScore}%</p>
            </div>
          </div>

          <div className="bg-black/20 rounded-xl p-4 mb-4">
             <p className="text-xs font-bold text-slate-400 uppercase mb-2">Analysis Breakdown</p>
             <ul className="space-y-2">
                {currentResult.details.map((detail, idx) => (
                  <li key={idx} className="text-sm text-slate-200 flex gap-2">
                    <span className="text-slate-500">•</span> {detail}
                  </li>
                ))}
             </ul>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" /> Share Results
            </button>
          </div>
        </div>
      )}

      {/* History Section */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <History className="w-4 h-4" /> Recent Checks
          </h3>
        </div>

        <div className="space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-8 text-slate-600 text-sm">No recent scans</div>
          ) : (
            history.map((item, idx) => (
              <div key={idx} className="bg-slate-800/50 p-3 rounded-xl flex items-center justify-between group">
                <div className="overflow-hidden">
                   <p className="text-white text-sm font-medium truncate max-w-[200px]">{item.url}</p>
                   <p className="text-[10px] text-slate-500">{new Date(item.timestamp).toLocaleTimeString()}</p>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-lg ${getRiskBg(item.level)} ${getRiskColor(item.level)}`}>
                  {item.riskScore}%
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default UrlCheckerTab;
