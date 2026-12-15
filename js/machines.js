export const machines = [
  {
    id: 'm1',
    name: 'Volvo EC220 E',
    type: 'Grävmaskin',
    status: 'available',
    image: 'assets/images/excavator.svg',
  },
  {
    id: 'm2',
    name: 'Volvo L120H',
    type: 'Hjullastare',
    status: 'rented',
    image: 'assets/images/loader.svg',
  },
  {
    id: 'm3',
    name: 'Volvo A30G',
    type: 'Dumper',
    status: 'service',
    image: 'assets/images/dumper.svg',
  },
];

export const statusLabels = {
  available: 'Tillgänglig',
  rented: 'Uthyrd',
  service: 'På service',
};

export const machineImages = {
  Grävmaskin: 'assets/images/excavator.svg',
  Hjullastare: 'assets/images/loader.svg',
  Dumper: 'assets/images/dumper.svg',
};
