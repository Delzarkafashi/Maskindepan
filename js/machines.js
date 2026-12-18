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

// Text visas med textContent. Bildadresser väljs alltid ur vår egen lista.
export function validateMachines(value) {
  if (!Array.isArray(value)) {
    throw new Error('API:t skickade ingen maskinlista.');
  }
  return value.map(machine => {
    if (!machine || typeof machine.id !== 'string' || !machine.id ||
        typeof machine.name !== 'string' || machine.name.trim().length < 2 ||
        machine.name.length > 80 || typeof machine.type !== 'string' ||
        typeof machine.status !== 'string' || !Object.hasOwn(machineImages, machine.type) ||
        !Object.hasOwn(statusLabels, machine.status)) {
      throw new Error('API:t skickade ogiltiga maskinuppgifter.');
    }
    return {
      id: machine.id,
      name: machine.name,
      type: machine.type,
      status: machine.status,
      image: machineImages[machine.type],
    };
  });
}
