import React from 'react';
import { GenerationResult, Language, LocalizedText } from '../types';
import StandRadar from './StandRadar';
import { getTranslation } from '../constants';

interface ResultProps {
  result: GenerationResult;
  language: Language;
}

// Helper to extract text based on language safely
const getText = (obj: LocalizedText | string | undefined | null, lang: Language): string => {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || '';
};

export const ResultImage: React.FC<ResultProps> = ({ result, language }) => {
  const { standData, imageUrl } = result;
  
  return (
    <div className="w-full h-full flex flex-col relative animate-fade-in overflow-hidden group">
      {/* Stylized Border Container - Fills Height */}
      <div className="relative h-full bg-yellow-400 p-1 md:p-2 shadow-hard rounded-sm md:transform md:-rotate-1 md:group-hover:rotate-0 transition-transform duration-500 ease-out">
        <div className="relative h-full w-full bg-indigo-900 border-4 border-black overflow-hidden flex flex-col">
            {/* Background rays */}
            <div className="absolute inset-0 bg-[repeating-conic-gradient(#4338ca_0_15deg,#3730a3_15deg_30deg)] opacity-50"></div>
            
            {/* Main Image - Contain to ensure full visibility */}
            <div className="flex-grow relative z-10 flex items-center justify-center bg-black/20 p-4">
                 <img 
                    src={imageUrl} 
                    alt="Jojo Transformation" 
                    className="max-w-full max-h-full object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
                />
            </div>

            {/* Floating SFX */}
            <div className="absolute top-4 left-4 text-pink-500 font-katakana text-5xl md:text-7xl font-black select-none text-shadow-hard z-20 mix-blend-hard-light opacity-90 animate-pulse">
                ド<br/>ン<br/>ッ
            </div>

            {/* Name Tag */}
            <div className="absolute bottom-8 right-0 bg-pink-600 text-white border-y-4 border-l-4 border-black px-4 md:px-6 py-2 shadow-hard z-30 max-w-[90%]">
                 <h2 className="font-jojo text-lg md:text-2xl tracking-widest uppercase font-black italic truncate">
                    {getText(standData.userJojoName, language)}
                </h2>
            </div>
        </div>
      </div>
    </div>
  );
};

export const ResultStats: React.FC<ResultProps> = ({ result, language }) => {
  const { standData } = result;
  const t = getTranslation(language);

  return (
    <div className="h-full w-full animate-fade-in flex flex-col overflow-y-auto custom-scrollbar">
        {/* Stats Sheet (The "Stand File") */}
        <div className="bg-[#f0f0f0] border-4 border-black shadow-hard-yellow relative flex-grow min-h-0 flex flex-col">
            
            {/* Header Bar */}
            <div className="bg-black h-12 flex items-center justify-between px-4 overflow-hidden shrink-0 relative">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,#333_2px,#333_4px)] opacity-30"></div>
                <span className="text-yellow-400 font-mono text-xs tracking-[0.3em] z-10 relative">STAND PARAMETERS</span>
                <div className="flex space-x-1">
                    <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse"></div>
                    <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                </div>
            </div>

            {/* Main Content */}
            <div className="p-4 md:p-5 flex flex-col gap-4 flex-grow overflow-y-auto custom-scrollbar relative">
                 {/* Grid Texture */}
                 <div className="absolute inset-0 opacity-[0.07] bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] pointer-events-none"></div>
                
                {/* Stand Name */}
                <div className="relative transform -skew-x-6 border-l-8 border-pink-600 pl-4 py-2 bg-white shadow-[4px_4px_0px_rgba(0,0,0,0.1)] shrink-0">
                    <h1 className="text-3xl md:text-4xl text-black font-manga uppercase leading-none tracking-wide break-words text-shadow-hard text-transparent bg-clip-text bg-gradient-to-b from-indigo-600 to-indigo-900 filter drop-shadow-lg">
                        {getText(standData.standName, language)}
                    </h1>
                </div>

                {/* Stats Visualization Area */}
                <div className="flex flex-col xl:flex-row items-center gap-4 shrink-0">
                    {/* Radar */}
                    <div className="relative z-10 transform scale-95">
                        <StandRadar stats={standData.standStats} language={language} />
                    </div>

                    {/* Stat Circles Grid */}
                    <div className="grid grid-cols-3 gap-2 w-full">
                        {standData.standStats && Object.entries(standData.standStats).map(([key, val]) => {
                             const fullLabel = t.stats[key as keyof typeof t.stats] || key;
                             const valStr = (val || '') as string;
                             // Color coding based on value
                             const isHigh = valStr.includes('A') || valStr.includes('B');
                             const colorClass = isHigh ? 'text-pink-600 border-pink-600' : 'text-black border-black';
                             
                             return (
                                <div key={key} className="aspect-square relative flex items-center justify-center">
                                    <div className={`w-full h-full rounded-full border-[3px] ${colorClass} flex items-center justify-center bg-white shadow-[2px_2px_0_rgba(0,0,0,0.2)] relative overflow-hidden group`}>
                                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[length:4px_4px]"></div>
                                        <span className={`font-black font-manga text-2xl md:text-3xl ${colorClass} z-10`}>{valStr.substring(0,1)}</span>
                                        <span className="absolute bottom-1.5 text-[7px] font-black uppercase tracking-tighter bg-white px-1 border border-gray-200">{fullLabel}</span>
                                    </div>
                                </div>
                             );
                        })}
                    </div>
                </div>

                {/* Abilities Section */}
                <div className="space-y-4 mt-2">
                     <div className="flex items-center gap-2 border-b-4 border-black pb-1">
                        <span className="text-2xl">⚡</span>
                        <h3 className="font-jojo font-black text-xl uppercase tracking-wider">{t.abilities}</h3>
                     </div>
                     
                     <div className="grid gap-3">
                        {standData.abilities && standData.abilities.map((ability, idx) => (
                            <div key={idx} className="bg-white border-2 border-black p-3 shadow-[4px_4px_0_#000] relative hover:translate-x-1 transition-transform">
                                <div className="absolute -left-1 -top-2 bg-yellow-400 border border-black px-2 text-[10px] font-bold font-mono transform -rotate-3">
                                    ABILITY {idx + 1}
                                </div>
                                <h4 className="font-black font-manga text-lg text-indigo-800 mb-1 mt-1">
                                    {getText(ability?.name, language)}
                                </h4>
                                <p className="text-sm font-bold text-gray-800 leading-snug font-sans">
                                    {getText(ability?.description, language)}
                                </p>
                            </div>
                        ))}
                     </div>
                </div>

                {/* Footer / Battle Cry */}
                <div className="mt-auto pt-4">
                    <div className="bg-black p-4 transform skew-y-1 relative overflow-hidden">
                        <div className="absolute -right-4 -bottom-8 text-8xl opacity-20 text-white font-manga select-none">JOJO</div>
                        <div className="relative z-10 text-center">
                             <p className="text-gray-500 text-[9px] uppercase tracking-[0.3em] mb-2">BATTLE CRY</p>
                             <p className="text-2xl md:text-3xl font-katakana font-black text-yellow-400 italic tracking-wider break-words drop-shadow-[0_2px_0_#ec4899]">
                                "{getText(standData.catchphrase, language)}"
                             </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};