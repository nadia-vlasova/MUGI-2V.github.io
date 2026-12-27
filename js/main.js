"use strict";
// Без этого сценария навигация и весь ассортимент видны сразу.
const desktop = matchMedia('(min-width: 1025px)');
const burger = document.querySelector('.burger');
const nav = document.querySelector('#nav');
const catalog = document.querySelector('.catalog');
const cards = [...catalog.querySelectorAll('.product')];
const [back, next] = catalog.querySelectorAll('button');
const statusText = catalog.querySelector('[role="status"]');
let start = 0;
const visible = 3;

function setOpen(open) {
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', e => {
  if (!burger.contains(e.target) && (!nav.contains(e.target) || e.target.closest('a'))) setOpen(false);
});
document.addEventListener('focusin', e => {
  if (!nav.contains(e.target) && !burger.contains(e.target)) setOpen(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
    setOpen(false);
    burger.focus();
  }
});
function render() {
  const slider = desktop.matches && cards.length > visible;
  catalog.classList.toggle('slider', slider);
  cards.forEach((card, idx) => {
    card.hidden = slider && (idx < start || idx >= start + visible);
  });
  back.disabled = start === 0;
  next.disabled = start + visible >= cards.length;
  statusText.textContent = `${start + 1}–${Math.min(cards.length, start + visible)} из ${cards.length}`;
}
function move(step) {
  start = Math.max(0, Math.min(cards.length - visible, start + step));
  render();
  const pressed = step > 0 ? next : back;
  if (pressed.disabled) (step > 0 ? back : next).focus({preventScroll:true});
}
back.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
desktop.addEventListener('change', () => { setOpen(false); start = 0; render(); });
render();
document.documentElement.classList.add('enhanced');
