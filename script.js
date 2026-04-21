document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('waitlist-form');
  const emailInput = document.getElementById('email');
  const errorMessage = document.getElementById('error-message');
  const successMessage = document.getElementById('success-message');

  // Set current year in footer
  document.getElementById('current-year').textContent = new Date().getFullYear();

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset messages
    errorMessage.classList.remove('message-show');
    successMessage.classList.remove('message-show');
    successMessage.textContent = '';

    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      errorMessage.textContent = 'Email is required.';
      errorMessage.classList.add('message-show');
    } else if (!emailRegex.test(email)) {
      errorMessage.textContent = 'Please enter a valid email address.';
      errorMessage.classList.add('message-show');
    } else {
      // Simulate success
      successMessage.textContent = 'Thank you! You’re on the list.';
      successMessage.classList.add('message-show');
      emailInput.value = '';
      // Hide success message after 5 seconds
      setTimeout(() => {
        successMessage.classList.remove('message-show');
      }, 5000);
    }
  });

  // Optional: Remove success message if user starts typing again
  emailInput.addEventListener('input', () => {
    if (successMessage.classList.contains('message-show')) {
      successMessage.classList.remove('message-show');
    }
  });
});