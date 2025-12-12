import React from 'react';
import { AnalysisResult, StrengthLevel } from '../types';
import { ShieldAlert, ShieldCheck, Shield } from 'lucide-react';

interface AnalysisDisplayProps {
  result: AnalysisResult | null;
  loading: boolean;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result, loading }) => {
  if (loading) {
    return (
      <div className="mt-8 space-y-4 animate-pulse">
        <div className="h-4 bg-slate-700 rounded w-1/4"></div>
        <div className="h-2 bg-slate-700 rounded w-full"></div>
        <div className="h-24 bg-slate-800 rounded-lg border border-slate-700"></div>
      </div>
    );
  }

  if (!result) return null;

  const getColor = (strength: StrengthLevel) => {
    switch (strength) {
      case StrengthLevel.WEAK: return "text-red-400 border-red-500/50 bg-red-500/10";
      case StrengthLevel.MEDIUM: return "text-yellow-400 border-yellow-500/50 bg-yellow-500/10";
      case StrengthLevel.STRONG: return "text-green-400 border-green-500/50 bg-green-500/10";
      default: return "text-slate-400 border-slate-500/50";
    }
  };

  const getIcon = (strength: StrengthLevel) => {
    switch (strength) {
      case StrengthLevel.WEAK: return <ShieldAlert className="w-6 h-6" />;
      case StrengthLevel.MEDIUM: return <Shield className="w-6 h-6" />;
      case StrengthLevel.STRONG: return <ShieldCheck className="w-6 h-6" />;
    }
  };

  const barColor = (score: number) => {
    if (score < 40) return "bg-red-500";
    if (score < 80) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Strength Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-200">Analysis Result</h2>
        <div className={`flex items-center space-x-2 px-4 py-1.5 rounded-full border ${getColor(result.strength)}`}>
          {getIcon(result.strength)}
          <span className="uppercase font-bold tracking-wider text-sm">{result.strength}</span>
        </div>
      </div>

      {/* Score Bar */}
      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
        <div 
          className={`h-2.5 rounded-full transition-all duration-1000 ease-out ${barColor(result.score)}`} 
          style={{ width: `${result.score}%` }}
        ></div>
      </div>

      {/* Content */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
        <div className="mb-4">
            <h3 className="text-slate-300 font-medium mb-2">Why this rating?</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
                {result.explanation}
            </p>
        </div>

        {result.suggestions.length > 0 && (
          <div>
             <h3 className="text-slate-300 font-medium mb-2">Suggestions for improvement</h3>
             <ul className="space-y-2">
                {result.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="flex items-start text-sm text-slate-400">
                        <span className="mr-2 text-indigo-400">•</span>
                        {suggestion}
                    </li>
                ))}
             </ul>
          </div>
        )}
      </div>
    </div>
  );
};