import React, { useState } from 'react';
import { useStore } from '../store';
import { Sun, Zap, ArrowRight, Navigation as NavIcon, Wind, Droplets } from 'lucide-react';
import { t } from '../translations';

export const HomePage: React.FC = () => {
  const { currentStadium, setActiveTab, settings, selectedTimeSlot, setSelectedTimeSlot, setNavigationTarget } = useStore();
  const { weather, pois, sunPath } = currentStadium;
  
  const recommendedGate = pois.find(p => p.type === 'gate' && p.recommended);
  const recommendedToilet = pois.find(p => p.type === 'toilet' && p.recommended);
  
  // Données soleil pour le time slot sélectionné
  const currentSunData = sunPath.find(s => s.time === selectedTimeSlot) || sunPath[0];
  
  // Température adaptée au time slot
  const getTemperatureForTime = (time: string) => {
    const hour = parseInt(time.split(':')[0]);
    const baseTemp = weather.temp;
    const variance = Math.sin((hour - 14) / 6 * Math.PI) * 4;
    return Math.round(baseTemp + variance);
  };
  
  const currentTemp = getTemperatureForTime(selectedTimeSlot);
  
  // Recommandation vestimentaire intelligente
  const getClothingRecommendation = () => {
    if (currentTemp >= 28 && currentSunData.intensity > 0.8) {
      return {
        icon: '🧢',
        text: 'Casquette + Crème solaire recommandées',
        color: 'from-orange-500 to-red-500'
      };
    } else if (currentTemp >= 20 && currentSunData.intensity > 0.6) {
      return {
        icon: '🧢',
        text: 'Casquette recommandée',
        color: 'from-yellow-500 to-orange-500'
      };
    } else if (currentTemp < 15) {
      return {
        icon: '🧥',
        text: 'Pull ou veste recommandé',
        color: 'from-blue-500 to-indigo-500'
      };
    } else {
      return {
        icon: '👕',
        text: 'Tenue légère conseillée',
        color: 'from-green-500 to-blue-500'
      };
    }
  };
  
  const clothingRec = getClothingRecommendation();

  // Calcul UV Index danger
  const uvDanger = weather.uv >= 8 ? 'Très élevé' : weather.uv >= 6 ? 'Élevé' : weather.uv >= 4 ? 'Modéré' : 'Faible';
  const uvColor = weather.uv >= 8 ? 'text-red-400' : weather.uv >= 6 ? 'text-orange-400' : weather.uv >= 4 ? 'text-yellow-400' : 'text-green-400';

  const handleNavigateTo = (poiId: string) => {
    setNavigationTarget(poiId);
    setActiveTab('map');
    if ('vibrate' in navigator) navigator.vibrate(20);
  };

  return (
    <div className="p-4 pb-24 space-y-6 animate-[fadeIn_0.5s_ease-out]">
      
      {/* Hero Stadium 3D Visualization Premium */}
      <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-b from-blue-900 via-primary to-black min-h-[320px]">
        
        {/* Header */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              <span className="text-white text-xs font-bold tracking-wider uppercase">
                LIVE
              </span>
            </div>
            <h2 className="text-white text-lg font-bold mt-2 drop-shadow-lg">{currentStadium.name}</h2>
            <p className="text-blue-200 text-xs">{currentStadium.capacity.toLocaleString()} places</p>
          </div>
          
          <button 
            onClick={() => {
              setActiveTab('stats');
              if ('vibrate' in navigator) navigator.vibrate(20);
            }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-full text-white hover:bg-white/20 active:scale-95 transition-all"
          >
            <ArrowRight size={20} />
          </button>
        </div>
        
        {/* 3D Stadium Enhanced avec position utilisateur */}
        <div className="relative h-64 flex items-center justify-center overflow-hidden pt-12">
          {/* Background satellite */}
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${currentStadium.mapImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.25,
              filter: 'blur(3px)'
            }}
          ></div>
          
          {/* 3D Stadium Structure */}
          <div className="relative z-10" style={{ perspective: '1000px' }}>
            {/* Outer ring */}
            <div 
              className="w-72 h-44 border-4 border-accent/50 rounded-[50%] relative"
              style={{ 
                transform: 'rotateX(65deg)',
                boxShadow: '0 0 60px rgba(212,160,23,0.3)'
              }}
            >
              {/* Inner pitch */}
              <div className="absolute inset-4 border-2 border-green-500/50 bg-gradient-to-br from-green-900/30 to-green-800/20 rounded-[50%] flex items-center justify-center">
                <div className="absolute inset-2 border border-green-500/30 rounded-[50%]"></div>
                
                {/* Center circle */}
                <div className="w-14 h-9 border border-green-500/40 rounded-full"></div>
              </div>
              
              {/* User Position (Vous) */}
              <div 
                className="absolute w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-lg z-20"
                style={{
                  left: '45%',
                  top: '60%',
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap">
                  Vous
                </div>
                <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping"></div>
              </div>
              
              {/* Sun Position */}
              <div 
                className="absolute w-10 h-10 bg-yellow-400 rounded-full shadow-[0_0_30px_rgba(250,204,21,0.8)] flex items-center justify-center z-10 transition-all duration-500"
                style={{
                  left: `${50 + Math.cos(currentSunData.angle * Math.PI / 180) * 48}%`,
                  top: `${50 - Math.sin(currentSunData.angle * Math.PI / 180) * 38}%`,
                  transform: 'translate(-50%, -50%)',
                  opacity: currentSunData.intensity,
                  filter: `brightness(${currentSunData.intensity * 1.2})`
                }}
              >
                <Sun size={18} className="text-yellow-900" />
              </div>
              
              {/* Shadow zones (enhanced) */}
              <div 
                className="absolute inset-0 rounded-[50%] transition-all duration-500"
                style={{
                  background: `linear-gradient(${currentSunData.angle + 180}deg, rgba(0,0,0,0) 0%, rgba(0,0,0,${0.5 * currentSunData.intensity}) 70%, rgba(0,0,0,${0.7 * currentSunData.intensity}) 100%)`
                }}
              ></div>
              
              {/* Sun rays */}
              {currentSunData.intensity > 0.7 && (
                <div 
                  className="absolute w-24 h-24 rounded-full"
                  style={{
                    left: `${50 + Math.cos(currentSunData.angle * Math.PI / 180) * 48}%`,
                    top: `${50 - Math.sin(currentSunData.angle * Math.PI / 180) * 38}%`,
                    transform: 'translate(-50%, -50%)',
                    background: `radial-gradient(circle, rgba(255,220,100,${currentSunData.intensity * 0.3}) 0%, transparent 70%)`,
                  }}
                ></div>
              )}
            </div>
          </div>
        </div>
        
        {/* Time Slider Premium */}
        <div className="absolute bottom-4 left-4 right-4 z-20 bg-black/50 backdrop-blur-md rounded-xl p-3 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white text-xs font-semibold flex items-center gap-2">
              <Sun size={14} className="text-accent" />
              Position du soleil
            </span>
            <div className="flex items-center gap-2">
              <span className="text-accent text-sm font-bold">{selectedTimeSlot}</span>
              <span className="text-blue-200 text-xs">• {currentTemp}°C</span>
            </div>
          </div>
          
          <input 
            type="range" 
            min="0" 
            max={sunPath.length - 1}
            value={sunPath.findIndex(s => s.time === selectedTimeSlot)}
            onChange={(e) => {
              const index = parseInt(e.target.value);
              setSelectedTimeSlot(sunPath[index].time);
              if ('vibrate' in navigator) navigator.vibrate(5);
            }}
            className="w-full h-2 bg-white/20 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #D4A017 0%, #D4A017 ${(sunPath.findIndex(s => s.time === selectedTimeSlot) / (sunPath.length - 1)) * 100}%, rgba(255,255,255,0.2) ${(sunPath.findIndex(s => s.time === selectedTimeSlot) / (sunPath.length - 1)) * 100}%, rgba(255,255,255,0.2) 100%)`
            }}
          />
          
          <div className="flex justify-between mt-1">
            <span className="text-gray-400 text-[10px]">{sunPath[0].time}</span>
            <span className="text-gray-400 text-[10px]">{sunPath[Math.floor(sunPath.length / 2)].time}</span>
            <span className="text-gray-400 text-[10px]">{sunPath[sunPath.length - 1].time}</span>
          </div>
        </div>
      </div>

      {/* Weather Cards Enhanced */}
      <div className="grid grid-cols-3 gap-3">
        
        {/* Temperature */}
        <div className="col-span-1 bg-gradient-to-br from-primary to-blue-700 rounded-2xl p-3 flex flex-col items-center justify-center space-y-1 active:scale-95 transition-transform shadow-lg">
           <Sun className="text-accent mb-1" size={24} />
           <span className="text-white font-bold text-xl">{currentTemp}°</span>
           <span className="text-blue-200 text-[10px] text-center leading-tight">{selectedTimeSlot}</span>
        </div>
        
        {/* UV Index */}
        <div className="col-span-1 bg-surface border border-white/5 rounded-2xl p-3 flex flex-col items-center justify-center space-y-1 active:scale-95 transition-transform">
           <Zap className={uvColor + " mb-1"} size={24} />
           <div className={uvColor + " font-bold text-lg"}>UV {weather.uv}</div>
           <span className="text-gray-400 text-[10px]">{uvDanger}</span>
        </div>
        
        {/* Clothing Recommendation */}
        <div className={`col-span-1 bg-gradient-to-br ${clothingRec.color} rounded-2xl p-3 flex flex-col items-center justify-center space-y-1 relative overflow-hidden active:scale-95 transition-transform shadow-lg`}>
           <span className="text-2xl mb-1">{clothingRec.icon}</span>
           <span className="text-white font-bold text-[9px] text-center leading-tight px-1">
             {clothingRec.text}
           </span>
           <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white/10 rounded-full blur-lg"></div>
        </div>
      </div>

      {/* Best Options Panel */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
            <h3 className="text-white font-semibold text-lg">Recommandations</h3>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-xs text-green-400 font-medium">LIVE</span>
            </div>
        </div>

        {/* Recommended Gate */}
        {recommendedGate && (
          <div className="bg-surface border border-white/5 rounded-2xl p-4 flex items-center justify-between hover:bg-white/5 active:bg-white/10 transition-colors shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 shrink-0">
                <ArrowRight size={22} />
              </div>
              <div>
                <p className="text-white font-medium text-sm">{recommendedGate.name}</p>
                <p className="text-gray-400 text-xs">Entrée la plus rapide</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <div className="text-right">
                  <p className="text-white font-bold text-sm">{Math.round(recommendedGate.waitTime / 60)} min</p>
                  <p className="text-gray-500 text-[10px]">attente</p>
               </div>
               <button 
                 onClick={() => handleNavigateTo(recommendedGate.id)}
                 className="p-2 bg-white/5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 active:scale-90 transition-all"
               >
                  <NavIcon size={18} />
               </button>
            </div>
          </div>
        )}

        {/* Recommended Toilet */}
        {recommendedToilet && (
          <div className="bg-surface border border-white/5 rounded-2xl p-4 flex items-center justify-between hover:bg-white/5 active:bg-white/10 transition-colors shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                <span className="font-bold text-sm">WC</span>
              </div>
              <div>
                <p className="text-white font-medium text-sm">{recommendedToilet.name}</p>
                <p className="text-gray-400 text-xs">File la plus courte</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <div className="text-right">
                  <p className="text-green-400 font-bold text-sm">&lt; 1 min</p>
                  <p className="text-gray-500 text-[10px]">attente</p>
               </div>
               <button 
                 onClick={() => handleNavigateTo(recommendedToilet.id)}
                 className="p-2 bg-white/5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 active:scale-90 transition-all"
               >
                  <NavIcon size={18} />
               </button>
            </div>
          </div>
        )}
        
        {/* Promo Card */}
        <div className="bg-gradient-to-r from-accent/20 to-orange-500/20 border border-accent/20 rounded-2xl p-4 flex items-center justify-between active:scale-[0.98] transition-transform shadow-lg">
           <div>
               <p className="text-accent font-bold text-sm">⚡ Pré-commande Mi-Temps</p>
               <p className="text-gray-300 text-xs mt-1">Évite complètement la file d'attente</p>
           </div>
           <button 
             onClick={() => {
               setActiveTab('services');
               if ('vibrate' in navigator) navigator.vibrate(20);
             }}
             className="bg-accent text-primary font-bold text-xs px-4 py-2 rounded-full hover:bg-yellow-400 active:scale-95 transition-all shadow-md"
           >
               Commander
           </button>
        </div>

      </div>
    </div>
  );
};