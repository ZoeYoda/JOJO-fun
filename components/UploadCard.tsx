
import React, { useCallback, useState, useEffect } from 'react';
import { Language } from '../types';
import { getTranslation } from '../constants';

interface UploadCardProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  language: Language;
  compact?: boolean;
}

const UploadCard: React.FC<UploadCardProps> = ({ onFileSelect, selectedFile, language, compact = false }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const t = getTranslation(language);

  useEffect(() => {
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
    }
  }, [selectedFile]);

  const handleChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onFileSelect(event.target.files[0]);
    }
  }, [onFileSelect]);

  return (
    <div className={`w-full h-full flex flex-col transition-all duration-500 ${compact ? '' : 'max-h-[600px]'}`}>
      {/* Tarot Card Aesthetic Container */}
      <div className={`
        relative group flex-grow flex flex-col h-full bg-[#1a1a1a] border-[6px] border-double border-[#d4af37] rounded-sm shadow-hard p-1.5
        ${compact ? '' : 'hover:shadow-hard-pink hover:scale-[1.01] transition-all duration-300'}
      `}>
        
        {/* Decorative Corners */}
        <div className="absolute top-1 left-1 w-6 h-6 border-t-2 border-l-2 border-yellow-500 z-20"></div>
        <div className="absolute top-1 right-1 w-6 h-6 border-t-2 border-r-2 border-yellow-500 z-20"></div>
        <div className="absolute bottom-1 left-1 w-6 h-6 border-b-2 border-l-2 border-yellow-500 z-20"></div>
        <div className="absolute bottom-1 right-1 w-6 h-6 border-b-2 border-r-2 border-yellow-500 z-20"></div>

        {/* Main Content */}
        <div className="flex-grow bg-[#2a2a2a] border border-black relative overflow-hidden flex flex-col">
            <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,#fff_2px,#fff_4px)]"></div>

            <div className="relative z-10 flex-grow flex flex-col items-center justify-center p-4 text-center space-y-6 overflow-y-auto">
                
                {previewUrl ? (
                    <div className="w-full flex flex-col items-center space-y-4 animate-fade-in">
                        <h3 className={`font-jojo text-yellow-400 tracking-widest text-shadow-hard italic ${compact ? 'text-lg' : 'text-2xl'}`}>
                            {t.userLabel}
                        </h3>
                        <div className={`relative w-full border-[4px] border-white shadow-hard bg-black transform rotate-1 hover:rotate-0 transition-transform duration-300 ${compact ? 'max-w-[150px]' : 'max-w-[250px] aspect-[3/4]'}`}>
                            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                        
                        <label className="cursor-pointer mt-4 relative group/btn transform hover:scale-105 transition-transform">
                            <span className="absolute top-0 left-0 w-full h-full bg-pink-600 translate-x-1 translate-y-1"></span>
                            <span className="relative inline-block bg-yellow-400 text-black font-black font-manga text-sm md:text-base px-4 py-2 border-2 border-black">
                                {t.retakeBtn}
                            </span>
                            <input type="file" accept="image/*" onChange={handleChange} className="hidden" />
                        </label>
                    </div>
                ) : (
                    <>
                        <div className="space-y-2">
                            <h2 className={`font-jojo text-yellow-400 tracking-tight text-shadow-hard leading-tight ${compact ? 'text-2xl' : 'text-5xl'}`}>
                                {t.uploadTitle}
                            </h2>
                            {!compact && (
                                <p className="text-gray-400 font-mono text-xs uppercase tracking-widest">Only Stand Users May Enter</p>
                            )}
                        </div>

                        <div className={`relative flex items-center justify-center my-4 ${compact ? 'w-32 h-32' : 'w-48 h-48 lg:w-64 lg:h-64'}`}>
                             <div className="absolute inset-0 border-4 border-dashed border-gray-600 rounded-full animate-spin-slow opacity-50"></div>
                             <label className={`
                                cursor-pointer group/btn relative bg-yellow-400 rotate-45 border-4 border-black flex items-center justify-center shadow-hard-pink hover:scale-110 active:scale-95 transition-all duration-200
                                ${compact ? 'w-20 h-20' : 'w-32 h-32 lg:w-40 lg:h-40'}
                             `}>
                                <div className="-rotate-45 flex flex-col items-center">
                                    <span className={`font-black text-black leading-none mb-1 ${compact ? 'text-4xl' : 'text-6xl'}`}>+</span>
                                </div>
                                <input type="file" accept="image/*" onChange={handleChange} className="hidden" />
                            </label>
                        </div>

                        <div className="text-gray-500 font-mono text-[10px] max-w-[180px] border-t border-gray-600 pt-2">
                           {t.uploadBtn}
                        </div>
                    </>
                )}
            </div>

            {/* Bottom Plate */}
            <div className="h-6 md:h-8 bg-black w-full flex items-center justify-between px-3 border-t-2 border-[#d4af37] shrink-0">
                 <span className="text-[#d4af37] font-jojo text-[10px] md:text-sm">{t.partTitle}</span>
                 <span className="text-[#d4af37] font-jojo text-[10px] md:text-sm">{t.partSub}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default UploadCard;
