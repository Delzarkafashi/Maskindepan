const cards = document.querySelectorAll('.machine-card');
const countElement = document.querySelector('#available-count');

function countAvailable() {
  let count = 0;
  for (const card of cards) {
    if (card.querySelector('.available')) {
      count = count + 1;
    }
  }
  countElement.textContent = count;
}

for (const card of cards) {
  const status = card.querySelector('.machine-status');
  const button = card.querySelector('button');

  button.addEventListener('click', () => {
    if (status.classList.contains('available')) {
      status.textContent = 'Uthyrd';
      status.className = 'machine-status rented';
    } else if (status.classList.contains('rented')) {
      status.textContent = 'På service';
      status.className = 'machine-status service';
    } else {
      status.textContent = 'Tillgänglig';
      status.className = 'machine-status available';
    }
    countAvailable();
  });
  button.disabled = false;
}

countAvailable();
