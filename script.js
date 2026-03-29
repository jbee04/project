document.addEventListener('DOMContentLoaded', function () {
  const mobileButton = document.querySelector('.mobile-menu-btn');
  const header = document.querySelector('.site-header');

  if (mobileButton && header) {
    mobileButton.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      header.classList.toggle('mobile-menu-active');
    });
  }

  const form = document.getElementById('leadForm');
  const status = document.getElementById('formStatus');

  if (form && status) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      status.textContent = 'Sending...';
      status.style.color = '#4b5563';

      setTimeout(() => {
        status.textContent = 'Message sent! We will reach out within one business day.';
        status.style.color = '#16a34a';
        form.reset();
      }, 850);
    });
  }
});