const machines = [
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

const statusLabels = {
  available: 'Tillgänglig',
  rented: 'Uthyrd',
  service: 'På service',
};

const list = document.querySelector('#machine-list');
const countElement = document.querySelector('#available-count');
const search = document.querySelector('#search');
const statusFilter = document.querySelector('#status-filter');

function nextStatus(status) {
  if (status === 'available') return 'rented';
  if (status === 'rented') return 'service';
  return 'available';
}

function renderMachines() {
  list.replaceChildren();
  let count = 0;
  const searchText = search.value.toLowerCase();
  const selectedStatus = statusFilter.value;
  const filteredMachines = machines.filter((machine) => {
    const matchesName = machine.name.toLowerCase().includes(searchText);
    const matchesStatus = selectedStatus === 'all' || machine.status === selectedStatus;
    return matchesName && matchesStatus;
  });

  for (const machine of filteredMachines) {
    const card = document.createElement('article');
    card.className = 'machine-card';

    const heading = document.createElement('h3');
    heading.textContent = machine.name;

    const image = document.createElement('img');
    image.src = machine.image;
    image.alt = machine.type;
    image.width = 300;

    const type = document.createElement('p');
    type.textContent = machine.type;

    const status = document.createElement('p');
    status.textContent = statusLabels[machine.status];
    status.className = machine.status;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Byt status';
    button.addEventListener('click', () => {
      machine.status = nextStatus(machine.status);
      renderMachines();
    });

    card.append(heading, image, type, status, button);
    list.append(card);

    if (machine.status === 'available') {
      count = count + 1;
    }
  }
  countElement.textContent = count;
  if (filteredMachines.length === 0) {
    list.textContent = 'Inga maskiner matchar din sökning.';
  }
}

search.addEventListener('input', renderMachines);
statusFilter.addEventListener('change', renderMachines);

renderMachines();
