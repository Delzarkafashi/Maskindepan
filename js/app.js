import { statusLabels, machineImages } from './machines.js';
import { getMachines } from './api.js';

let machines = [];
const message = document.querySelector('#message');

const list = document.querySelector('#machine-list');
const search = document.querySelector('#search');
const statusFilter = document.querySelector('#status-filter');

function nextStatus(status) {
  if (status === 'available') return 'rented';
  if (status === 'rented') return 'service';
  return 'available';
}

function renderMachines() {
  list.replaceChildren();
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
    button.textContent = 'Byt status';
    button.addEventListener('click', () => {
      machine.status = nextStatus(machine.status);
      renderMachines();
    });

    card.append(heading, image, type, status, button);
    list.append(card);
  }

  if (filteredMachines.length === 0) {
    const message = document.createElement('p');
    message.textContent = 'Inga maskiner matchar din sökning.';
    list.append(message);
  }
}

search.addEventListener('input', renderMachines);
statusFilter.addEventListener('change', renderMachines);

const form = document.querySelector('#machine-form');
const nameInput = document.querySelector('#machine-name');
const typeInput = document.querySelector('#machine-type');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (form.querySelector('button').disabled) return;
  nameInput.value = nameInput.value.trim();
  if (!form.reportValidity()) return;

  machines.push({
    id: String(Date.now()),
    name: nameInput.value,
    type: typeInput.value,
    status: 'available',
    image: machineImages[typeInput.value],
  });

  form.reset();
  search.value = '';
  statusFilter.value = 'all';
  renderMachines();
});

async function start() {
  const submitButton = form.querySelector('button');
  submitButton.disabled = true;
  try {
    machines = await getMachines();
    renderMachines();
    message.textContent = '';
    submitButton.disabled = false;
  } catch (error) {
    message.textContent = 'Kunde inte hämta maskiner. ' + error.message + ' Ladda om sidan för att försöka igen.';
  }
}

start();
