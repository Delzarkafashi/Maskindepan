const status = document.querySelector('#machine-status');
const button = document.querySelector('#status-button');
const countElement = document.querySelector('#available-count');
let available = true;

button.addEventListener('click', () => {
  if (available) {
    status.textContent = 'Uthyrd';
    status.className = 'rented';
  } else {
    status.textContent = 'Tillgänglig';
    status.className = 'available';
  }
  available = !available;
  updateCount();
});

function updateCount() {
  let count = 0;
  const cards = document.querySelectorAll('.machine-card');
  for (const card of cards) {
    if (card.querySelector('.available')) {
      count = count + 1;
    }
  }
  countElement.textContent = count;
}

updateCount();
