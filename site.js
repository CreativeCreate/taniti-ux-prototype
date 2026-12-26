// Used on both pages: menus, card carousels and guest stories.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/* ---- Header menus ---- */
function setTripMenu(open) {
  $('#tripMenu').hidden = !open;
  $('#tripBtn').setAttribute('aria-expanded', open);
}
function setPhoneMenu(open) {
  $('#nav').classList.toggle('open', open);
  $('#burger').setAttribute('aria-expanded', open);
}
$('#tripBtn').addEventListener('click', () => setTripMenu($('#tripMenu').hidden));
$('#burger').addEventListener('click', () => setPhoneMenu(!$('#nav').classList.contains('open')));
document.addEventListener('click', e => {
  if (!e.target.closest('.drop')) setTripMenu(false);
  if (!e.target.closest('.top')) setPhoneMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!$('#tripMenu').hidden) { setTripMenu(false); $('#tripBtn').focus(); }
  else if ($('#nav').classList.contains('open')) { setPhoneMenu(false); $('#burger').focus(); }
});

// Search has no results page in this prototype, so pressing Enter stays on the page.
$('#findForm').addEventListener('submit', e => e.preventDefault());

// Placeholder links in ads and footers stay at the current scroll position.
$$('a[data-placeholder-link][href="#"], footer a[href="#"]').forEach(link => {
  link.addEventListener('click', event => event.preventDefault());
});

/* ---- Card rows scroll sideways on phones: keep the dots in step ---- */
$$('.row + .dots').forEach(dots => {
  const row = dots.previousElementSibling;
  row.addEventListener('scroll', () => {
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    const current = atEnd ? row.children.length - 1 : Math.round(row.scrollLeft / (row.firstElementChild.offsetWidth + 20));
    [...dots.children].forEach((dot, n) => dot.classList.toggle('on', n === current));
  }, { passive: true });
});

/* ---- More and Less on guest stories (Luxury Getaway) ---- */
$$('.more').forEach(button => button.addEventListener('click', () => {
  const story = $(`#${button.getAttribute('aria-controls')}`);
  story.hidden = !story.hidden;
  button.setAttribute('aria-expanded', !story.hidden);
  button.textContent = story.hidden ? 'More' : 'Less';
}));
