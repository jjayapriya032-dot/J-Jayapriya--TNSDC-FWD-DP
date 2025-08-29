// Contact form handler
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    status.textContent = "Sending...";
    setTimeout(() => {
      status.textContent = `Thanks ${name || "Friend"}! Your message was received.`;
      status.style.color = "green";
      form.reset();
    }, 800);
  });
});

