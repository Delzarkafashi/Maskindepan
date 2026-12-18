import { statusLabels } from './machines.js';
import { getMachines, changeMachineStatus, createMachine } from './api.js';

let machines = [];
let busy = false;
let loaded = false;
const message = document.querySelector('#message');
const form = document.querySelector('#machine-form');
const nameInput = document.querySelector('#machine-name');
const typeInput = document.querySelector('#machine-type');

const list = document.querySelector('#machine-list');
const countElement = document.querySelector('#available-count');
const search = document.querySelector('#search');
const statusFilter = document.querySelector('#status-filter');

function setBusy(value) {
  busy = value;
  for (const control of document.querySelectorAll('button')) {
    control.disabled = busy || !loaded;
  }
}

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
    button.disabled = busy || !loaded;
    button.addEventListener('click', async () => {
      if (busy) return;
      setBusy(true);
      message.textContent = 'Sparar status...';
      try {
        const updated = await changeMachineStatus(machine.id, nextStatus(machine.status));
        machines = machines.map(item => item.id === machine.id ? updated : item);
        renderMachines();
        message.textContent = 'Status sparad.';
      } catch (error) {
        message.textContent = error.message;
      } finally {
        setBusy(false);
      }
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

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy || !loaded || !form.reportValidity()) return;
  const values = {
    name: nameInput.value,
    type: typeInput.value,
    status: 'available',
  };
  setBusy(true);
  message.textContent = 'Sparar maskinen...';
  try {
    const created = await createMachine(values);
    machines.push(created);
    form.reset();
    search.value = '';
    statusFilter.value = 'all';
    renderMachines();
    message.textContent = 'Maskinen är sparad.';
  } catch (error) {
    message.textContent = error.message;
  } finally {
    setBusy(false);
  }
});

async function start() {
  setBusy(true);
  try {
    machines = await getMachines();
    loaded = true;
    renderMachines();
    message.textContent = '';
  } catch (error) {
    message.textContent = 'Kunde inte hämta maskiner. ' + error.message + ' Ladda om sidan för att försöka igen.';
  } finally {
    setBusy(false);
  }
}

start();
