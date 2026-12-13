document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu
const menu = $('#menu'), burger = $('#burger');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Highlight the nav link of the section in view
const links = $$('#menu a');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

// Typing animation (edit the roles here)
const roles = ['Frontend Developer', 'Software Developer', 'Computer Science Student'];
const typed = $('#typed');
if (!reduce) {
  let i = 0, c = 0, del = false;
  (function tick() {
    const w = roles[i];
    c += del ? -1 : 1;
    typed.textContent = w.slice(0, c);
    let d = del ? 35 : 70;
    if (!del && c === w.length) { del = true; d = 1600; }
    else if (del && c === 0) { del = false; i = (i + 1) % roles.length; d = 300; }
    setTimeout(tick, d);
  })();
}

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(n => io.observe(n));

// Back to top
const toTop = $('#top');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600), { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0 }));

// Photo fallback and footer year
$('.photo img').addEventListener('error', () => $('.photo').classList.add('fallback'));
$('#year').textContent = new Date().getFullYear();

// Contact form: sends only when an endpoint is configured
const form = $('#contact-form'), statusEl = $('#status');
const say = (cls, msg) => { statusEl.className = cls; statusEl.textContent = msg; };
form.addEventListener('submit', async e => {
  e.preventDefault();
  const url = form.dataset.endpoint.trim();
  if (!url || (form.access_key && !form.access_key.value.trim())) return say('err', 'The contact form is not connected yet. Please contact me on LinkedIn instead.');
  if (form.botcheck && form.botcheck.checked) return;
  const btn = $('button', form);
  btn.disabled = true; say('', 'Sending...');
  try {
    const r = await fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || d.success === false) throw new Error(d.message || r.status);
    form.reset(); say('ok', 'Message sent. Thank you, I will reply soon.');
  } catch {
    say('err', 'The message could not be sent. Please try again or contact me on LinkedIn.');
  }
  btn.disabled = false;
});
