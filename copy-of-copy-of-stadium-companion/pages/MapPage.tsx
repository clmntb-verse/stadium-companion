import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';
import { Search, Mic, Navigation, Users, X, MapPin, Clock, TrendingUp, Plus, Minus } from 'lucide-react';
import { t } from '../translations';
import { POI, Route } from '../types';

export const MapPage: React.FC = () => {
  const { currentStadium, settings, navigationTargetId, setNavigationTarget } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'food' | 'toilet' | 'gate'>('all');
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [selectedPOI, setSelectedPOI] = useState<POI | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [route, setRoute] = useState<Route | null>(null);
  const [zoom, setZoom] = useState(1);
  const [liveAttendance, setLiveAttendance] = useState(currentStadium.currentAttendance);
  
  // Position utilisateur (simulée pour l'itinéraire)
  const userPosition: POI = {
    id: 'user',
    stadiumId: currentStadium.id,
    name: 'Ma position',
    type: 'gate',
    coords: { lat: currentStadium.coords.lat + 0.0003, lng: currentStadium.coords.lng - 0.0002 },
    waitTime: 0,
    crowdLevel: 'low'
  };

  // Simule l'entrée/sortie de spectateurs en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveAttendance(prev => {
        const change = Math.floor(Math.random() * 20) - 10;
        return Math.max(
          Math.floor(currentStadium.capacity * 0.6),
          Math.min(currentStadium.capacity, prev + change)
        );
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [currentStadium.capacity]);

  // Handle incoming navigation requests (from Home or Chatbot)
  useEffect(() => {
    if (navigationTargetId) {
      const target = currentStadium.pois.find(p => p.id === navigationTargetId);
      if (target) {
        calculateRoute(target);
      }
      setNavigationTarget(null); // Clear ID so we can navigate again later
    }
  }, [navigationTargetId, currentStadium.pois]);

  // Recherche vocale
  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = settings.language === 'fr' ? 'fr-FR' : settings.language === 'jp' ? 'ja-JP' : 'en-US';
      
      recognition.onstart = () => {
        setIsListening(true);
        if ('vibrate' in navigator) navigator.vibrate(20);
      };
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setIsListening(false);
        handleSmartSearch(transcript);
      };
      
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      
      recognition.start();
    }
  };

  // Autocomplete intelligent
  const getAutocompleteSuggestion = (query: string): string => {
    const q = query.toLowerCase();
    const shortcuts: { [key: string]: string } = {
      'dr': 'drinks',
      'drink': 'drinks',
      'buvette': 'drinks',
      'wc': 'toilet',
      'toilette': 'toilet',
      'restroom': 'toilet',
      'pk': 'parking',
      'park': 'parking',
      'food': 'food',
      'manger': 'food',
      'gate': 'gate',
      'porte': 'gate',
      'entree': 'gate',
      'shop': 'merch',
      'boutique': 'merch',
      'store': 'merch'
    };
    
    for (const [key, value] of Object.entries(shortcuts)) {
      if (q.includes(key)) return value;
    }
    return q;
  };

  // Traiter la recherche et naviguer automatiquement si correspondance
  const handleSmartSearch = (query: string) => {
    const suggestion = getAutocompleteSuggestion(query);
    const target = currentStadium.pois.find(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.type.includes(suggestion)
    );
    
    if (target) {
        calculateRoute(target);
    }
  };

  // Filtrer les POIs
  const filteredPOIs = currentStadium.pois.filter(poi => {
    const matchesFilter = filter === 'all' || poi.type === filter;
    const searchSuggestion = getAutocompleteSuggestion(searchQuery);
    const matchesSearch = searchQuery === '' || 
      poi.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      poi.type.includes(searchSuggestion);
    return matchesFilter && matchesSearch;
  });

  // Calculer itinéraire (Blue Route)
  const calculateRoute = (destination: POI) => {
    const distance = Math.sqrt(
      Math.pow((destination.coords.lat - userPosition.coords.lat) * 111000, 2) +
      Math.pow((destination.coords.lng - userPosition.coords.lng) * 111000 * Math.cos(userPosition.coords.lat * Math.PI / 180), 2)
    );
    
    const walkingSpeed = 1.4; // m/s
    const duration = Math.ceil(distance / walkingSpeed / 60); // minutes
    
    const now = new Date();
    const arrivalTime = new Date(now.getTime() + duration * 60000);
    const arrivalTimeStr = `${arrivalTime.getHours()}:${arrivalTime.getMinutes().toString().padStart(2, '0')}`;
    
    const crowdDelay = destination.crowdLevel === 'high' ? 5 : destination.crowdLevel === 'medium' ? 2 : 0;
    
    setRoute({
      from: userPosition.coords,
      to: destination.coords,
      duration: duration + crowdDelay,
      distance: Math.round(distance),
      crowdDensity: destination.crowdLevel === 'high' ? 0.8 : destination.crowdLevel === 'medium' ? 0.5 : 0.2,
      arrivalTime: arrivalTimeStr,
      path: [userPosition.coords, destination.coords]
    });
    
    setSelectedPOI(destination);
    if ('vibrate' in navigator) navigator.vibrate([20, 10, 20]);
  };

  // Recommander itinéraire alternatif
  const recommendAlternatePOI = (type: POI['type']) => {
    const alternatives = currentStadium.pois
      .filter(poi => poi.type === type && poi.crowdLevel === 'low')
      .sort((a, b) => a.waitTime - b.waitTime);
    
    return alternatives[0] || null;
  };

  // Zones de foule
  const crowdZones = [
    { coords: { lat: currentStadium.coords.lat + 0.0004, lng: currentStadium.coords.lng + 0.0002 }, density: 0.8, flow: 'in' },
    { coords: { lat: currentStadium.coords.lat - 0.0003, lng: currentStadium.coords.lng + 0.0004 }, density: 0.5, flow: 'out' },
    { coords: { lat: currentStadium.coords.lat + 0.0002, lng: currentStadium.coords.lng - 0.0003 }, density: 0.3, flow: 'static' }
  ];

  const occupancyRate = Math.round((liveAttendance / currentStadium.capacity) * 100);

  const handleZoom = (direction: 'in' | 'out') => {
    setZoom(prev => {
        const newZoom = direction === 'in' ? prev + 0.5 : prev - 0.5;
        return Math.min(Math.max(newZoom, 1), 3);
    });
  };

  return (
    <div className="relative h-[calc(100vh-64px)] overflow-hidden">
      
      {/* Map Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out will-change-transform"
        style={{
          backgroundImage: `url(${currentStadium.mapImage})`,
          transform: `scale(${zoom})`,
          transformOrigin: 'center center',
          filter: showHeatmap ? 'brightness(0.7)' : 'brightness(1)'
        }}
      >
        {/* User Position */}
        <div 
          className="absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg z-20"
          style={{
            left: '50%',
            top: '48%',
            transform: 'translate(-50%, -50%) scale(' + (1/zoom) + ')'
          }}
        >
          <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>
        </div>

        {/* Route Line (Precise Blue Route) */}
        {route && (
          <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
            <line
              x1="50%"
              y1="48%"
              x2={`${50 + (route.to.lng - userPosition.coords.lng) * 50000}%`}
              y2={`${48 + (userPosition.coords.lat - route.to.lat) * 50000}%`}
              stroke="#3b82f6" // blue-500
              strokeWidth={4 / zoom}
              strokeDasharray={`${10/zoom},${5/zoom}`}
              strokeLinecap="round"
              className="drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
            />
            {/* Animated Dot Moving Along Line */}
            <circle r={3 / zoom} fill="#fff">
                <animateMotion 
                    dur="1.5s" 
                    repeatCount="indefinite"
                    path={`M 50% 48% L ${50 + (route.to.lng - userPosition.coords.lng) * 50000}% ${48 + (userPosition.coords.lat - route.to.lat) * 50000}%`}
                />
            </circle>
          </svg>
        )}

        {/* Heatmap overlay */}
        {showHeatmap && crowdZones.map((zone, idx) => (
          <div
            key={idx}
            className="absolute rounded-full transition-all duration-500 blur-xl"
            style={{
              left: `${50 + (zone.coords.lng - currentStadium.coords.lng) * 50000}%`,
              top: `${48 + (currentStadium.coords.lat - zone.coords.lat) * 50000}%`,
              width: `${zone.density * 100}px`,
              height: `${zone.density * 100}px`,
              backgroundColor: `rgba(255, ${255 - zone.density * 200}, 0, ${zone.density * 0.6})`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}

        {/* POI Markers */}
        {filteredPOIs.map(poi => (
          <button
            key={poi.id}
            onClick={() => calculateRoute(poi)}
            className={`absolute z-30 transition-all active:scale-90 ${
              selectedPOI?.id === poi.id ? 'scale-125 z-40' : 'scale-100'
            }`}
            style={{
              left: `${50 + (poi.coords.lng - currentStadium.coords.lng) * 50000}%`,
              top: `${48 + (currentStadium.coords.lat - poi.coords.lat) * 50000}%`,
              transform: `translate(-50%, -100%) scale(${1/zoom})`
            }}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 bg-white ${
              poi.recommended ? 'border-green-500 text-green-600' : 
              poi.crowdLevel === 'high' ? 'border-red-500 text-red-500' :
              'border-blue-500 text-blue-500'
            }`}>
              <span className="text-sm">
               {poi.type === 'food' ? '🍔' : 
                poi.type === 'toilet' ? '🚻' :
                poi.type === 'gate' ? '🚪' :
                poi.type === 'merch' ? '🛍️' :
                poi.type === 'parking' ? '🅿️' : '❤️'}
              </span>
            </div>
            {/* Label only if zoomed in or selected */}
            {(zoom > 1.5 || selectedPOI?.id === poi.id) && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap mt-1 backdrop-blur-sm">
                    {poi.name}
                </div>
            )}
          </button>
        ))}
      </div>

      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 z-40 space-y-3">
        
        {/* Search Bar */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-white/20">
          <div className="flex items-center gap-2">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if(e.target.value.length > 2) handleSmartSearch(e.target.value);
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleSmartSearch(searchQuery)}
              placeholder={t('map.search', settings.language)}
              className="flex-1 bg-transparent text-gray-800 outline-none text-sm placeholder:text-gray-400"
            />
            <button 
              onClick={startVoiceSearch}
              className={`p-2 rounded-full transition-all ${
                isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-gray-600'
              }`}
            >
              <Mic size={18} />
            </button>
          </div>
        </div>

        {/* Live Attendance Counter */}
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-3 shadow-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users size={20} className="text-white" />
            <div>
              <p className="text-white text-xs font-semibold">Affluence en direct</p>
              <p className="text-blue-100 text-[10px]">{liveAttendance.toLocaleString()} spectateurs</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white text-lg font-bold">{occupancyRate}%</p>
            <div className="w-16 h-1.5 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent rounded-full transition-all duration-1000"
                style={{ width: `${occupancyRate}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Route Info Card */}
      {route && selectedPOI && (
        <div className="absolute top-36 left-4 right-4 z-40 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/20 animate-[fadeIn_0.3s_ease-out]">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-gray-800 font-bold text-sm">{selectedPOI.name}</h3>
              <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
                {selectedPOI.crowdLevel === 'high' ? <span className="text-red-500">🔴 Forte affluence</span> :
                 selectedPOI.crowdLevel === 'medium' ? <span className="text-orange-500">🟠 Affluence moyenne</span> :
                 <span className="text-green-500">🟢 Faible affluence</span>}
              </p>
            </div>
            <button 
              onClick={() => {
                setRoute(null);
                setSelectedPOI(null);
              }}
              className="text-gray-400 hover:text-gray-600 p-1 bg-gray-100 rounded-full"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-2 bg-gray-50 rounded-xl">
              <Clock size={16} className="text-primary mx-auto mb-1" />
              <p className="text-gray-800 font-bold text-sm">{route.duration} min</p>
              <p className="text-gray-400 text-[10px]">Durée</p>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-xl">
              <Navigation size={16} className="text-primary mx-auto mb-1" />
              <p className="text-gray-800 font-bold text-sm">{route.distance}m</p>
              <p className="text-gray-400 text-[10px]">Distance</p>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-xl">
              <MapPin size={16} className="text-primary mx-auto mb-1" />
              <p className="text-gray-800 font-bold text-sm">{route.arrivalTime}</p>
              <p className="text-gray-400 text-[10px]">Arrivée</p>
            </div>
          </div>

          <button 
            onClick={() => {
              if ('vibrate' in navigator) navigator.vibrate([20, 10, 20]);
              alert("Navigation étape par étape démarrée !");
            }}
            className="w-full mt-3 bg-primary text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Navigation size={18} />
            Lancer la navigation
          </button>
        </div>
      )}

      {/* Bottom Controls */}
      <div className="absolute bottom-4 left-4 right-4 z-40">
        
        {/* Zoom Controls (Bottom Right) */}
        <div className="absolute bottom-20 right-0 flex flex-col gap-2">
            <button 
                onClick={() => handleZoom('in')}
                className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-gray-800 active:scale-90"
            >
                <Plus size={20} />
            </button>
            <button 
                onClick={() => handleZoom('out')}
                className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-gray-800 active:scale-90"
            >
                <Minus size={20} />
            </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar pb-2 pr-12">
          {['all', 'food', 'toilet', 'gate'].map(type => (
            <button
              key={type}
              onClick={() => {
                setFilter(type as any);
                if ('vibrate' in navigator) navigator.vibrate(10);
              }}
              className={`px-4 py-2 rounded-full text-xs font-medium border backdrop-blur-md transition-all active:scale-95 whitespace-nowrap shadow-sm ${
                filter === type 
                  ? 'bg-accent text-primary border-accent' 
                  : 'bg-black/40 text-white border-white/10 hover:bg-black/60'
              }`}
            >
              {type === 'all' ? 'Tout' :
               type === 'food' ? '🍔 Restauration' :
               type === 'toilet' ? '🚻 Toilettes' : '🚪 Entrées'}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => {
              setShowHeatmap(!showHeatmap);
              if ('vibrate' in navigator) navigator.vibrate(10);
            }}
            className={`flex-1 py-3 rounded-xl font-bold text-sm border backdrop-blur-md transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg ${
              showHeatmap
                ? 'bg-accent text-primary border-accent'
                : 'bg-white/90 text-gray-800 border-white/20'
            }`}
          >
            <Users size={18} />
            {showHeatmap ? 'Heatmap Active' : 'Afficher Heatmap'}
          </button>
        </div>
      </div>

    </div>
  );
};