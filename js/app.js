const status = document.querySelector('#machine-status');
const button = document.querySelector('#status-button');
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
});
