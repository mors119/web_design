document.addEventListener('DOMContentLoaded', () => {
  // slides
  let slides = document.querySelector('.slides > ul');

  let num = 0;
  setInterval((e) => {
    num++;

    if (num >= 3) {
      num = 0;
    }

    slides.style.transform = `translateX(-${num * 1200}px)`;
  }, 3000);

  // popup
  const notes = document.querySelectorAll('.contents > .note li a');
  const popup = document.querySelector('.popup');
  const btn = document.querySelector('.popup button');

  notes[0].addEventListener('click', (e) => {
    event.preventDefault();
    popup.classList.add('active');
  });

  btn.addEventListener('click', () => {
    popup.classList.remove('active');
  });
});
