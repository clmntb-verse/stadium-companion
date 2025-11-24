import React from 'react';
import { useStore } from '../store';
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from 'recharts';
import { Calendar, Users } from 'lucide-react';

export const StatsPage: React.FC = () => {
  const { currentStats } = useStore();
  
  return (
    <div className="p-4 pb-24 space-y-6 animate-[fadeIn_0.5s_ease-out]">
      
      {/* Match Info Header */}
      <div className="bg-surface border border-white/5 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Calendar size={16} className="text-accent" />
          <span className="text-gray-400 text-xs">23 Novembre 2025 • 21:00</span>
        </div>
        <div className="flex items-center gap-2">
          <Users size={16} className="text-accent" />
          <span className="text-gray-400 text-xs">Match Amical International</span>
        </div>
      </div>

      {/* Scoreboard */}
      <div className="bg-surface border border-white/5 rounded-3xl p-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full"></div>
         
         <div className="flex items-center justify-between mb-4">
            <div className="text-center w-1/3">
               <div className="w-16 h-16 mx-auto bg-white rounded-full p-2 mb-2 shadow-lg">
                  <img src="https://flagcdn.com/w80/fr.png" className="w-full h-full rounded-full object-cover" alt="France" />
               </div>
               <span className="text-white font-bold block text-lg">{currentStats.homeTeam}</span>
               <span className="text-gray-500 text-xs">France</span>
            </div>
            
            <div className="text-center w-1/3">
               <span className="text-4xl font-bold text-white tracking-widest">
                 {currentStats.homeScore} - {currentStats.awayScore}
               </span>
               <div className="mt-2 inline-block px-4 py-1 bg-red-500/20 text-red-400 text-sm font-bold rounded-full border border-red-500/20 animate-pulse">
                  {currentStats.time}
               </div>
            </div>

            <div className="text-center w-1/3">
               <div className="w-16 h-16 mx-auto bg-white rounded-full p-2 mb-2 shadow-lg">
                  <img src="https://flagcdn.com/w80/jp.png" className="w-full h-full rounded-full object-cover" alt="Japon" />
               </div>
               <span className="text-white font-bold block text-lg">{currentStats.awayTeam}</span>
               <span className="text-gray-500 text-xs">Japan</span>
            </div>
         </div>
         
         {/* Possession Bar */}
         <div className="space-y-1">
             <div className="flex justify-between text-xs text-gray-400">
                <span>Possession</span>
             </div>
             <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden flex">
                <div style={{ width: `${currentStats.possession[0]}%` }} className="h-full bg-blue-500"></div>
                <div style={{ width: `${currentStats.possession[1]}%` }} className="h-full bg-red-500"></div>
             </div>
             <div className="flex justify-between text-xs text-white font-bold">
                <span>{currentStats.possession[0]}%</span>
                <span>{currentStats.possession[1]}%</span>
             </div>
         </div>
      </div>

      {/* Momentum Chart */}
      <div className="bg-surface border border-white/5 rounded-3xl p-4">
         <h3 className="text-white font-semibold mb-4">Momentum du Match</h3>
         <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={currentStats.momentum}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4A017" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#D4A017" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                     contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                     itemStyle={{ color: '#fff' }}
                  />
                  <XAxis dataKey="minute" stroke="#64748b" />
                  <Area type="monotone" dataKey="value" stroke="#D4A017" fillOpacity={1} fill="url(#colorVal)" />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Key Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface/50 border border-white/5 rounded-2xl p-4">
             <div className="text-gray-400 text-xs mb-1">Tirs Cadrés</div>
             <div className="text-2xl font-bold text-white">4 <span className="text-gray-600 text-lg">/ 2</span></div>
          </div>
          <div className="bg-surface/50 border border-white/5 rounded-2xl p-4">
             <div className="text-gray-400 text-xs mb-1">Précision Passes</div>
             <div className="text-2xl font-bold text-white">88% <span className="text-gray-600 text-lg">/ 76%</span></div>
          </div>
          <div className="bg-surface/50 border border-white/5 rounded-2xl p-4">
             <div className="text-gray-400 text-xs mb-1">Corners</div>
             <div className="text-2xl font-bold text-white">6 <span className="text-gray-600 text-lg">/ 3</span></div>
          </div>
          <div className="bg-surface/50 border border-white/5 rounded-2xl p-4">
             <div className="text-gray-400 text-xs mb-1">Cartons Jaunes</div>
             <div className="text-2xl font-bold text-yellow-500">1 <span className="text-gray-600 text-lg">/ 2</span></div>
          </div>
      </div>

    </div>
  );
};