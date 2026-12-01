// ================================================================
// Casa Pardo · Mapa de alrededores (Leaflet + OpenStreetMap)
// Coordenadas tomadas de OpenStreetMap. Los minutos y metros son la ruta
// real a pie calculada con el servicio de rutas de OpenStreetMap (OSRM).
// Para agregar un lugar: copia una línea de LUGARES y cambia sus datos.
// ================================================================
(() => {
  const contenedor = document.getElementById('mapa');
  if (!contenedor || typeof L === 'undefined') return;
  const tx = (es, en) => (typeof IDIOMA !== 'undefined' ? IDIOMA.tx(es, en) : es);

  // Ubicación aproximada de Av. José Pardo 669 (entre Av. Grau y Calle Bolognesi)
  const CASA = [-12.11925, -77.0352];
  const RADIO = 1000; // metros: 1 km a la redonda

  // Sectores (tomados del brochure, solo los útiles para un huésped)
  const CATEGORIAS = {
    restaurantes:  { es: 'Restaurantes', en: 'Restaurants', icono: 'cubiertos' },
    cafes:         { es: 'Cafés', en: 'Cafés', icono: 'taza' },
    bares:         { es: 'Bares', en: 'Bars', icono: 'copa' },
    supermercados: { es: 'Supermercados', en: 'Supermarkets', icono: 'carrito' },
    salud:         { es: 'Salud y deporte', en: 'Health & fitness', icono: 'cruz' },
    parques:       { es: 'Parques y malecón', en: 'Parks & oceanfront', icono: 'arbol' },
    cultura:       { es: 'Cultura', en: 'Culture', icono: 'columna' },
    embajadas:     { es: 'Embajadas', en: 'Embassies', icono: 'bandera' },
  };

  // Lugares reales (OpenStreetMap). min y m = ruta real a pie desde Casa Pardo (OSRM, perfil peatonal)
  const LUGARES = [
    { cat: 'restaurantes', nombre: "Ohashi Maki", min: 3, m: 202, pos: [-12.1202525, -77.0351317] },
    { cat: 'restaurantes', nombre: "Costazul Seafood", min: 8, m: 522, pos: [-12.1201945, -77.0388087] },
    { cat: 'restaurantes', nombre: "Mercado San Ramón", min: 9, m: 627, pos: [-12.1213715, -77.0318142] },
    { cat: 'restaurantes', nombre: "Panchita", min: 8, m: 570, pos: [-12.1177556, -77.0312013] },
    { cat: 'restaurantes', nombre: "La Cabrera", min: 11, m: 815, pos: [-12.1168255, -77.0299869] },
    { cat: 'cafes', nombre: "Delizia Café", min: 3, m: 218, pos: [-12.1203632, -77.0352776] },
    { cat: 'cafes', nombre: "Los Silencios Café & Vinilos", min: 6, m: 417, pos: [-12.1204476, -77.0328108] },
    { cat: 'cafes', nombre: "Latte Bakery", min: 8, m: 526, pos: [-12.1172069, -77.0380171] },
    { cat: 'cafes', nombre: "Les Gourmands", min: 8, m: 529, pos: [-12.1220099, -77.032931] },
    { cat: 'cafes', nombre: "Havanna", min: 9, m: 635, pos: [-12.122799, -77.0323338] },
    { cat: 'cafes', nombre: "Starbucks", min: 6, m: 395, pos: [-12.1193035, -77.0317667] },
    { cat: 'bares', nombre: "La Destilería", min: 6, m: 420, pos: [-12.120678, -77.0329121] },
    { cat: 'bares', nombre: "El Bar de San Ramon", min: 9, m: 662, pos: [-12.1215317, -77.0318279] },
    { cat: 'bares', nombre: "The Old Pub", min: 9, m: 657, pos: [-12.1216472, -77.0318899] },
    { cat: 'bares', nombre: "Nazca Pisco Lounge", min: 10, m: 678, pos: [-12.1216614, -77.0317018] },
    { cat: 'bares', nombre: "Molly's Irish Pub", min: 10, m: 719, pos: [-12.1220875, -77.0317197] },
    { cat: 'supermercados', nombre: "Wong", min: 9, m: 646, pos: [-12.1228117, -77.0322008] },
    { cat: 'supermercados', nombre: "Metro", min: 15, m: 1049, pos: [-12.1231623, -77.0298724] },
    { cat: 'supermercados', nombre: "Tottus", min: 14, m: 997, pos: [-12.1119591, -77.0372658] },
    { cat: 'supermercados', nombre: "Vivanda", min: 17, m: 1203, pos: [-12.1243749, -77.0280731] },
    { cat: 'salud', nombre: "Boticas y Salud", min: 2, m: 75, pos: [-12.1188928, -77.0346497] },
    { cat: 'salud', nombre: "Mifarma", min: 8, m: 561, pos: [-12.1189036, -77.0302265] },
    { cat: 'salud', nombre: "Clínica Delgado", min: 13, m: 907, pos: [-12.1131102, -77.0330522] },
    { cat: 'salud', nombre: "Clínica Good Hope", min: 12, m: 870, pos: [-12.1257669, -77.0346483] },
    { cat: 'salud', nombre: "Smart Fit", min: 2, m: 116, pos: [-12.1184982, -77.0350561] },
    { cat: 'parques', nombre: "Parque Kennedy", en: "Kennedy Park", min: 12, m: 828, pos: [-12.1217806, -77.0304221] },
    { cat: 'parques', nombre: "Parque Raimondi", en: "Raimondi Park", min: 13, m: 928, pos: [-12.1245086, -77.0381724] },
    { cat: 'parques', nombre: "Malecón Cisneros", en: "Cisneros oceanfront", min: 14, m: 976, pos: [-12.122257, -77.0405229] },
    { cat: 'parques', nombre: "Faro La Marina", en: "La Marina Lighthouse", min: 15, m: 1070, pos: [-12.1236743, -77.040152] },
    { cat: 'parques', nombre: "Parque del Amor", en: "Love Park", min: 15, m: 1101, pos: [-12.1267365, -77.0365127] },
    { cat: 'cultura', nombre: "Huaca Pucllana", min: 22, m: 1496, pos: [-12.1114871, -77.0339531] },
    { cat: 'cultura', nombre: "ChocoMuseo", min: 6, m: 378, pos: [-12.1208705, -77.0333873] },
    { cat: 'embajadas', nombre: "Embajada de Canadá", en: "Embassy of Canada", min: 4, m: 254, pos: [-12.1207917, -77.0361072] },
    { cat: 'embajadas', nombre: "Embajada de Brasil", en: "Embassy of Brazil", min: 6, m: 426, pos: [-12.1184466, -77.0375931] },
    { cat: 'embajadas', nombre: "Embajada de Bélgica", en: "Embassy of Belgium", min: 13, m: 947, pos: [-12.1135764, -77.032169] },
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
    radius: RADIO, color: '#8A7865', weight: 1.5, dashArray: '6 6',
    fillColor: '#8A7865', fillOpacity: 0.07, interactive: false,
  }).addTo(mapa);
  // Encuadre: el círculo y todos los lugares
  mapa.fitBounds(L.latLngBounds([...LUGARES.map((l) => l.pos), ...[radio.getBounds().getNorthWest(), radio.getBounds().getSouthEast()]]), { padding: [16, 16] });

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
          <span class="lugar-dist">${distanciaTexto(l.m)}</span>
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
