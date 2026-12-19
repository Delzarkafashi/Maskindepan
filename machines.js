export const machines = [
  {
    id: 'm1',
    name: 'Volvo EC220 E',
    type: 'Grävmaskin',
    status: 'available',
    image: 'bilder/excavator.svg',
  },
  {
    id: 'm2',
    name: 'Volvo L120H',
    type: 'Hjullastare',
    status: 'rented',
    image: 'bilder/loader.svg',
  },
  {
    id: 'm3',
    name: 'Volvo A30G',
    type: 'Dumper',
    status: 'service',
    image: 'bilder/dumper.svg',
  },
];

export const statusLabels = {
  available: 'Tillgänglig',
  rented: 'Uthyrd',
  service: 'På service',
};
