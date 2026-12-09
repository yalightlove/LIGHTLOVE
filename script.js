document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{const target=document.querySelector(link.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}}));
const form=document.querySelector('#contact-form');
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const status=form.querySelector('.form-status');const email=String(data.get('email')).trim();if(!data.get('name')||!email||!data.get('message')){status.textContent='Заполните все поля.';status.style.color='#7e1d46';return}if(!email.includes('@')){status.textContent='Проверьте email: нужен символ @.';status.style.color='#7e1d46';return}status.textContent='Спасибо! Сообщение подготовлено — я свяжусь с вами.';status.style.color='#183d2d';form.reset()});

const transition = document.querySelector('.page-transition');

document.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', function(e) {
    const url = this.href;

    if (
      url &&
      url.startsWith(window.location.origin) &&
      !this.target &&
      !this.hasAttribute('download')
    ) {
      e.preventDefault();

      transition.classList.add('active');

      setTimeout(() => {
        window.location.href = url;
      }, 500);
    }
  });
});

