
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { StandStats, Language } from '../types';
import { getTranslation } from '../constants';

interface StandRadarProps {
  stats: StandStats;
  language: Language;
}

const statToVal = (stat: string): number => {
  const s = stat.toUpperCase();
  if (s.includes('A')) return 5;
  if (s.includes('B')) return 4;
  if (s.includes('C')) return 3;
  if (s.includes('D')) return 2;
  return 1; 
};

const StandRadar: React.FC<StandRadarProps> = ({ stats, language }) => {
  const t = getTranslation(language);

  const data = [
    { subject: t.stats.power, A: statToVal(stats.power), fullMark: 5 },
    { subject: t.stats.speed, A: statToVal(stats.speed), fullMark: 5 },
    { subject: t.stats.range, A: statToVal(stats.range), fullMark: 5 },
    { subject: t.stats.durability, A: statToVal(stats.durability), fullMark: 5 },
    { subject: t.stats.precision, A: statToVal(stats.precision), fullMark: 5 },
    { subject: t.stats.potential, A: statToVal(stats.potential), fullMark: 5 },
  ];

  return (
    <div className="relative w-40 h-40 md:w-48 md:h-48 mx-auto">
      {/* Outer Rotating Ring */}
      <div className="absolute -inset-4 rounded-full border-[3px] border-dashed border-gray-400 animate-[spin_10s_linear_infinite] opacity-50 pointer-events-none"></div>
      
      {/* The Metallic Disc Background */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-100 via-gray-300 to-gray-500 shadow-[0_0_10px_rgba(0,0,0,0.3)] border-2 border-gray-600">
        {/* Inner recessed circle */}
        <div className="absolute inset-1 rounded-full bg-gradient-to-tl from-gray-800 to-black shadow-inner opacity-90"></div>
      </div>

      {/* Crosshair */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
         <div className="w-full h-[1px] bg-pink-500/40"></div>
         <div className="h-full w-[1px] bg-pink-500/40 absolute"></div>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="65%" data={data}>
          <PolarGrid stroke="#444" strokeWidth={1} strokeDasharray="2 2" />
          
          <PolarAngleAxis 
            dataKey="subject" 
            tick={({ payload, x, y, textAnchor }) => {
                return (
                  <g className="recharts-layer recharts-polar-angle-axis-tick">
                    <text 
                      x={x} 
                      y={y} 
                      dy={y > 100 ? 10 : -5} 
                      textAnchor={textAnchor} 
                      className="fill-yellow-400 text-[8px] font-black font-katakana drop-shadow-sm uppercase tracking-tighter"
                    >
                      {payload.value}
                    </text>
                  </g>
                );
            }} 
          />

          <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
          
          <Radar
            name="Stats"
            dataKey="A"
            stroke="#ec4899" 
            strokeWidth={2}
            fill="#ec4899" 
            fillOpacity={0.5}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StandRadar;
