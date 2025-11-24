import { Stadium, MatchStats, MenuItem } from './types';

// ========================================
// 🇫🇷 STADE DE FRANCE (Saint-Denis, Paris)
// ========================================
export const STADE_DE_FRANCE: Stadium = {
  id: 'stade-de-france',
  name: 'Stade de France',
  region: 'FR',
  coords: { lat: 48.9244, lng: 2.3601 },
  capacity: 80698,
  currentAttendance: 75234,
  sports: ['football', 'rugby'],
  weather: {
    temp: 18,
    condition: 'Partly Cloudy',
    uv: 4,
  },
  sunPath: [
    { time: '14:00', angle: 45, intensity: 0.7, recommendation: 'casquette' },
    { time: '14:15', angle: 50, intensity: 0.75, recommendation: 'casquette' },
    { time: '14:30', angle: 55, intensity: 0.8, recommendation: 'casquette' },
    { time: '14:45', angle: 60, intensity: 0.85, recommendation: 'casquette' },
    { time: '15:00', angle: 65, intensity: 0.9, recommendation: 'casquette' },
    { time: '15:15', angle: 70, intensity: 0.95, recommendation: 'casquette' },
    { time: '15:30', angle: 75, intensity: 1.0, recommendation: 'casquette' },
    { time: '15:45', angle: 80, intensity: 0.95, recommendation: 'casquette' },
    { time: '16:00', angle: 75, intensity: 0.85, recommendation: 'pull' },
    { time: '16:15', angle: 70, intensity: 0.75, recommendation: 'pull' }
  ],
  mapImage: 'https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/static/2.3601,48.9244,16,0/1200x1200@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw',
  pois: [
    // ENTRÉES
    { id: 'porte-a', stadiumId: 'sdf', name: 'Porte A - Accès Rapide', type: 'gate', coords: { lat: 48.9254, lng: 2.3595 }, waitTime: 120, recommended: true, crowdLevel: 'low' },
    { id: 'porte-h', stadiumId: 'sdf', name: 'Porte H - Tribune Est', type: 'gate', coords: { lat: 48.9244, lng: 2.3615 }, waitTime: 300, recommended: false, crowdLevel: 'high' },
    { id: 'porte-n', stadiumId: 'sdf', name: 'Porte N - Tribune Nord', type: 'gate', coords: { lat: 48.9258, lng: 2.3601 }, waitTime: 180, recommended: false, crowdLevel: 'medium' },
    { id: 'porte-vip', stadiumId: 'sdf', name: 'Entrée VIP', type: 'gate', coords: { lat: 48.9240, lng: 2.3595 }, waitTime: 30, recommended: true, crowdLevel: 'low' },
    
    // TOILETTES
    { id: 'wc-102', stadiumId: 'sdf', name: 'Toilettes Bloc 102', type: 'toilet', coords: { lat: 48.9248, lng: 2.3605 }, waitTime: 45, recommended: true, crowdLevel: 'low' },
    { id: 'wc-205', stadiumId: 'sdf', name: 'Toilettes Bloc 205', type: 'toilet', coords: { lat: 48.9240, lng: 2.3595 }, waitTime: 180, recommended: false, crowdLevel: 'high' },
    { id: 'wc-310', stadiumId: 'sdf', name: 'Toilettes Bloc 310', type: 'toilet', coords: { lat: 48.9246, lng: 2.3608 }, waitTime: 90, recommended: false, crowdLevel: 'medium' },
    
    // RESTAURATION
    { id: 'paul-boulangerie', stadiumId: 'sdf', name: 'Paul Boulangerie', type: 'food', coords: { lat: 48.9242, lng: 2.3608 }, waitTime: 240, recommended: false, crowdLevel: 'medium' },
    { id: 'starbucks', stadiumId: 'sdf', name: 'Starbucks', type: 'food', coords: { lat: 48.9250, lng: 2.3598 }, waitTime: 300, recommended: false, crowdLevel: 'high' },
    { id: 'buvette-est', stadiumId: 'sdf', name: 'Buvette Tribune Est', type: 'food', coords: { lat: 48.9246, lng: 2.3612 }, waitTime: 180, recommended: true, crowdLevel: 'low' },
    { id: 'burger-king', stadiumId: 'sdf', name: 'Burger King', type: 'food', coords: { lat: 48.9238, lng: 2.3602 }, waitTime: 420, recommended: false, crowdLevel: 'high' },
    
    // BOUTIQUES
    { id: 'boutique-fff', stadiumId: 'sdf', name: 'Boutique Officielle FFF', type: 'merch', coords: { lat: 48.9252, lng: 2.3600 }, waitTime: 240, recommended: true, crowdLevel: 'medium' },
    { id: 'fnac-spectacles', stadiumId: 'sdf', name: 'Fnac Spectacles', type: 'merch', coords: { lat: 48.9245, lng: 2.3597 }, waitTime: 120, recommended: false, crowdLevel: 'low' },
    
    // PARKINGS
    { id: 'parking-p1', stadiumId: 'sdf', name: 'Parking P1 Nord', type: 'parking', coords: { lat: 48.9268, lng: 2.3590 }, waitTime: 0, recommended: true, crowdLevel: 'low' },
    { id: 'parking-p3', stadiumId: 'sdf', name: 'Parking P3 Sud', type: 'parking', coords: { lat: 48.9228, lng: 2.3605 }, waitTime: 120, recommended: false, crowdLevel: 'medium' },
    
    // SERVICES
    { id: 'infirmerie', stadiumId: 'sdf', name: 'Poste de Secours', type: 'aid', coords: { lat: 48.9244, lng: 2.3601 }, waitTime: 0, recommended: false, crowdLevel: 'low' },
  ],
};

// ========================================
// 🎾 ROLAND-GARROS (Paris, France)
// ========================================
export const ROLAND_GARROS: Stadium = {
  id: 'roland-garros',
  name: 'Roland-Garros',
  region: 'FR',
  coords: { lat: 48.8467, lng: 2.2517 },
  capacity: 15225,
  currentAttendance: 14890,
  sports: ['tennis'],
  weather: {
    temp: 24,
    condition: 'Sunny',
    uv: 7,
  },
  sunPath: [
    { time: '14:00', angle: 50, intensity: 0.85, recommendation: 'casquette' },
    { time: '14:30', angle: 60, intensity: 0.95, recommendation: 'casquette' },
    { time: '15:00', angle: 70, intensity: 1.0, recommendation: 'casquette' },
    { time: '15:30', angle: 75, intensity: 1.0, recommendation: 'casquette' },
    { time: '16:00', angle: 80, intensity: 0.9, recommendation: 'casquette' },
    { time: '16:30', angle: 75, intensity: 0.8, recommendation: 'pull' }
  ],
  mapImage: 'https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/static/2.2517,48.8467,16,0/1200x1200@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw',
  pois: [
    // COURTS
    { id: 'court-philippe-chatrier', stadiumId: 'rg', name: 'Court Philippe-Chatrier', type: 'gate', coords: { lat: 48.8470, lng: 2.2515 }, waitTime: 60, recommended: true, crowdLevel: 'medium' },
    { id: 'court-suzanne-lenglen', stadiumId: 'rg', name: 'Court Suzanne-Lenglen', type: 'gate', coords: { lat: 48.8465, lng: 2.2520 }, waitTime: 45, recommended: true, crowdLevel: 'low' },
    
    // RESTAURATION
    { id: 'restaurant-les-jardins', stadiumId: 'rg', name: 'Restaurant Les Jardins', type: 'food', coords: { lat: 48.8468, lng: 2.2519 }, waitTime: 180, recommended: true, crowdLevel: 'low' },
    { id: 'cafe-de-la-rotonde', stadiumId: 'rg', name: 'Café de la Rotonde', type: 'food', coords: { lat: 48.8466, lng: 2.2516 }, waitTime: 240, recommended: false, crowdLevel: 'high' },
    
    // BOUTIQUES
    { id: 'boutique-lacoste', stadiumId: 'rg', name: 'Boutique Lacoste', type: 'merch', coords: { lat: 48.8469, lng: 2.2518 }, waitTime: 120, recommended: true, crowdLevel: 'medium' },
    
    // TOILETTES
    { id: 'wc-central', stadiumId: 'rg', name: 'Sanitaires Centraux', type: 'toilet', coords: { lat: 48.8467, lng: 2.2517 }, waitTime: 90, recommended: true, crowdLevel: 'medium' },
    
    // PARKING
    { id: 'parking-principal', stadiumId: 'rg', name: 'Parking Principal', type: 'parking', coords: { lat: 48.8475, lng: 2.2510 }, waitTime: 30, recommended: true, crowdLevel: 'low' },
  ],
};

// ========================================
// 🇯🇵 TOKYO NATIONAL STADIUM (Japon)
// ========================================
export const TOKYO_STADIUM: Stadium = {
  id: 'tokyo-national',
  name: '国立競技場',
  region: 'JP',
  coords: { lat: 35.6784, lng: 139.7145 },
  capacity: 68089,
  currentAttendance: 64210,
  sports: ['football', 'athletics'],
  weather: {
    temp: 28,
    condition: 'Sunny',
    uv: 8,
  },
  sunPath: [
    { time: '14:00', angle: 55, intensity: 0.95, recommendation: 'casquette' },
    { time: '14:30', angle: 65, intensity: 1.0, recommendation: 'casquette' },
    { time: '15:00', angle: 75, intensity: 1.0, recommendation: 'casquette' },
    { time: '15:30', angle: 80, intensity: 0.95, recommendation: 'casquette' },
    { time: '16:00', angle: 85, intensity: 0.85, recommendation: 'casquette' }
  ],
  mapImage: 'https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/static/139.7145,35.6784,16,0/1200x1200@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw',
  pois: [
    // ENTRÉES
    { id: 'gate-a-jp', stadiumId: 'tnl', name: 'Gate A (メインエントランス)', type: 'gate', coords: { lat: 35.6790, lng: 139.7140 }, waitTime: 90, recommended: true, crowdLevel: 'low' },
    { id: 'gate-b-jp', stadiumId: 'tnl', name: 'Gate B (北エントランス)', type: 'gate', coords: { lat: 35.6788, lng: 139.7148 }, waitTime: 180, recommended: false, crowdLevel: 'medium' },
    
    // TOILETTES
    { id: 'wc-1-jp', stadiumId: 'tnl', name: 'トイレ A1', type: 'toilet', coords: { lat: 35.6786, lng: 139.7148 }, waitTime: 30, recommended: true, crowdLevel: 'low' },
    { id: 'wc-2-jp', stadiumId: 'tnl', name: 'トイレ B2', type: 'toilet', coords: { lat: 35.6782, lng: 139.7142 }, waitTime: 120, recommended: false, crowdLevel: 'medium' },
    
    // RESTAURATION
    { id: 'ramen-ichiran', stadiumId: 'tnl', name: '一蘭ラーメン', type: 'food', coords: { lat: 35.6782, lng: 139.7150 }, waitTime: 300, recommended: false, crowdLevel: 'high' },
    { id: 'sushi-stand', stadiumId: 'tnl', name: '寿司バー', type: 'food', coords: { lat: 35.6785, lng: 139.7143 }, waitTime: 240, recommended: true, crowdLevel: 'medium' },
    { id: 'yoshinoya', stadiumId: 'tnl', name: '吉野家', type: 'food', coords: { lat: 35.6780, lng: 139.7147 }, waitTime: 180, recommended: true, crowdLevel: 'low' },
    
    // BOUTIQUES
    { id: 'adidas-store', stadiumId: 'tnl', name: 'Adidas Store', type: 'merch', coords: { lat: 35.6787, lng: 139.7145 }, waitTime: 150, recommended: true, crowdLevel: 'medium' },
    
    // PARKING
    { id: 'parking-east', stadiumId: 'tnl', name: '東駐車場', type: 'parking', coords: { lat: 35.6795, lng: 139.7155 }, waitTime: 60, recommended: true, crowdLevel: 'low' },
  ],
};

// ========================================
// 🇺🇸 AT&T STADIUM (Dallas, USA)
// ========================================
export const ATT_STADIUM: Stadium = {
  id: 'att-dallas',
  name: 'AT&T Stadium',
  region: 'US',
  coords: { lat: 32.7473, lng: -97.0945 },
  capacity: 80000,
  currentAttendance: 78450,
  sports: ['football', 'baseball'],
  weather: {
    temp: 32,
    condition: 'Hot',
    uv: 9,
  },
  sunPath: [
    { time: '14:00', angle: 60, intensity: 1.0, recommendation: 'casquette' },
    { time: '14:30', angle: 70, intensity: 1.0, recommendation: 'casquette' },
    { time: '15:00', angle: 80, intensity: 0.95, recommendation: 'casquette' },
    { time: '15:30', angle: 85, intensity: 0.9, recommendation: 'casquette' },
    { time: '16:00', angle: 88, intensity: 0.85, recommendation: 'casquette' }
  ],
  mapImage: 'https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/static/-97.0945,32.7473,16,0/1200x1200@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw',
  pois: [
    // ENTRÉES
    { id: 'gate-vip-us', stadiumId: 'att', name: 'VIP Entrance', type: 'gate', coords: { lat: 32.7478, lng: -97.0940 }, waitTime: 45, recommended: true, crowdLevel: 'low' },
    { id: 'gate-a-us', stadiumId: 'att', name: 'Gate A - East', type: 'gate', coords: { lat: 32.7475, lng: -97.0935 }, waitTime: 180, recommended: false, crowdLevel: 'high' },
    
    // TOILETTES
    { id: 'wc-main', stadiumId: 'att', name: 'Main Restroom', type: 'toilet', coords: { lat: 32.7475, lng: -97.0948 }, waitTime: 120, recommended: false, crowdLevel: 'medium' },
    { id: 'wc-vip', stadiumId: 'att', name: 'VIP Restroom', type: 'toilet', coords: { lat: 32.7477, lng: -97.0942 }, waitTime: 30, recommended: true, crowdLevel: 'low' },
    
    // RESTAURATION
    { id: 'texas-bbq', stadiumId: 'att', name: 'Texas BBQ Pit', type: 'food', coords: { lat: 32.7470, lng: -97.0950 }, waitTime: 360, recommended: false, crowdLevel: 'high' },
    { id: 'papa-johns', stadiumId: 'att', name: "Papa John's Pizza", type: 'food', coords: { lat: 32.7472, lng: -97.0943 }, waitTime: 240, recommended: true, crowdLevel: 'medium' },
    { id: 'subway', stadiumId: 'att', name: 'Subway', type: 'food', coords: { lat: 32.7476, lng: -97.0947 }, waitTime: 180, recommended: true, crowdLevel: 'low' },
    
    // BOUTIQUES
    { id: 'cowboys-pro-shop', stadiumId: 'att', name: 'Cowboys Pro Shop', type: 'merch', coords: { lat: 32.7476, lng: -97.0943 }, waitTime: 240, recommended: true, crowdLevel: 'medium' },
    { id: 'nike-store', stadiumId: 'att', name: 'Nike Store', type: 'merch', coords: { lat: 32.7474, lng: -97.0946 }, waitTime: 150, recommended: false, crowdLevel: 'medium' },
    
    // PARKING
    { id: 'parking-west', stadiumId: 'att', name: 'West Parking Lot', type: 'parking', coords: { lat: 32.7465, lng: -97.0955 }, waitTime: 180, recommended: false, crowdLevel: 'high' },
    { id: 'parking-vip-us', stadiumId: 'att', name: 'VIP Parking', type: 'parking', coords: { lat: 32.7480, lng: -97.0938 }, waitTime: 30, recommended: true, crowdLevel: 'low' },
  ],
};

// ========================================
// 🍔 MENUS RÉALISTES PAR STADE
// ========================================

// STADE DE FRANCE
export const MENU_STADE_DE_FRANCE: MenuItem[] = [
  { 
    id: 'fr-1', 
    name: 'Le Burger Gourmet', 
    price: 12.50, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=400&fit=crop&q=80',
    description: 'Viande française, cheddar, bacon, sauce maison',
    tags: ['pickup'],
    stadiumId: 'stade-de-france'
  },
  { 
    id: 'fr-2', 
    name: 'Hot-Dog Stadium', 
    price: 7.50, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1612392062798-2dbaa65b5e47?w=400&h=400&fit=crop&q=80',
    description: 'Saucisse de Strasbourg, oignons grillés, moutarde',
    tags: ['pickup'],
    stadiumId: 'stade-de-france'
  },
  { 
    id: 'fr-3', 
    name: 'Frites Maison XXL', 
    price: 5.50, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=400&fit=crop&q=80',
    description: 'Pommes de terre fraîches, sel de Guérande',
    tags: ['pickup'],
    stadiumId: 'stade-de-france'
  },
  { 
    id: 'fr-4', 
    name: 'Bière Kronenbourg 50cl', 
    price: 8.00, 
    category: 'drink', 
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&h=400&fit=crop&q=80',
    description: 'Bière pression française',
    tags: ['pickup'],
    stadiumId: 'stade-de-france'
  },
  { 
    id: 'fr-5', 
    name: 'Coca-Cola 50cl', 
    price: 4.50, 
    category: 'drink', 
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=400&fit=crop&q=80',
    description: 'Boisson fraîche',
    tags: ['pickup'],
    stadiumId: 'stade-de-france'
  },
  { 
    id: 'fr-6', 
    name: 'Maillot FFF Domicile 2025', 
    price: 89.99, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=400&fit=crop&q=80',
    description: 'Maillot officiel Équipe de France, toutes tailles',
    tags: ['delivery'],
    stadiumId: 'stade-de-france'
  },
  { 
    id: 'fr-7', 
    name: 'Écharpe Officielle FFF', 
    price: 24.99, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80',
    description: 'Écharpe bleue avec coq français, 100% acrylique',
    tags: ['pickup'],
    stadiumId: 'stade-de-france'
  },
  { 
    id: 'fr-8', 
    name: 'Champagne Moët & Chandon', 
    price: 65.00, 
    category: 'drink', 
    image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400&h=400&fit=crop&q=80',
    description: 'Bouteille 75cl, service VIP',
    tags: ['vip', 'delivery'],
    stadiumId: 'stade-de-france'
  },
  { 
    id: 'fr-9', 
    name: 'Accès Salon VIP', 
    price: 180.00, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop&q=80',
    description: 'Accès lounge premium avec buffet et bar',
    tags: ['vip'],
    stadiumId: 'stade-de-france'
  },
  { 
    id: 'fr-10', 
    name: 'Crêpe Nutella', 
    price: 6.00, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=400&fit=crop&q=80',
    description: 'Crêpe artisanale au Nutella',
    tags: ['pickup'],
    stadiumId: 'stade-de-france'
  },
];

// ROLAND-GARROS
export const MENU_ROLAND_GARROS: MenuItem[] = [
  { 
    id: 'rg-1', 
    name: 'Plateau Fromages Français', 
    price: 18.50, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400&h=400&fit=crop&q=80',
    description: 'Camembert, Comté, Roquefort, pain bio',
    tags: ['vip', 'delivery'],
    stadiumId: 'roland-garros'
  },
  { 
    id: 'rg-2', 
    name: 'Salade César Premium', 
    price: 14.00, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=400&fit=crop&q=80',
    description: 'Poulet grillé, parmesan, croutons maison',
    tags: ['pickup'],
    stadiumId: 'roland-garros'
  },
  { 
    id: 'rg-3', 
    name: 'Perrier 50cl', 
    price: 5.00, 
    category: 'drink', 
    image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?w=400&h=400&fit=crop&q=80',
    description: 'Eau pétillante naturelle',
    tags: ['pickup'],
    stadiumId: 'roland-garros'
  },
  { 
    id: 'rg-4', 
    name: 'Polo Lacoste Roland-Garros 2025', 
    price: 95.00, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop&q=80',
    description: 'Polo officiel du tournoi, édition limitée',
    tags: ['delivery'],
    stadiumId: 'roland-garros'
  },
  { 
    id: 'rg-5', 
    name: 'Casquette Roland-Garros', 
    price: 32.00, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop&q=80',
    description: 'Casquette officielle, protection UV',
    tags: ['pickup'],
    stadiumId: 'roland-garros'
  },
  { 
    id: 'rg-6', 
    name: 'Macaron Ladurée', 
    price: 8.50, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=400&fit=crop&q=80',
    description: 'Assortiment 6 macarons',
    tags: ['vip', 'pickup'],
    stadiumId: 'roland-garros'
  },
];

// TOKYO
export const MENU_TOKYO: MenuItem[] = [
  { 
    id: 'jp-1', 
    name: '一蘭ラーメン (Ramen Ichiran)', 
    price: 1800, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=400&fit=crop&q=80',
    description: '豚骨ラーメン、秘伝のタレ',
    tags: ['pickup'],
    stadiumId: 'tokyo-national'
  },
  { 
    id: 'jp-2', 
    name: '寿司盛り合わせ (Sushi Assortiment)', 
    price: 2500, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=400&fit=crop&q=80',
    description: 'まぐろ、サーモン、うなぎ',
    tags: ['pickup'],
    stadiumId: 'tokyo-national'
  },
  { 
    id: 'jp-3', 
    name: '抹茶アイス (Matcha Ice Cream)', 
    price: 800, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop&q=80',
    description: '京都産抹茶使用',
    tags: ['pickup'],
    stadiumId: 'tokyo-national'
  },
  { 
    id: 'jp-4', 
    name: 'アサヒビール (Asahi Beer)', 
    price: 900, 
    category: 'drink', 
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&h=400&fit=crop&q=80',
    description: '生ビール 500ml',
    tags: ['pickup'],
    stadiumId: 'tokyo-national'
  },
  { 
    id: 'jp-5', 
    name: '日本代表ユニフォーム 2025', 
    price: 14000, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=400&fit=crop&q=80',
    description: '公式ユニフォーム、全サイズ',
    tags: ['delivery'],
    stadiumId: 'tokyo-national'
  },
  { 
    id: 'jp-6', 
    name: 'VIPラウンジパス', 
    price: 25000, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=400&fit=crop&q=80',
    description: 'プレミアムラウンジアクセス',
    tags: ['vip'],
    stadiumId: 'tokyo-national'
  },
  { 
    id: 'jp-7', 
    name: 'たこ焼き (Takoyaki)', 
    price: 700, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1576777542043-7e1d79242b32?w=400&h=400&fit=crop&q=80',
    description: '大阪名物、6個入り',
    tags: ['pickup'],
    stadiumId: 'tokyo-national'
  },
];

// AT&T STADIUM
export const MENU_ATT: MenuItem[] = [
  { 
    id: 'us-1', 
    name: 'Texas BBQ Platter', 
    price: 24.00, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop&q=80',
    description: 'Pulled pork, ribs, coleslaw, cornbread',
    tags: ['pickup'],
    stadiumId: 'att-dallas'
  },
  { 
    id: 'us-2', 
    name: 'Loaded Nachos Supreme', 
    price: 12.50, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&h=400&fit=crop&q=80',
    description: 'Cheese, jalapeños, guacamole, sour cream',
    tags: ['pickup'],
    stadiumId: 'att-dallas'
  },
  { 
    id: 'us-3', 
    name: 'Budweiser 24oz', 
    price: 14.00, 
    category: 'drink', 
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&h=400&fit=crop&q=80',
    description: 'Ice cold American lager',
    tags: ['pickup'],
    stadiumId: 'att-dallas'
  },
  { 
    id: 'us-4', 
    name: 'Cowboys Jersey 2025', 
    price: 150.00, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?w=400&h=400&fit=crop&q=80',
    description: 'Official NFL jersey, all sizes available',
    tags: ['delivery'],
    stadiumId: 'att-dallas'
  },
  { 
    id: 'us-5', 
    name: 'VIP Suite Pass', 
    price: 350.00, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1577909111116-2ff8e6dcb5c3?w=400&h=400&fit=crop&q=80',
    description: 'Premium suite access with catering',
    tags: ['vip'],
    stadiumId: 'att-dallas'
  },
  { 
    id: 'us-6', 
    name: 'Jumbo Hot Dog', 
    price: 8.50, 
    category: 'food', 
    image: 'https://images.unsplash.com/photo-1612392062798-2dbaa65b5e47?w=400&h=400&fit=crop&q=80',
    description: 'All-beef frank, stadium mustard',
    tags: ['pickup'],
    stadiumId: 'att-dallas'
  },
  { 
    id: 'us-7', 
    name: 'Pepsi 32oz', 
    price: 6.00, 
    category: 'drink', 
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&q=80',
    description: 'Large fountain drink',
    tags: ['pickup'],
    stadiumId: 'att-dallas'
  },
  { 
    id: 'us-8', 
    name: 'Cowboys Cap', 
    price: 35.00, 
    category: 'merch', 
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop&q=80',
    description: 'Official team cap, adjustable',
    tags: ['pickup'],
    stadiumId: 'att-dallas'
  },
];

// MOCK STATS avec momentum réaliste
export const MOCK_STATS: MatchStats = {
  homeTeam: 'France',
  awayTeam: 'Japon',
  homeScore: 2,
  awayScore: 1,
  time: "67'",
  possession: [58, 42],
  momentum: [
    { minute: 0, value: 0 },
    { minute: 5, value: 2 },
    { minute: 12, value: 5 },
    { minute: 20, value: 3 },
    { minute: 30, value: -4 },
    { minute: 38, value: -2 },
    { minute: 45, value: 8 }, // But France 45'
    { minute: 50, value: 6 },
    { minute: 55, value: 4 },
    { minute: 60, value: 1 },
    { minute: 67, value: 3 }, // Temps actuel
  ],
};

// EXPORTS
export const ALL_STADIUMS = [STADE_DE_FRANCE, ROLAND_GARROS, TOKYO_STADIUM, ATT_STADIUM];
export const MOCK_STADIUM = STADE_DE_FRANCE;
export const MENU_ITEMS = MENU_STADE_DE_FRANCE;

// Helper functions
export const getMenuForStadium = (stadiumId: string): MenuItem[] => {
  switch (stadiumId) {
    case 'stade-de-france':
      return MENU_STADE_DE_FRANCE;
    case 'roland-garros':
      return MENU_ROLAND_GARROS;
    case 'tokyo-national':
      return MENU_TOKYO;
    case 'att-dallas':
      return MENU_ATT;
    default:
      return MENU_STADE_DE_FRANCE;
  }
};

export const getStadiumById = (id: string): Stadium => {
  switch (id) {
    case 'roland-garros':
      return ROLAND_GARROS;
    case 'tokyo-national':
      return TOKYO_STADIUM;
    case 'att-dallas':
      return ATT_STADIUM;
    default:
      return STADE_DE_FRANCE;
  }
};