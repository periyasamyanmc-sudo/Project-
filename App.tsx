import React, { useState, useEffect, useCallback } from 'react';
import { Eye, EyeOff, Lock, RefreshCw } from 'lucide-react';
import { analyzePasswordWithGemini } from './services/gemini';
import { AnalysisResult, PasswordCriteria } from './types';
import { CriteriaList } from './components/CriteriaList';
import { AnalysisDisplay } from './components/AnalysisDisplay';

const App: React.FC = () => {
  const [password, setPassword] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  
  // Basic criteria check for immediate feedback
  const [criteria, setCriteria] = useState<PasswordCriteria>({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  });

  const checkCriteria = useCallback((pwd: string) => {
    setCriteria({
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(pwd)
    });
  }, []);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    checkCriteria(newPassword);
    
    // Clear previous AI analysis when typing to avoid stale data
    if (analysisResult) {
        setAnalysisResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!password) return;
    
    setIsAnalyzing(true);
    try {
      const result = await analyzePasswordWithGemini(password);
      setAnalysisResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Debounce analysis or wait for user to stop typing? 
  // For a "Analyzer" tool, a button is often better UX than auto-triggering on every keystroke for an AI request.
  // We will use the button "Analyze".

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0f172a] to-black flex items-center justify-center p-4 sm:p-6">
      
      <div className="max-w-xl w-full">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl mb-4 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
            <Lock className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 tracking-tight mb-2">
            Sentinel
          </h1>
          <p className="text-slate-400">Advanced AI Password Strength Analyzer</p>
        </div>

        {/* Main Card */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
          
          {/* Input Section */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
            </div>
            <input
              type={isVisible ? "text" : "password"}
              className="block w-full pl-11 pr-12 py-4 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-mono tracking-wide"
              placeholder="Enter a password to analyze..."
              value={password}
              onChange={handlePasswordChange}
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            />
            <button
              type="button"
              onClick={() => setIsVisible(!isVisible)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-300 transition-colors focus:outline-none"
            >
              {isVisible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>

          <div className="mt-2 flex items-start space-x-2">
             <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-md p-2 flex-shrink-0">
                <span className="text-yellow-500 text-xs font-bold">WARNING</span>
             </div>
             <p className="text-xs text-slate-500 py-1">
                Do not enter real passwords you use for sensitive accounts. This tool sends the text to an AI model for analysis. Use this for testing password complexity patterns only.
             </p>
          </div>

          {/* Immediate Feedback Checklist */}
          <CriteriaList criteria={criteria} />

          {/* Action Button */}
          <button
            onClick={handleAnalyze}
            disabled={!password || isAnalyzing}
            className={`mt-8 w-full py-4 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 flex items-center justify-center space-x-2
              ${!password || isAnalyzing 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/25 active:scale-[0.98]'
              }`}
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Analyzing Pattern...</span>
              </>
            ) : (
              <span>Analyze Strength</span>
            )}
          </button>

          {/* AI Result Section */}
          <AnalysisDisplay result={analysisResult} loading={isAnalyzing} />

        </div>

        <div className="text-center mt-8 text-slate-600 text-sm">
            Powered by Google Gemini 2.5 Flash
        </div>

      </div>
    </div>
  );
};

export default App;