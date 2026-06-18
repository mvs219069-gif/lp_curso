const menu = document.querySelector('#fullscreenMenu');
const openBtn = document.querySelector('.menu-toggle');
const closeBtn = document.querySelector('.menu-close');

function openMenu() {
  menu?.classList.add('open');
  menu?.setAttribute('aria-hidden', 'false');
  openBtn?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  menu?.classList.remove('open');
  menu?.setAttribute('aria-hidden', 'true');
  openBtn?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

openBtn?.addEventListener('click', openMenu);
closeBtn?.addEventListener('click', closeMenu);
menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

document.querySelectorAll('.carousel-wrap').forEach(carousel => {
  const prev = carousel.querySelector('.nav-arrow.prev');
  const next = carousel.querySelector('.nav-arrow.next');
  const targetId = prev?.dataset.target || next?.dataset.target;
  const track = targetId ? document.getElementById(targetId) : carousel.querySelector('.card-track');
  if (!track) return;

  const dots = carousel.parentElement.querySelectorAll('.dots span');

  function getStep() {
    const card = track.children[0];
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    return card ? card.offsetWidth + gap : 280;
  }

  function updateDots() {
    if (!dots.length) return;
    const step = getStep();
    let index = Math.round(track.scrollLeft / step);
    if (index >= dots.length) index = dots.length - 1;
    if (index < 0) index = 0;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index]?.classList.add('active');
  }

  function move(direction) {
    const step = getStep();
    const maxScroll = track.scrollWidth - track.clientWidth;
    const nextLeft = direction === 'next' ? track.scrollLeft + step : track.scrollLeft - step;

    if (direction === 'next' && track.scrollLeft >= maxScroll - 10) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === 'prev' && track.scrollLeft <= 10) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      track.scrollTo({ left: nextLeft, behavior: 'smooth' });
    }

    setTimeout(updateDots, 380);
  }

  next?.addEventListener('click', () => move('next'));
  prev?.addEventListener('click', () => move('prev'));
  track.addEventListener('scroll', updateDots);
  updateDots();
});
