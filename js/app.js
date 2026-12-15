const list = document.querySelector('#machine-list');

function nextStatus(status) {
  if (status === 'available') return 'rented';
  if (status === 'rented') return 'service';
  return 'available';
}

function renderMachines() {
  list.replaceChildren();

  for (const machine of machines) {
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
}

renderMachines();
