// ================================================================
// CONFIGURACIÓN DE CASA PARDO: completa estos datos.
// Lo que dejes vacío ('') simplemente no se muestra en la página.
// ================================================================
const CASA_PARDO = {
  whatsapp: '',        // tu número con código de país, solo dígitos. Ej: '51987654321'
  mensajeWhatsapp: 'Hola, quisiera información para reservar en Casa Pardo Miraflores.',
  precioDesde: '',     // ej: 'S/ 280' o 'USD 75' (se muestra como "Desde S/ 280 por noche")
  calificacion: '',    // tu nota de Airbnb, ej: '4.95'
  numeroResenas: '',   // ej: '38'
  airbnb: 'https://www.airbnb.com.pe/rooms/1820381652735442313',
  correo: 'casapardo669@gmail.com',          // tu correo de contacto, ej: 'casapardo669@gmail.com'
  // Reseñas: copia aquí las de Airbnb cuando lleguen. Ejemplo:
  // { texto: 'Todo impecable y muy bien ubicado.', nombre: 'Lucía', detalle: 'Diciembre de 2026', estrellas: 5 },
  resenas: [
  ],
};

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
  cocina: '<path d="M4 11h16v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-7zM2 11h2M20 11h2"/><path d="M9 7.5c0-1 1-1.5 1-2.5M13 7.5c0-1 1-1.5 1-2.5"/>',
  coworking: '<rect x="4" y="5" width="16" height="11" rx="1"/><path d="M2 19h20"/>',
  aire: '<rect x="2.5" y="4" width="19" height="8" rx="1.5"/><path d="M5.5 9h13M8 15c0 1.5-1 2-1 3.5M12 15v4.5M16 15c0 1.5 1 2 1 3.5"/>',
  balcon: '<path d="M3 11h18M4 11v9M20 11v9M3 20h18M8 11v9M12 11v9M16 11v9"/><path d="M7 11V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v6"/>',
  teclado: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M9.5 7h.01M12 7h.01M14.5 7h.01M9.5 10h.01M12 10h.01M14.5 10h.01M9.5 13h.01M12 13h.01M14.5 13h.01M12 16.5v1.5"/>',
  parrilla: '<path d="M4 9h16a8 8 0 0 1-16 0z"/><path d="M8 16.5 6 21M16 16.5l2 4.5M9 5c0-1 1-1.5 1-2.5M14 5c0-1 1-1.5 1-2.5"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.3 5 4.5"/>',
  casa: '<path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
  mensaje: '<path d="M4 5h16v11H9l-5 4V5z"/><path d="M8 9.5h8M8 12.5h5"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  comedor: '<path d="M4 10h16M6 10v9M18 10v9M9 10V6h6v4"/><path d="M2 14h3M19 14h3"/>',
  limpieza: '<path d="M9 8h5l1 3v9.5H8V11l1-3z"/><path d="M10 8V5h3l3-1.5M8 14h7"/>',
  sala: '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2.5 13a1.5 1.5 0 0 1 3 0v2h13v-2a1.5 1.5 0 0 1 3 0v5h-19v-5zM5 18v2M19 18v2"/>',
  correo: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6 8.5 7 8.5-7"/>',
  arbol: '<path d="M12 21v-6"/><path d="M12 15c-4 0-6.5-2.3-6.5-5.3 0-2.4 1.7-4.2 3.8-4.6A3.8 3.8 0 0 1 12 3a3.8 3.8 0 0 1 2.7 2.1c2.1.4 3.8 2.2 3.8 4.6 0 3-2.5 5.3-6.5 5.3z"/>',
  bolsa: '<path d="M5 8h14l-1 12.5H6L5 8z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
  columna: '<path d="M4 20h16M5 9h14M6 9v11M10 9v11M14 9v11M18 9v11M3 9l9-5 9 5"/>',
  cubiertos: '<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.7 1-3 3.2-3 6v4h3v8"/>',
  taza: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3"/>',
  copa: '<path d="M6 4h12l-6 8-6-8zM12 12v8M8 20h8"/>',
  carrito: '<path d="M3 4h2l2.5 11h10L20 8H6.5"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
  cruz: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M12 8v8M8 12h8"/>',
  bandera: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
};
document.documentElement.classList.add('js');
const sprite = Object.entries(ICONOS)
  .map(([nombre, trazo]) => `<symbol id="i-${nombre}" viewBox="0 0 24 24">${trazo}</symbol>`).join('');
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${sprite}</svg>`);

// Año en el pie de página
const tx = (es, en) => (typeof IDIOMA !== 'undefined' ? IDIOMA.tx(es, en) : es);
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

// Aparición suave al hacer scroll (se desactiva sola con "reducir movimiento" vía CSS)
const revelables = document.querySelectorAll('.revelar');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  revelables.forEach((el) => obs.observe(el));
} else {
  revelables.forEach((el) => el.classList.add('visible'));
}

// Visor de galería: clic en una foto para verla en grande, flechas para navegar
const visor = document.getElementById('visor');
if (visor && visor.showModal) {
  const imgVisor = visor.querySelector('img');
  const pie = visor.querySelector('.visor-pie');
  let fotos = [];
  let actual = 0;
  let origen = null;
  const mostrar = (i) => {
    actual = (i + fotos.length) % fotos.length;
    const img = fotos[actual];
    imgVisor.src = img.dataset.full || img.currentSrc || img.src;
    imgVisor.alt = img.alt;
    pie.textContent = `${img.alt} · ${actual + 1} ${tx('de', 'of')} ${fotos.length}`;
  };
  document.querySelectorAll('[data-galeria]').forEach((galeria) => {
    galeria.querySelectorAll('.foto-btn').forEach((btn) => btn.addEventListener('click', () => {
      // Solo las fotos visibles (respeta la pestaña elegida)
      fotos = [...galeria.querySelectorAll('figure:not([hidden]) .foto-btn img')];
      origen = btn; mostrar(fotos.indexOf(btn.querySelector('img'))); visor.showModal();
    }));
  });
  visor.querySelector('.visor-cerrar').addEventListener('click', () => visor.close());
  visor.querySelector('.visor-prev').addEventListener('click', () => mostrar(actual - 1));
  visor.querySelector('.visor-next').addEventListener('click', () => mostrar(actual + 1));
  visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
    if (e.key === 'ArrowRight') mostrar(actual + 1);
  });
  visor.addEventListener('close', () => origen && origen.focus());
}

// Datos configurables: WhatsApp, precio y calificación (se vuelve a pintar al cambiar de idioma)
const pintarDatos = () => {
  const c = CASA_PARDO;
  if (c.whatsapp) {
    const url = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(c.mensajeWhatsapp)}`;
    document.querySelectorAll('[data-whatsapp]').forEach((a) => { a.href = url; a.hidden = false; });
    document.querySelectorAll('[data-whatsapp-texto]').forEach((el) => { el.hidden = false; });
  }
  if (c.calificacion) {
    const resenas = c.numeroResenas ? ` · ${c.numeroResenas} ${tx('reseñas', 'reviews')}` : '';
    document.querySelectorAll('[data-calificacion]').forEach((el) => {
      el.hidden = false;
      el.innerHTML = el.classList.contains('calificacion')
        ? `★ ${c.calificacion}<small>${tx('en Airbnb', 'on Airbnb')}${resenas}</small>`
        : `★ ${c.calificacion} ${tx('en Airbnb', 'on Airbnb')}${resenas}`;
    });
    document.querySelectorAll('[data-calificacion-corta]').forEach((el) => { el.textContent = `★ ${c.calificacion}${resenas}`; });
  }
  // Reservar directo y ¿Preguntas?: WhatsApp si está configurado; si no, Instagram / preguntas frecuentes
  const wa = c.whatsapp ? `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(c.mensajeWhatsapp)}` : '';
  document.querySelectorAll('[data-directo]').forEach((a) => { if (wa) a.href = wa; });
  document.querySelectorAll('[data-directo-nota]').forEach((el) => {
    el.textContent = wa ? tx('Escríbenos por WhatsApp', 'Message us on WhatsApp') : tx('Escríbenos por Instagram', 'Message us on Instagram');
  });
  document.querySelectorAll('[data-preguntas]').forEach((a) => {
    if (wa) { a.href = wa; a.target = '_blank'; a.rel = 'noopener'; }
  });
  if (c.correo) {
    document.querySelectorAll('[data-correo]').forEach((a) => { a.href = `mailto:${c.correo}`; });
    document.querySelectorAll('[data-correo-texto]').forEach((el) => { el.textContent = c.correo; });
    document.querySelectorAll('[data-correo-item]').forEach((el) => { el.hidden = false; });
  }
  const cont = document.querySelector('[data-resenas]');
  if (cont && c.resenas.length && !cont.children.length) {
    const esc = (t) => String(t).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
    cont.innerHTML = c.resenas.map((r) => `<figure class="resena"><p class="estrellas" aria-label="${r.estrellas || 5} de 5">${'★'.repeat(r.estrellas || 5)}</p><blockquote>“${esc(r.texto)}”</blockquote><figcaption>${esc(r.nombre)}${r.detalle ? ' · ' + esc(r.detalle) : ''}</figcaption></figure>`).join('');
    const vacio = document.querySelector('[data-resenas-vacio]'); if (vacio) vacio.hidden = true;
    // Con reseñas, se muestran la sección y su enlace en el menú
    const sec = document.getElementById('resenas'); if (sec) sec.hidden = false;
    document.querySelectorAll('[data-nav-resenas]').forEach((a) => { a.hidden = false; });
  }
  if (c.precioDesde) {
    document.querySelectorAll('[data-precio]').forEach((el) => { el.textContent = tx(`Desde ${c.precioDesde} / noche`, `From ${c.precioDesde} / night`); });
  }
};
pintarDatos();
document.addEventListener('idioma', pintarDatos);

// Barra de reserva fija: aparece al pasar la portada (solo en celular, por CSS)
const barra = document.querySelector('.barra-reserva');
const hero = document.querySelector('.hero');
const botonWa = document.querySelector('.preguntas-flotante');
if (barra && hero && 'IntersectionObserver' in window) {
  document.body.classList.add('con-barra');
  new IntersectionObserver(([e]) => {
    const mostrar = !e.isIntersecting;
    barra.classList.toggle('visible', mostrar);
    barra.setAttribute('aria-hidden', String(!mostrar));
    barra.querySelector('a').tabIndex = mostrar ? 0 : -1;
    if (botonWa) botonWa.classList.toggle('subir', mostrar);
  }).observe(hero);
}

// Galería por ambientes: pestañas que filtran las fotos
document.querySelectorAll('[data-filtrable]').forEach((galeria) => {
  const pestanas = [...document.querySelectorAll('.pestana')];
  const figuras = [...galeria.querySelectorAll('figure')];
  const nota = galeria.parentElement.querySelector('.galeria-nota');
  let filtroActual = 'destacadas';
  const filtrar = (cat) => {
    filtroActual = cat;
    let n = 0;
    figuras.forEach((f) => {
      const ok = f.dataset.cat.split(' ').includes(cat);
      f.hidden = !ok; f.classList.remove('grande');
      if (ok && n++ === 0) f.classList.add('grande');
    });
    pestanas.forEach((p) => p.setAttribute('aria-selected', String(p.dataset.filtro === cat)));
    if (nota) nota.textContent = tx(`${n} fotos · toca una para verla en grande`, `${n} photos · tap one to see it larger`);
  };
  pestanas.forEach((p) => p.addEventListener('click', () => filtrar(p.dataset.filtro)));
  // Las tarjetas de ambientes abren la galería en su pestaña
  document.querySelectorAll('[data-ir-filtro]').forEach((a) => a.addEventListener('click', () => filtrar(a.dataset.irFiltro)));
  // Flechas del teclado para moverse entre pestañas
  pestanas.forEach((p, i) => p.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const sig = pestanas[(i + d + pestanas.length) % pestanas.length];
    sig.focus(); filtrar(sig.dataset.filtro);
  }));
  filtrar('destacadas');
  document.addEventListener('idioma', () => filtrar(filtroActual));
});

// Reserva: el buscador y la solicitud llevan a Airbnb con las fechas (o a WhatsApp si está configurado)
(() => {
  const hoy = new Date();
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const fechaLarga = (v) => new Date(v + 'T12:00:00').toLocaleDateString(tx('es-PE', 'en-US'), { day: 'numeric', month: 'long' });
  document.querySelectorAll('[data-reserva]').forEach((form) => {
    const llegada = form.elements.llegada;
    const salida = form.elements.salida;
    const error = form.querySelector('.buscador-error');
    llegada.min = iso(hoy);
    salida.min = iso(new Date(hoy.getTime() + 864e5));
    llegada.addEventListener('change', () => {
      if (!llegada.value) return;
      const siguiente = iso(new Date(new Date(llegada.value + 'T12:00:00').getTime() + 864e5));
      salida.min = siguiente;
      if (!salida.value || salida.value <= llegada.value) salida.value = siguiente;
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (salida.value <= llegada.value) {
        error.textContent = tx('La salida debe ser después de la llegada.', 'Checkout must be after check-in.');
        error.hidden = false; salida.focus(); return;
      }
      error.hidden = true;
      const n = form.elements.huespedes.value;
      if (form.hasAttribute('data-solicitud') && CASA_PARDO.whatsapp) {
        const nombre = form.elements.nombre.value.trim();
        const comentario = form.elements.comentario.value.trim();
        const texto = tx(
          `Hola, soy ${nombre || 'un huésped interesado'}. Quisiera reservar Casa Pardo Miraflores del ${fechaLarga(llegada.value)} al ${fechaLarga(salida.value)} para ${n} ${n === '1' ? 'huésped' : 'huéspedes'}.`,
          `Hi, I'm ${nombre || 'interested in staying'}. I would like to book Casa Pardo Miraflores from ${fechaLarga(llegada.value)} to ${fechaLarga(salida.value)} for ${n} ${n === '1' ? 'guest' : 'guests'}.`,
        ) + (comentario ? ` ${comentario}` : '');
        window.open(`https://wa.me/${CASA_PARDO.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
        return;
      }
      const url = `${CASA_PARDO.airbnb}?check_in=${llegada.value}&check_out=${salida.value}&adults=${n}`;
      window.open(url, '_blank', 'noopener');
    });
  });
  // Con WhatsApp configurado, la solicitud se envía por WhatsApp
  const textosSolicitud = () => {
    const boton = document.querySelector('[data-solicitud-boton]');
    const nota = document.querySelector('[data-solicitud-nota]');
    if (CASA_PARDO.whatsapp) {
      if (boton) boton.textContent = tx('Enviar solicitud por WhatsApp', 'Send request via WhatsApp');
      if (nota) nota.textContent = tx('Te respondemos en menos de una hora. La reserva se confirma y se paga por Airbnb.', 'We reply in under an hour. Bookings are confirmed and paid through Airbnb.');
    } else {
      if (boton) boton.textContent = tx('Ver disponibilidad en Airbnb', 'Check availability on Airbnb');
      if (nota) nota.textContent = tx('Te llevamos a nuestro anuncio de Airbnb con tus fechas listas.', 'We take you to our Airbnb listing with your dates filled in.');
    }
  };
  textosSolicitud();
  document.addEventListener('idioma', textosSolicitud);
})();

// Idioma: botones ES | EN (las traducciones están en i18n.js)
if (typeof IDIOMA !== 'undefined') {
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    IDIOMA.aplicar(b.dataset.lang);
    const url = new URL(location.href);
    url.searchParams.set('lang', b.dataset.lang);
    history.replaceState(null, '', url);
  }));
  IDIOMA.aplicar(IDIOMA.inicial());
}
