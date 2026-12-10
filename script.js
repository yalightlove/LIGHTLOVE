// Плавная прокрутка к разделам страницы.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  });
});

// Валидация формы обратной связи.
const form = document.querySelector('#contact-form');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const status = form.querySelector('.form-status');
    const email = String(data.get('email')).trim();

    if (!data.get('name') || !email || !data.get('message')) {
      status.textContent = 'Заполните все поля.';
      status.style.color = '#7e1d46';
      return;
    }

    if (!email.includes('@')) {
      status.textContent = 'Проверьте email: нужен символ @.';
      status.style.color = '#7e1d46';
      return;
    }

    status.textContent = 'Спасибо! Сообщение подготовлено — я свяжусь с вами.';
    status.style.color = '#183d2d';
    form.reset();
  });
}

// Переход между страницами через декоративную заставку.
const transition = document.querySelector('.page-transition');

if (transition) {
  document.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', function (event) {
      const url = this.href;
      const isInternalLink =
        url &&
        url.startsWith(window.location.origin) &&
        !this.target &&
        !this.hasAttribute('download') &&
        !this.hash;

      if (!isInternalLink) {
        return;
      }

      event.preventDefault();
      transition.classList.add('active');

      setTimeout(() => {
        window.location.href = url;
      }, 500);
    });
  });
}
