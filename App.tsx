import React, { useState, useCallback } from 'react';
import UploadCard from './components/UploadCard';
import { ResultImage, ResultStats } from './components/Results';
import Loading from './components/Loading';
import { AppState, GenerationResult, Language } from './types';
import { fileToGenerativePart, generateStandStats, generateJojoArt } from './services/geminiService';
import { getTranslation } from './constants';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  
  const t = getTranslation(language);

  const handleFileSelect = useCallback(async (file: File) => {
    setSelectedFile(file);
    setError(null);
    
    // Start Transition immediately
    const currentT = getTranslation(language);
    setState(AppState.ANALYZING);
    setLoadingStep(currentT.loadingAnalyze);
    
    try {
      const imagePart = await fileToGenerativePart(file);
      
      const standData = await generateStandStats(imagePart, language);
      
      setState(AppState.GENERATING_ART);
      setLoadingStep(currentT.loadingArt);
      
      const imageUrl = await generateJojoArt(imagePart, standData.description);

      setResult({
        imageUrl,
        standData
      });
      setState(AppState.COMPLETE);

    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : "An unknown error occurred during the transformation.");
      setState(AppState.ERROR);
    }
  }, [language]);

  const isIdle = state === AppState.IDLE;

  return (
    <div className="h-screen w-screen bg-jojo-pattern text-white overflow-hidden flex flex-col font-sans relative">
      
      {/* Background Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

      {/* Header */}
      <header className="shrink-0 relative z-30 bg-black border-b-4 border-yellow-400 shadow-hard-pink h-16 flex items-center transition-all duration-500">
        <div className="w-full max-w-[1920px] mx-auto px-6 flex items-center justify-between">
          
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => { setState(AppState.IDLE); setResult(null); setSelectedFile(null); }}>
            <div className="bg-yellow-400 text-black font-black font-manga text-xl px-2 py-0.5 transform -skew-x-12 border-2 border-black group-hover:bg-pink-500 group-hover:text-white transition-colors">
                JOJO
            </div>
            <h1 className="font-jojo text-2xl text-white tracking-tighter hidden sm:block group-hover:text-yellow-400 transition-colors">
              {t.headerTitle}
            </h1>
          </div>

          <div className="flex gap-0 bg-white border-2 border-black rounded-sm shadow-[2px_2px_0_#ec4899]">
            {[
                { code: 'en', label: 'EN' },
                { code: 'zh', label: '中文' },
                { code: 'ja', label: 'JP' }
            ].map((lang) => (
                <button 
                    key={lang.code}
                    onClick={() => setLanguage(lang.code as Language)}
                    className={`px-3 py-0.5 font-bold text-xs transition-all hover:bg-yellow-200 ${
                        language === lang.code 
                        ? 'bg-black text-yellow-400' 
                        : 'bg-transparent text-black'
                    }`}
                >
                    {lang.label}
                </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow w-full h-full relative z-10 p-4 lg:p-8 overflow-hidden flex flex-col items-center justify-center">
        
        <div className={`
            transition-all duration-700 ease-in-out w-full h-full
            ${isIdle ? 'max-w-md mx-auto flex items-center' : 'grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 max-w-[1920px]'}
        `}>
          
          {/* COL 1: Upload */}
          <div className={`
              transition-all duration-700 delay-0 h-full
              ${isIdle ? 'w-full' : 'lg:col-span-3 overflow-y-auto'}
          `}>
            <UploadCard 
              onFileSelect={handleFileSelect} 
              selectedFile={selectedFile}
              language={language}
              compact={!isIdle}
            />
          </div>

          {/* COL 2: Image (Hidden when Idle) */}
          {!isIdle && (
            <div className="lg:col-span-5 h-full flex flex-col min-h-0 animate-fade-in-right">
              {(state === AppState.ANALYZING || state === AppState.GENERATING_ART) && (
                 <div className="h-full flex items-center justify-center bg-black/80 border-4 border-purple-600 rounded-lg shadow-hard backdrop-blur-sm">
                   <Loading step={loadingStep} />
                 </div>
              )}
              {state === AppState.COMPLETE && result && (
                 <ResultImage result={result} language={language} />
              )}
              {state === AppState.ERROR && (
                 <div className="h-full bg-red-600 border-4 border-black p-8 flex flex-col items-center justify-center shadow-hard">
                   <h2 className="text-4xl font-black font-manga text-yellow-400 text-shadow-hard mb-4">{t.errorTitle}</h2>
                   <p className="text-white font-bold mb-6 text-center">{error}</p>
                   <button onClick={() => { setState(AppState.IDLE); setSelectedFile(null); }} className="bg-white text-black font-black px-6 py-2 border-2 border-black shadow-[4px_4px_0_#000] hover:translate-y-1 hover:shadow-none transition-all">{t.errorBtn}</button>
                 </div>
              )}
            </div>
          )}

          {/* COL 3: Stats (Hidden when Idle) */}
          {!isIdle && (
            <div className="lg:col-span-4 h-full flex flex-col min-h-0 animate-fade-in-right delay-200">
               {state === AppState.COMPLETE && result ? (
                  <ResultStats result={result} language={language} />
               ) : (
                  /* Placeholder for stats while loading */
                  (state === AppState.ANALYZING || state === AppState.GENERATING_ART) && (
                    <div className="h-full border-4 border-black bg-gray-900/50 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#000_0,#000_10px,#111_10px,#111_20px)] opacity-20"></div>
                        <div className="text-center opacity-50 animate-pulse z-10">
                            <div className="text-5xl mb-2 text-pink-600">⚠️</div>
                            <div className="font-jojo uppercase tracking-widest text-yellow-400">Analyzing Stand Data...</div>
                        </div>
                    </div>
                  )
               )}
            </div>
          )}

        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1a1a1a; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #ec4899; 
          border-radius: 3px;
        }
        .animate-fade-in-right {
            animation: fadeInRight 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0;
            transform: translateX(20px);
        }
        @keyframes fadeInRight {
            to { opacity: 1; transform: translateX(0); }
        }
        .delay-200 { animation-delay: 0.2s; }
      `}</style>
    </div>
  );
};

export default App;