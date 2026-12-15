import { statusLabels, machineImages } from './machines.js';
import { getMachines } from './api.js';

let machines = [];
const filters = { search: '', type: 'all', status: 'all', sort: 'name' };

// Vecka 4: bearbeta en array med funktioner, loopar och villkor.
function countByStatus(machineList, status) {
  let count = 0;
  for (const machine of machineList) {
    if (machine.status === status) count += 1;
  }
  return count;
}

function describeMachine(machine) {
  return `${machine.name} (${machine.type}) – ${statusLabels[machine.status]}`;
}

// Vecka 5: bygg element med DOM. textContent visar text som text.
function element(tag, className = '', text = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function createMachineCard(machine) {
  const card = element('article', 'machine-card');
  const picture = element('div', 'machine-image');
  const badge = element('span', `status-badge ${machine.status}`, statusLabels[machine.status]);
  const image = element('img');
  image.src = machineImages[machine.type];
  image.alt = `Illustration av en ${machine.type.toLocaleLowerCase('sv-SE')}`;
  image.width = 640;
  image.height = 400;
  image.loading = 'lazy';
  picture.append(badge, image, element('span', 'machine-id', machine.id.toUpperCase()));
  const body = element('div', 'machine-body');
  const heading = element('h3', '', machine.name);
  const specs = element('dl', 'machine-specs');
  for (const [label, value] of [['Vikt', machine.weight], ['Årsmodell', machine.year]]) {
    const group = element('div');
    group.append(element('dt', '', label), element('dd', '', value));
    specs.append(group);
  }
  const bottom = element('div', 'machine-bottom');
  const price = element('p', 'price', `${machine.price.toLocaleString('sv-SE')} `);
  price.append(element('span', '', 'kr / dag'));
  bottom.append(price);
  const statusButton = element('button', 'text-button', 'Byt status ↻');
  statusButton.type = 'button';
  statusButton.hidden = true;
  statusButton.setAttribute('aria-label', `Byt status för ${machine.name}`);
  statusButton.addEventListener('click', () => {
    const statuses = Object.keys(statusLabels);
    const nextIndex = (statuses.indexOf(machine.status) + 1) % statuses.length;
    machine.status = statuses[nextIndex];
    renderMachines();
    document.querySelector('#feedback').textContent = `${machine.name}: ${statusLabels[machine.status]}.`;
  });
  bottom.append(statusButton);
  body.append(element('p', 'machine-type', machine.type.toLocaleUpperCase('sv-SE')), heading, specs, bottom);
  card.append(picture, body);
  return card;
}

function renderMachines() {
  const grid = document.querySelector('#machine-grid');
  const visible = machines.filter(machine => {
    const matchesSearch = `${machine.name} ${machine.type}`.toLocaleLowerCase('sv-SE').includes(filters.search);
    return matchesSearch && (filters.type === 'all' || machine.type === filters.type)
      && (filters.status === 'all' || machine.status === filters.status);
  });
  visible.sort((a, b) => filters.sort === 'price' ? a.price - b.price : a.name.localeCompare(b.name, 'sv'));
  grid.replaceChildren(...visible.map(createMachineCard));
  document.querySelector('#empty-state').hidden = visible.length > 0;
  document.querySelector('#result-summary').textContent = `Visar ${visible.length} av ${machines.length} maskiner`;
  document.querySelector('#stat-total').textContent = machines.length;
  document.querySelector('#machine-count').textContent = visible.length;
  for (const status of Object.keys(statusLabels)) {
    document.querySelector(`#stat-${status}`).textContent = countByStatus(machines, status);
  }
}

document.querySelector('#search').addEventListener('input', event => {
  filters.search = event.target.value.trim().toLocaleLowerCase('sv-SE');
  renderMachines();
});
document.querySelector('#type-filter').addEventListener('change', event => {
  filters.type = event.target.value;
  renderMachines();
});
document.querySelector('#sort').addEventListener('change', event => {
  filters.sort = event.target.value;
  renderMachines();
});
document.querySelectorAll('[data-status]').forEach(button => {
  button.addEventListener('click', () => {
    filters.status = button.dataset.status;
    document.querySelectorAll('[data-status]').forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
    renderMachines();
  });
});
document.querySelector('#reset-filters').addEventListener('click', () => {
  filters.search = '';
  filters.type = 'all';
  filters.status = 'all';
  filters.sort = 'name';
  document.querySelector('#search').value = '';
  document.querySelector('#type-filter').value = 'all';
  document.querySelector('#sort').value = 'name';
  document.querySelectorAll('[data-status]').forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.status === 'all')));
  renderMachines();
});

const dialog = document.querySelector('#machine-dialog');
const form = document.querySelector('#machine-form');
document.querySelector('#machine-year').max = new Date().getFullYear() + 1;

document.querySelector('#add-machine').addEventListener('click', () => {
  form.reset();
  document.querySelector('#form-error').textContent = '';
  dialog.showModal();
  document.querySelector('#machine-name').focus();
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
document.querySelector('#cancel-dialog').addEventListener('click', () => dialog.close());
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const machine = {
    id: crypto.randomUUID(),
    name: data.get('name').trim(),
    type: data.get('type'),
    status: data.get('status'),
    weight: data.get('weight').trim(),
    year: Number(data.get('year')),
    price: Number(data.get('price')),
    image: machineImages[data.get('type')],
  };
  if (machine.name.length < 2 || !machine.weight) {
    document.querySelector('#form-error').textContent = 'Ange ett namn med minst två tecken och en vikt.';
    return;
  }
  machines.push(machine);
  renderMachines();
  dialog.close();
  document.querySelector('#feedback').textContent = `${machine.name} har lagts till. Ändringen sparas tills sidan laddas om.`;
});

async function loadMachines() {
  const feedback = document.querySelector('#feedback');
  const retry = document.querySelector('#retry-load');
  document.querySelector('#machine-grid').replaceChildren();
  document.querySelector('#empty-state').hidden = true;
  document.querySelector('#machine-grid').setAttribute('aria-busy', 'true');
  document.querySelector('#result-summary').textContent = 'Hämtar maskinparken…';
  document.querySelectorAll('.stat-card > strong, #machine-count').forEach(node => { node.textContent = '–'; });
  retry.hidden = true;
  feedback.textContent = 'Hämtar maskiner…';
  feedback.dataset.kind = 'info';
  try {
    machines = await getMachines();
    renderMachines();
    feedback.textContent = '';
  } catch (error) {
    feedback.textContent = `${error.message} Kontrollera att övningsservern körs och försök igen.`;
    feedback.dataset.kind = 'error';
    retry.hidden = false;
    document.querySelector('#result-summary').textContent = 'Maskinparken kunde inte hämtas';
  } finally {
    document.querySelector('#machine-grid').setAttribute('aria-busy', 'false');
  }
}

document.querySelector('#retry-load').addEventListener('click', loadMachines);
loadMachines();
