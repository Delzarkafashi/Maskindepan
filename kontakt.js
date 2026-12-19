const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#contact-name');
const emailInput = document.querySelector('#contact-email');
const messageInput = document.querySelector('#contact-message');
const feedback = document.querySelector('#contact-feedback');
const button = document.querySelector('#contact-submit');

form.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
  feedback.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  nameInput.value = nameInput.value.trim();
  emailInput.value = emailInput.value.trim();
  messageInput.value = messageInput.value.trim();

  nameInput.setCustomValidity(nameInput.value.length < 2 ? 'Skriv minst två tecken i namnet.' : '');
  messageInput.setCustomValidity(messageInput.value.length < 10 ? 'Skriv minst tio tecken i meddelandet.' : '');
  if (!form.reportValidity()) return;

  feedback.textContent = 'Uppgifterna är giltiga. Det här är ett övningsformulär och inget meddelande har skickats.';
});

button.disabled = false;
