import { statusLabels, machineImages, validateMachines } from './machines.js';
import { getMachines, createMachine, updateMachine, changeMachineStatus, deleteMachine } from './api.js';

let machines = [];
let editingId = null;
let busy = false;
let loaded = false;
const list = document.querySelector('#machine-list');
const search = document.querySelector('#search');
const filter = document.querySelector('#status-filter');
const form = document.querySelector('#machine-form');
const nameInput = document.querySelector('#machine-name');
const typeInput = document.querySelector('#machine-type');
const formTitle = document.querySelector('#form-title');
const saveButton = document.querySelector('#save-machine');
const cancelButton = document.querySelector('#cancel-edit');
const message = document.querySelector('#message');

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

function addButton(card, label, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.disabled = busy || !loaded;
  button.addEventListener('click', action);
  card.append(button);
}

function renderMachines() {
  list.replaceChildren();
  const shown = machines.filter(machine => {
    const matchesName = machine.name.toLowerCase().includes(search.value.toLowerCase());
    const matchesStatus = filter.value === 'all' || machine.status === filter.value;
    return matchesName && matchesStatus;
  });

  for (const machine of shown) {
    const card = document.createElement('article');
    card.className = 'machine-card';
    const heading = document.createElement('h3');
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
    card.append(heading, image, type, status);

    addButton(card, 'Redigera', () => {
      editingId = machine.id;
      nameInput.value = machine.name;
      typeInput.value = machine.type;
      formTitle.textContent = 'Redigera maskin';
      saveButton.textContent = 'Spara ändringar';
      cancelButton.hidden = false;
      nameInput.focus();
    });
    addButton(card, 'Byt status', async () => {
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
    addButton(card, 'Ta bort', async () => {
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
    list.append(card);
  }
  if (shown.length === 0) list.textContent = 'Inga maskiner hittades.';
}

function nextStatus(status) {
  if (status === 'available') return 'rented';
  if (status === 'rented') return 'service';
  return 'available';
}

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
    filter.value = 'all';
    renderMachines();
    message.textContent = 'Maskinen är sparad.';
  } catch (error) {
    message.textContent = error.message;
  } finally {
    setBusy(false);
  }
});

search.addEventListener('input', renderMachines);
filter.addEventListener('change', renderMachines);
cancelButton.addEventListener('click', resetForm);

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
