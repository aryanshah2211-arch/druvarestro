export interface PillarItem {
  title: string;
  body: string;
}

export interface HoursRow {
  dayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  day: string;
  lunch: string;
  dinner: string;
  isClosed?: boolean;
}

export interface TimeSlot {
  id: string;
  label: string;
  service: 'lunch' | 'dinner';
  available: boolean;
}

export const ABOUT_PILLARS: PillarItem[] = [
  {
    title: 'Stone-ground',
    body: 'Byadagi chillies, dagadphool, and dry coconut roasted in small batches and ground daily on black basalt.',
  },
  {
    title: 'Local farms',
    body: 'Heirloom Indrayani rice, baby brinjals, and tender coriander brought each morning from Mulshi and Junnar.',
  },
  {
    title: 'Slow service',
    body: 'Jowar bhakris patted only when ordered and gravies simmered for hours, served to an unhurried table.',
  },
];

export const OPENING_HOURS: HoursRow[] = [
  { dayIndex: 1, day: 'Monday', lunch: 'Closed', dinner: 'Kitchen rests', isClosed: true },
  { dayIndex: 2, day: 'Tuesday', lunch: '12:00 – 15:30', dinner: '19:00 – 23:00' },
  { dayIndex: 3, day: 'Wednesday', lunch: '12:00 – 15:30', dinner: '19:00 – 23:00' },
  { dayIndex: 4, day: 'Thursday', lunch: '12:00 – 15:30', dinner: '19:00 – 23:00' },
  { dayIndex: 5, day: 'Friday', lunch: '12:00 – 15:30', dinner: '19:00 – 23:00' },
  { dayIndex: 6, day: 'Saturday', lunch: '12:00 – 15:30', dinner: '19:00 – 23:30' },
  { dayIndex: 0, day: 'Sunday', lunch: '12:00 – 15:30', dinner: '19:00 – 23:00' },
];

export const RESERVATION_SLOTS: TimeSlot[] = [
  { id: '12:00', label: '12:00', service: 'lunch', available: true },
  { id: '12:45', label: '12:45', service: 'lunch', available: true },
  { id: '13:30', label: '13:30', service: 'lunch', available: false },
  { id: '14:15', label: '14:15', service: 'lunch', available: true },
  { id: '19:00', label: '19:00', service: 'dinner', available: true },
  { id: '19:45', label: '19:45', service: 'dinner', available: false },
  { id: '20:30', label: '20:30', service: 'dinner', available: true },
  { id: '21:15', label: '21:15', service: 'dinner', available: true },
  { id: '22:00', label: '22:00', service: 'dinner', available: true },
];

export const RESTAURANT_INFO = {
  name: 'Druva Resto',
  shortName: 'Druva',
  addressLine1: 'Lane 6, North Main Road',
  addressLine2: 'Koregaon Park, Pune 411001',
  addressFull: 'Lane 6, North Main Road, Koregaon Park, Pune 411001',
  phoneDisplay: '+91 20 2615 4892',
  phoneHref: 'tel:+912026154892',
  email: 'namaskar@druvaresto.in',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Lane+6+North+Main+Road+Koregaon+Park+Pune+411001',
  hoursSummary: 'Tue – Sun · 12:00–15:30, 19:00–23:00',
};
