import React, { useState, useEffect } from 'react';

interface LoadingProps {
  step: string;
}

const Loading: React.FC<LoadingProps> = ({ step }) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 text-center">
      
      <div className="relative mb-6">
         {/* The Menacing Kanji */}
         <div className="menacing-shake text-6xl md:text-8xl text-pink-600 font-black font-katakana select-none drop-shadow-[0_5px_0_#000]">
            ゴゴゴ
         </div>
      </div>

      <div className="bg-black/50 backdrop-blur-md p-4 rounded-lg border border-purple-500 max-w-xs w-full mx-auto">
         <div className="w-full bg-gray-900 h-3 rounded-full overflow-hidden border border-gray-700 mb-3">
             <div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 animate-[pulse_1s_ease-in-out_infinite] w-full origin-left scale-x-100"></div>
         </div>
         <h2 className="text-yellow-400 font-jojo text-sm md:text-base uppercase tracking-wider">
            {step}{dots}
         </h2>
      </div>
    </div>
  );
};

export default Loading;