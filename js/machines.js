// Vecka 4: en array av objekt ersätter upprepade fakta i HTML.
export const machines = [
  { id: 'm1', name: 'Volvo EC220 E', type: 'Grävmaskin', status: 'available', weight: '22 ton', year: 2022, price: 2400, image: 'assets/images/excavator.svg' },
  { id: 'm2', name: 'Caterpillar 320', type: 'Grävmaskin', status: 'rented', weight: '21 ton', year: 2021, price: 2200, image: 'assets/images/excavator.svg' },
  { id: 'm3', name: 'Volvo L120H', type: 'Hjullastare', status: 'available', weight: '20 ton', year: 2023, price: 1900, image: 'assets/images/loader.svg' },
  { id: 'm4', name: 'Volvo A30G', type: 'Dumper', status: 'service', weight: '23 ton', year: 2020, price: 2800, image: 'assets/images/dumper.svg' },
  { id: 'm5', name: 'JCB 540-140', type: 'Teleskoplastare', status: 'rented', weight: '11 ton', year: 2022, price: 1600, image: 'assets/images/telehandler.svg' },
  { id: 'm6', name: 'Komatsu PC138US', type: 'Grävmaskin', status: 'available', weight: '14 ton', year: 2023, price: 1700, image: 'assets/images/excavator.svg' },
];

export const statusLabels = { available: 'Tillgänglig', rented: 'Uthyrd', service: 'På service' };
export const machineImages = {
  'Grävmaskin': 'assets/images/excavator.svg',
  'Hjullastare': 'assets/images/loader.svg',
  'Dumper': 'assets/images/dumper.svg',
  'Teleskoplastare': 'assets/images/telehandler.svg',
};
