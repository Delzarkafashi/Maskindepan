// Vecka 4: öppna webbläsarens konsol och följ hur datan bearbetas.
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
  grid.replaceChildren(...machines.map(createMachineCard));
  document.querySelector('#stat-total').textContent = machines.length;
  document.querySelector('#machine-count').textContent = machines.length;
  for (const status of Object.keys(statusLabels)) {
    document.querySelector(`#stat-${status}`).textContent = countByStatus(machines, status);
  }
}

renderMachines();
