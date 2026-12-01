// Íconos de línea de Casa Pardo (1.5px, sin relleno). Se usan así:
// <svg class="icono"><use href="#i-wifi"/></svg>
const ICONOS = {
  huespedes: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.4c2.1.7 3.5 2.8 3.5 5.6"/>',
  cama: '<path d="M3 19V6M3 15h18v4M21 15v-2.5A2.5 2.5 0 0 0 18.5 10H11v5"/><circle cx="7" cy="12" r="2"/>',
  ducha: '<path d="M5 21V7a3 3 0 0 1 6 0v1"/><path d="M8 8h6"/><path d="M9 12v1M12 12v1M15 12v1M9 16v1M12 16v1M15 16v1"/>',
  ubicacion: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 15.8a4.8 4.8 0 0 1 6.4 0"/><circle cx="12" cy="19" r=".8"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="1"/><path d="M8 21h8M12 17v4"/>',
  piscina: '<path d="M8 14V6a2 2 0 0 1 2-2M15 14V6a2 2 0 0 1 2-2M8 8h7M8 11.5h7"/><path d="M3 18c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/>',
  gimnasio: '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
  seguridad: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  lavanderia: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><circle cx="12" cy="13" r="4.5"/><path d="M7 6.5h2"/>',
};
const sprite = Object.entries(ICONOS)
  .map(([nombre, trazo]) => `<symbol id="i-${nombre}" viewBox="0 0 24 24">${trazo}</symbol>`).join('');
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${sprite}</svg>`);

// Año en el pie de página
document.getElementById('year').textContent = new Date().getFullYear();

// Menú en celular
const boton = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
boton.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  boton.setAttribute('aria-expanded', abierto);
});
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  menu.classList.remove('abierto');
  boton.setAttribute('aria-expanded', false);
}));

// Formulario de contacto (demo: todavía no envía a ningún lado)
const form = document.getElementById('form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('ok').hidden = false;
    form.reset();
  });
}
