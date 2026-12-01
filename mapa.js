// ================================================================
// Casa Pardo · Mapa de alrededores (Leaflet + OpenStreetMap)
// Coordenadas tomadas de OpenStreetMap. Los minutos son aproximados
// (distancia en línea recta + 30 %, caminando a 80 m por minuto).
// Para agregar un lugar: copia una línea de LUGARES y cambia sus datos.
// ================================================================
(() => {
  const contenedor = document.getElementById('mapa');
  if (!contenedor || typeof L === 'undefined') return;
  const tx = (es, en) => (typeof IDIOMA !== 'undefined' ? IDIOMA.tx(es, en) : es);

  // Ubicación aproximada de Av. José Pardo 669 (entre Av. Grau y Calle Bolognesi)
  const CASA = [-12.11925, -77.0352];
  const RADIO_15_MIN = 1200; // metros

  const CATEGORIAS = {
    comer:   { es: 'Comer y café', en: 'Food & coffee', icono: 'cocina' },
    parques: { es: 'Parques y malecón', en: 'Parks & oceanfront', icono: 'arbol' },
    diario:  { es: 'Día a día', en: 'Everyday', icono: 'bolsa' },
    cultura: { es: 'Cultura', en: 'Culture', icono: 'columna' },
  };

  const LUGARES = [
    { cat: 'comer', nombre: 'Ohashi Maki', min: 2, pos: [-12.1202525, -77.0351317] },
    { cat: 'comer', nombre: 'Starbucks', min: 6, pos: [-12.1193035, -77.0317667] },
    { cat: 'comer', nombre: 'Costazul Seafood', min: 7, pos: [-12.1201945, -77.0388087] },
    { cat: 'comer', nombre: 'Mercado San Ramón', min: 7, pos: [-12.1213715, -77.0318142] },
    { cat: 'comer', nombre: 'Panchita', min: 8, pos: [-12.1177556, -77.0312013] },
    { cat: 'comer', nombre: 'La Cabrera', min: 10, pos: [-12.1168255, -77.0299869] },
    { cat: 'parques', nombre: 'Parque Kennedy', en: 'Kennedy Park', min: 10, pos: [-12.1217806, -77.0304221] },
    { cat: 'parques', nombre: 'Parque Raimondi', en: 'Raimondi Park', min: 11, pos: [-12.1245086, -77.0381724] },
    { cat: 'parques', nombre: 'Malecón Cisneros', en: 'Cisneros oceanfront', min: 11, pos: [-12.1222570, -77.0405229] },
    { cat: 'parques', nombre: 'Faro La Marina', en: 'La Marina Lighthouse', min: 12, pos: [-12.1236743, -77.0401520] },
    { cat: 'parques', nombre: 'Parque del Amor', en: 'Love Park', min: 14, pos: [-12.1267365, -77.0365127] },
    { cat: 'cultura', nombre: 'Huaca Pucllana', min: 14, pos: [-12.1114871, -77.0339531] },
    { cat: 'diario', nombre: 'Smart Fit', min: 1, pos: [-12.1184982, -77.0350561] },
    { cat: 'diario', nombre: 'Inkafarma', min: 10, pos: [-12.1193433, -77.0296634] },
    { cat: 'diario', nombre: 'Plaza Vea', min: 16, pos: [-12.1120901, -77.0295413] },
    { cat: 'diario', nombre: 'Wong Óvalo Gutiérrez', min: 16, pos: [-12.1101493, -77.0361679] },
  ];

  const metros = (a, b) => {
    const R = 6371000, r = Math.PI / 180;
    const dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
    return Math.round((2 * R * Math.asin(Math.sqrt(h))) / 50) * 50; // redondeado a 50 m
  };
  const distanciaTexto = (m) => (m >= 1000 ? `${(m / 1000).toFixed(1).replace('.', tx(',', '.'))} km` : `${m} m`);

  const icono = (nombre, clase) => L.divIcon({
    className: `pin ${clase}`,
    html: `<svg class="icono" aria-hidden="true"><use href="#i-${nombre}"/></svg>`,
    iconSize: clase === 'pin-casa' ? [48, 48] : [34, 34],
    iconAnchor: clase === 'pin-casa' ? [24, 24] : [17, 17],
    popupAnchor: [0, -18],
  });

  const mapa = L.map(contenedor, {
    center: CASA,
    zoom: 15,
    scrollWheelZoom: false,      // no atrapa el scroll de la página
    dragging: !L.Browser.mobile, // en celular se mueve con los botones +/−
    tap: false,
  });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(mapa);

  // Radio de 15 minutos caminando
  const radio = L.circle(CASA, {
    radius: RADIO_15_MIN, color: '#8A7865', weight: 1.5, dashArray: '6 6',
    fillColor: '#8A7865', fillOpacity: 0.07, interactive: false,
  }).addTo(mapa);
  mapa.fitBounds(radio.getBounds(), { padding: [8, 8] });

  // El edificio
  const casa = L.marker(CASA, { icon: icono('casa', 'pin-casa'), zIndexOffset: 1000, keyboard: true, title: 'Casa Pardo' }).addTo(mapa);

  const capas = {};
  const marcadores = LUGARES.map((l) => {
    const m = L.marker(l.pos, { icon: icono(CATEGORIAS[l.cat].icono, `pin-${l.cat}`), title: l.nombre, keyboard: true });
    (capas[l.cat] = capas[l.cat] || L.layerGroup().addTo(mapa)).addLayer(m);
    return { l, m };
  });

  // Textos (se vuelven a pintar al cambiar de idioma)
  const lista = document.getElementById('mapa-lista');
  const filtros = document.getElementById('mapa-filtros');
  let filtro = 'todos';

  const pintar = () => {
    casa.bindPopup(`<strong>Casa Pardo</strong><br>Av. José Pardo 669`);
    marcadores.forEach(({ l, m }) => {
      const nombre = l.en ? tx(l.nombre, l.en) : l.nombre;
      m.bindPopup(`<strong>${nombre}</strong><br>${tx(`A ${l.min} min a pie`, `${l.min} min walk`)}`);
    });
    if (filtros) {
      // Leyenda por sector, al estilo del brochure: ícono, nombre, cuántos lugares y desde cuántos minutos
      filtros.innerHTML = Object.entries(CATEGORIAS).map(([k, c]) => {
        const del = LUGARES.filter((l) => l.cat === k);
        const desde = Math.min(...del.map((l) => l.min));
        const sub = tx(`${del.length} ${del.length === 1 ? 'lugar' : 'lugares'} · desde ${desde} min`, `${del.length} ${del.length === 1 ? 'place' : 'places'} · from ${desde} min`);
        return `<button type="button" class="leyenda-item" data-mapa-filtro="${k}" aria-pressed="${k === filtro}">
          <span class="leyenda-icono"><svg class="icono" aria-hidden="true"><use href="#i-${c.icono}"/></svg></span>
          <span class="leyenda-texto"><strong>${tx(c.es, c.en)}</strong><small>${sub}</small></span></button>`;
      }).join('');
    }
    if (lista) {
      if (filtro === 'todos') {
        lista.innerHTML = `<p class="mapa-ayuda">${tx('Toca un sector para ver sus lugares en el mapa.', 'Tap a category to see its places on the map.')}</p>`;
      } else {
        const elegidos = marcadores.filter(({ l }) => l.cat === filtro).sort((x, y) => x.l.min - y.l.min);
        lista.innerHTML = `<ul>${elegidos.map(({ l }) => `<li><button type="button" data-lugar="${LUGARES.indexOf(l)}">
          <svg class="icono" aria-hidden="true"><use href="#i-${CATEGORIAS[l.cat].icono}"/></svg>
          <span class="lugar-nombre">${l.en ? tx(l.nombre, l.en) : l.nombre}</span>
          <span class="lugar-dist">${distanciaTexto(metros(CASA, l.pos))}</span>
          <span class="min">${l.min} min</span></button></li>`).join('')}</ul>
          <button type="button" class="mapa-ver-todo" data-mapa-filtro="todos">${tx('Ver todos los sectores', 'Show all categories')}</button>`;
      }
    }
  };

  const filtrar = (k) => {
    filtro = k;
    Object.entries(capas).forEach(([cat, capa]) => {
      if (k === 'todos' || k === cat) capa.addTo(mapa); else mapa.removeLayer(capa);
    });
    pintar();
  };

  document.addEventListener('click', (e) => {
    const f = e.target.closest('[data-mapa-filtro]');
    if (f) { const k = f.dataset.mapaFiltro; filtrar(k !== 'todos' && k === filtro ? 'todos' : k); return; }
    const b = e.target.closest('[data-lugar]');
    if (b) {
      const { l, m } = marcadores[Number(b.dataset.lugar)];
      if (filtro !== 'todos' && filtro !== l.cat) filtrar('todos');
      mapa.setView(l.pos, 16);
      m.openPopup();
    }
  });

  pintar();
  document.addEventListener('idioma', pintar);
})();
