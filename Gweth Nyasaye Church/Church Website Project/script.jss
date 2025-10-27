const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
const overlay = document.getElementById('overlay');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.classList.toggle('active');
  overlay.classList.toggle('show');
});

// Optional: close menu when overlay is clicked
overlay.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.classList.remove('active');
  overlay.classList.remove('show');
});
