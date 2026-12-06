// Menu mobile
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
}));

// Formulir kontak (contoh: belum terhubung ke server)
const form = document.querySelector('#contact-form');
const status = document.querySelector('.status');
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.elements.nama.value.trim();
  status.textContent = `Terima kasih, ${name}. Pesanmu terkirim.`;
  form.reset();
});

// Tahun otomatis di footer
document.querySelector('#year').textContent = new Date().getFullYear();
