import { statusLabels, machineImages, validateMachines } from './machines.js';
import { getMachines, changeMachineStatus, createMachine, updateMachine, deleteMachine } from './api.js';

let machines = [];
let editingId = null;
let busy = false;
let loaded = false;
const message = document.querySelector('#message');
const form = document.querySelector('#machine-form');
const nameInput = document.querySelector('#machine-name');
const typeInput = document.querySelector('#machine-type');
const formTitle = document.querySelector('#form-title');
const saveButton = document.querySelector('#save-machine');
const cancelButton = document.querySelector('#cancel-edit');

const list = document.querySelector('#machine-list');
const countElement = document.querySelector('#available-count');
const search = document.querySelector('#search');
const statusFilter = document.querySelector('#status-filter');

function setBusy(value) {
  busy = value;
  for (const control of document.querySelectorAll('button, #machine-name, #machine-type')) {
    control.disabled = busy || !loaded;
  }
}

function resetForm() {
  editingId = null;
  form.reset();
  formTitle.textContent = 'Lägg till maskin';
  saveButton.textContent = 'Lägg till maskin';
  cancelButton.hidden = true;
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

    const heading = document.createElement('h2');
    heading.textContent = machine.name;

    const image = document.createElement('img');
    image.src = machineImages[machine.type];
    image.alt = machine.type;
    image.width = 300;

    const type = document.createElement('p');
    type.textContent = machine.type;

    const status = document.createElement('p');
    status.textContent = statusLabels[machine.status];
    status.className = machine.status;

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.textContent = 'Redigera';
    editButton.disabled = busy || !loaded;
    editButton.addEventListener('click', () => {
      if (busy) return;
      editingId = machine.id;
      nameInput.value = machine.name;
      typeInput.value = machine.type;
      formTitle.textContent = 'Redigera maskin';
      saveButton.textContent = 'Spara ändringar';
      cancelButton.hidden = false;
      nameInput.focus();
    });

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

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Ta bort';
    deleteButton.disabled = busy || !loaded;
    deleteButton.addEventListener('click', async () => {
      if (busy || !confirm('Ta bort ' + machine.name + '?')) return;
      setBusy(true);
      message.textContent = 'Tar bort maskinen...';
      try {
        await deleteMachine(machine.id);
        machines = machines.filter(item => item.id !== machine.id);
        if (editingId === machine.id) resetForm();
        renderMachines();
        message.textContent = 'Maskinen är borttagen.';
      } catch (error) {
        message.textContent = error.message;
      } finally {
        setBusy(false);
      }
    });

    card.append(heading, image, type, status, editButton, button, deleteButton);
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
search.disabled = false;
statusFilter.disabled = false;
cancelButton.addEventListener('click', () => {
  resetForm();
  nameInput.focus();
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy || !loaded) return;
  nameInput.value = nameInput.value.trim();
  if (!form.reportValidity()) return;
  const original = machines.find(machine => machine.id === editingId);
  const values = {
    name: nameInput.value,
    type: typeInput.value,
    status: original ? original.status : 'available',
  };
  setBusy(true);
  message.textContent = 'Sparar maskinen...';
  try {
    if (editingId) {
      const updated = await updateMachine(editingId, values);
      machines = machines.map(machine => machine.id === editingId ? updated : machine);
    } else {
      const created = await createMachine(values);
      machines.push(created);
    }
    resetForm();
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
    machines = validateMachines(await getMachines());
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
