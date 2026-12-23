const form = document.querySelector('.right-side');
const message = form.querySelector('[role="status"]');

// Keep the static pages local until an authentication service is connected.
form.addEventListener('submit', (event) => {
    event.preventDefault();
    message.textContent = form.querySelector('#password')
        ? 'School account sign-in is not connected yet.'
        : 'Password recovery is not connected yet. No email was sent.';
});

form.querySelector('.sso-button')?.addEventListener('click', () => {
    message.textContent = 'School SSO is not connected yet.';
});
