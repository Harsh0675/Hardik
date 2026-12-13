const root = document.documentElement;
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
const themeToggle = document.querySelector('.theme-toggle');

// Theme (the initial value is set in <head>)
const labelTheme = () => themeToggle.setAttribute('aria-label',
  root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
labelTheme();
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('hardik-theme', root.dataset.theme); } catch (e) {}
  labelTheme();
});

// Mobile menu
const setMenu = (open) => {
  mainNav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
menuToggle.addEventListener('click', () => setMenu(!mainNav.classList.contains('open')));
mainNav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mainNav.classList.contains('open')) { setMenu(false); menuToggle.focus(); }
});

// Reveal on scroll
if ('IntersectionObserver' in window) {
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => revealer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
}

// Scroll progress and current section in the nav
const progress = document.querySelector('.progress');
const links = [...mainNav.querySelectorAll('a')];
const onScroll = () => {
  const max = root.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  let current = null;
  links.forEach((link) => {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= innerHeight * 0.4) current = link;
  });
  if (max > 0 && scrollY >= max - 2) current = links[links.length - 1];
  links.forEach((link) => link === current
    ? link.setAttribute('aria-current', 'true')
    : link.removeAttribute('aria-current'));
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

// Pause the moving banner
const marquee = document.querySelector('.marquee');
marquee.addEventListener('click', () => {
  marquee.setAttribute('aria-pressed', String(marquee.getAttribute('aria-pressed') !== 'true'));
});

// Copy email
const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    copyStatus.textContent = 'Email address copied.';
  } catch (e) {
    copyStatus.textContent = 'Could not copy. Please select the address and copy it.';
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
