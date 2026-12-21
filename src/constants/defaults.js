// Constantes y valores por defecto

export const DEFAULT_START_DATE = '2026-05-22';
export const DEFAULT_EXCHANGE_RATE = 4200;
export const DEFAULT_SHOW_COP_CONVERSION = true;
export const DEFAULT_USE_REALISTIC_COSTS = true;

// Viajes disponibles. Cada uno apunta a su propio JSON en /public/data.
// Chile enero 2027: Viña del Mar, Torres del Paine y Aysén.
export const TRIPS = {
  chile: {
    id: 'chile',
    label: 'Chile',
    emoji: '🇨🇱',
    title: 'Chile 2027 — Viña del Mar, Torres del Paine y Aysén',
    route: 'Medellín → Santiago → Viña del Mar → Santiago → Puerto Natales → Torres del Paine → Puerto Natales → Punta Arenas → Balmaceda → Puerto Río Tranquilo → Balmaceda → Santiago → Medellín',
    dateLabel: '8–16 enero 2027',
    daysLabel: '9 días',
    gradient: 'from-amber-600 via-rose-600 to-teal-700',
    dataPath: `${import.meta.env.BASE_URL}data/itinerary-chile.json`,
  },
  europa: {
    id: 'europa',
    label: 'Europa',
    emoji: '🇪🇺',
    title: 'Europa 2026 — De Barcelona a Madrid',
    route: 'Barcelona y Costa Brava → París → Ámsterdam → Brujas y Bruselas → Suiza → Italia → Madrid',
    dateLabel: '22 mayo – 14 junio 2026',
    daysLabel: '24 días',
    gradient: 'from-blue-600 via-indigo-600 to-purple-700',
    dataPath: `${import.meta.env.BASE_URL}data/itinerary-data.json`,
  },
};

export const DEFAULT_TRIP = 'chile';

export const DATA_FILE_PATH = TRIPS[DEFAULT_TRIP].dataPath; // compat
export const JAVIER_PLANNER_PATH = `${import.meta.env.BASE_URL}data/javier-planner.json`;

export const VIEWS = {
  SUMMARY: 'summary',
  ALL: 'all',
  DAY: 'day',
};

export const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
  DESKTOP: 1280,
};
