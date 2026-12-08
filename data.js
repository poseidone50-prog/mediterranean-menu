// Database iniziale vuoto: l'utente costruisce il proprio database personalizzato di pietanze
const INITIAL_DISHES = [];

const MEDITERRANEAN_TARGETS = [
  { id: 'pesce', label: 'Pesce', icon: '🐟', min: 3, max: 4, ideal: 3, color: '#0284c7', desc: '3-4 volte/sett (preferibilmente azzurro)' },
  { id: 'legumi', label: 'Legumi', icon: '🫘', min: 3, max: 4, ideal: 3, color: '#d97706', desc: '3-4 volte/sett (ottime proteine vegetali)' },
  { id: 'carne_bianca', label: 'Carne Bianca', icon: '🍗', min: 2, max: 2, ideal: 2, color: '#16a34a', desc: '2 volte/sett (pollo, tacchino, coniglio)' },
  { id: 'uova', label: 'Uova', icon: '🥚', min: 2, max: 2, ideal: 2, color: '#eab308', desc: '2 volte/sett' },
  { id: 'latticini', label: 'Formaggi/Latticini', icon: '🧀', min: 1, max: 2, ideal: 2, color: '#8b5cf6', desc: '1-2 volte/sett (privilegiare freschi/magri)' },
  { id: 'carne_rossa', label: 'Carne Rossa', icon: '🥩', min: 0, max: 1, ideal: 1, color: '#dc2626', desc: 'Max 1 volta/sett' }
];

const CATEGORIES = [
  { id: 'antipasto', label: 'Antipasti', singular: 'Antipasto', icon: '🫒', color: '#8b5cf6', bg: '#f5f3ff', defaultGroup: 'verdura' },
  { id: 'primo', label: 'Primi', singular: 'Primo', icon: '🍝', color: '#ea580c', bg: '#fff7ed', defaultGroup: 'cereali' },
  { id: 'secondo', label: 'Secondi', singular: 'Secondo', icon: '🍖', color: '#0284c7', bg: '#f0f9ff', defaultGroup: 'carne_bianca' },
  { id: 'contorno', label: 'Contorni', singular: 'Contorno', icon: '🥗', color: '#16a34a', bg: '#f0fdf4', defaultGroup: 'verdura' },
  { id: 'frutta', label: 'Frutta', singular: 'Frutta', icon: '🍎', color: '#e11d48', bg: '#fff1f2', defaultGroup: 'frutta' },
  { id: 'dolce', label: 'Dolci', singular: 'Dolce', icon: '🍰', color: '#b45309', bg: '#fef3c7', defaultGroup: 'dolci' }
];

const GROUPS = [
  { id: 'cereali', label: 'Cereali / Pasta / Riso / Patate', icon: '🌾' },
  { id: 'pesce', label: 'Pesce / Crostacei', icon: '🐟' },
  { id: 'legumi', label: 'Legumi (Ceci, Lenticchie, Fagioli...)', icon: '🫘' },
  { id: 'carne_bianca', label: 'Carne Bianca (Pollo, Tacchino)', icon: '🍗' },
  { id: 'uova', label: 'Uova', icon: '🥚' },
  { id: 'latticini', label: 'Latticini e Formaggi', icon: '🧀' },
  { id: 'carne_rossa', label: 'Carne Rossa / Salumi', icon: '🥩' },
  { id: 'verdura', label: 'Verdura e Ortaggi', icon: '🥦' },
  { id: 'frutta', label: 'Frutta Fresca e Secca', icon: '🍎' },
  { id: 'dolci', label: 'Dolci / Dessert', icon: '🍰' },
  { id: 'altro', label: 'Altro / Misto', icon: '🍽️' }
];

const DAYS_OF_WEEK = [
  { id: 'lun', name: 'Lunedì', short: 'LUN' },
  { id: 'mar', name: 'Martedì', short: 'MAR' },
  { id: 'mer', name: 'Mercoledì', short: 'MER' },
  { id: 'gio', name: 'Giovedì', short: 'GIO' },
  { id: 'ven', name: 'Venerdì', short: 'VEN' },
  { id: 'sab', name: 'Sabato', short: 'SAB' },
  { id: 'dom', name: 'Domenica', short: 'DOM' }
];
