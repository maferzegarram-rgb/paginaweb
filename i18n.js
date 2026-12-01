// ================================================================
// Casa Pardo · Traducción al inglés
// Cada línea es  'texto en español': 'texto en inglés'.
// Si cambias un texto en index.html, cambia aquí también su clave
// (el texto en español debe coincidir exactamente). Lo que no esté
// en esta lista simplemente se queda en español.
// ================================================================
const TRADUCCIONES = {
  // Navegación y generales
  'Casa Pardo 669 · Departamento en Miraflores, Lima': 'Casa Pardo 669 · Apartment in Miraflores, Lima',
  'Saltar al contenido': 'Skip to content',
  'Menú': 'Menu',
  'El departamento': 'The apartment',
  'El edificio': 'The building',
  'Ubicación': 'Location',
  'Tu Miraflores': 'Your Miraflores',
  'Reseñas': 'Reviews',
  'Reservar': 'Book',
  'Casa Pardo Miraflores, inicio': 'Casa Pardo Miraflores, home',
  'Principal': 'Main',
  'Instagram de Casa Pardo': 'Casa Pardo on Instagram',
  'TikTok de Casa Pardo': 'Casa Pardo on TikTok',
  'Cambiar idioma': 'Change language',
  'Ver en español': 'View in Spanish',
  'Ver en inglés': 'View in English',

  // Portada
  'Tu hogar en el corazón de Miraflores': 'Your home in the heart of Miraflores',
  'Un departamento sereno y luminoso, con aire acondicionado portátil en los cuartos, balcón privado y piscina en la azotea con vista al mar. Todo pensado para que llegues y te sientas en casa.':
    'A calm, bright apartment with portable air conditioning in the bedrooms, a private balcony and a rooftop pool with ocean views. Everything designed so you arrive and feel at home.',
  'Reserva ahora': 'Book now',
  'Ver fotos': 'See photos',
  'Sala luminosa de Casa Pardo con sofá crema y ventanal hacia Miraflores': 'Bright living room at Casa Pardo with a cream sofa and large window over Miraflores',
  'Departamento de 2 dormitorios en Av. José Pardo 669, Miraflores, con aire acondicionado portátil en los cuartos, balcón privado, piscina en la azotea con vista al mar, gimnasio y coworking.':
    '2-bedroom apartment at Av. José Pardo 669, Miraflores, with portable air conditioning in the bedrooms, private balcony, rooftop pool with ocean views, gym and coworking.',

  // Buscador
  'Llegada': 'Check-in',
  'Salida': 'Checkout',
  'Huéspedes': 'Guests',
  '1 huésped': '1 guest',
  '2 huéspedes': '2 guests',
  '3 huéspedes': '3 guests',
  '4 huéspedes': '4 guests',
  'Ver disponibilidad': 'Check availability',

  // Franja
  'Datos del departamento': 'Apartment details',
  '2 dormitorios': '2 bedrooms',
  '2 baños': '2 bathrooms',
  'Aire acondicionado': 'Air conditioning',
  'Balcón privado': 'Private balcony',

  // El departamento
  'Dormitorio 1': 'Bedroom 1',
  'Dormitorio 2': 'Bedroom 2',
  'Cama queen': 'Queen bed',
  'Cama king': 'King bed',
  'Sala': 'Living room',
  'Sofá amplio y Smart TV': 'Large sofa and Smart TV',
  'Cocina y comedor': 'Kitchen and dining',
  'Cocina equipada y mesa para 4': 'Equipped kitchen and table for 4',
  'Un espacio sereno en tonos crema y madera, con luz natural y vista a la ciudad. La sala tiene sofá amplio, Smart TV y una pared de listones con luz cálida para las noches. El comedor se abre a la cocina, equipada con horno, cocina a gas, refrigeradora y todo lo necesario para cocinar como en casa.':
    'A calm space in cream and wood tones, with natural light and city views. The living room has a large sofa, a Smart TV and a slatted wall with warm lighting for the evenings. The dining area opens onto the kitchen, equipped with an oven, gas stove, fridge and everything you need to cook as you would at home.',
  'Los dormitorios tienen almohadas y mantas adicionales, cortinas opacas y espacio para guardar tu ropa. Dos baños completos con agua caliente, secadora de pelo, champú, acondicionador y jabón. Además, balcón privado, zona de trabajo y lavaseca. Ideal para familias, parejas o amigos que buscan tranquilidad sin alejarse de todo.':
    'The bedrooms have extra pillows and blankets, blackout curtains and space for your clothes. Two full bathrooms with hot water, hair dryer, shampoo, conditioner and soap. Plus a private balcony, workspace and washer-dryer. Ideal for families, couples or friends looking for calm without being far from everything.',
  'Dormitorios': 'Bedrooms',
  'Dormitorio 1 con cama queen y dormitorio 2 (principal) con cama king': 'Bedroom 1 with a queen bed and bedroom 2 (main) with a king bed',
  'Baños': 'Bathrooms',
  '2 completos, con secadora de pelo y artículos de aseo': '2 full bathrooms, with hair dryer and toiletries',
  'Clima': 'Climate',
  'Aire acondicionado portátil en los cuartos. Pronto, equipos nuevos con calefacción.': 'Portable air conditioning in the bedrooms. New units with heating coming soon.',
  'Ambientes': 'Spaces',
  'Sala-comedor, cocina equipada y balcón privado': 'Living and dining room, equipped kitchen and private balcony',
  'Lavandería': 'Laundry',
  'Clóset de lavado con lavaseca': 'Laundry closet with washer-dryer',
  'Capacidad': 'Capacity',
  'Hasta 4 huéspedes': 'Up to 4 guests',
  'Autónoma, con cerradura inteligente': 'Self check-in with a smart lock',
  'Seguridad': 'Security',
  'Seguridad 24 horas y cámara de vigilancia afuera del departamento': '24-hour security and a security camera outside the apartment',
  'Edificio': 'Building',
  'Diseñado por Reusche + Reyna Atelier': 'Designed by Reusche + Reyna Atelier',
  'A 12 minutos a pie del Parque Kennedy': 'A 12-minute walk from Kennedy Park',
  'Confort': 'Comfort',
  'Aire acondicionado portátil en los cuartos': 'Portable air conditioning in the bedrooms',

  // Galería
  'Recorrido por ambientes': 'Photo tour',
  'Filtrar fotos por ambiente': 'Filter photos by space',
  'Destacadas': 'Highlights',
  'Balcón': 'Balcony',
  'Casa Pardo en video': 'Casa Pardo on video',
  'Video del recorrido próximamente': 'Video tour coming soon',
  'Mientras tanto, míranos en TikTok': 'In the meantime, watch us on TikTok',
  'Sala con sofá crema, pared de listones y ventanal hacia Miraflores': 'Living room with cream sofa, slatted wall and window over Miraflores',
  'Sala con la pared de listones iluminada en luz cálida': 'Living room with the slatted wall in warm light',
  'Vista amplia de la sala y el ventanal': 'Wide view of the living room and window',
  'Sala con Smart TV y luz cálida': 'Living room with Smart TV and warm light',
  'Sala-comedor junto a la cocina equipada': 'Dining area next to the equipped kitchen',
  'Cocina con cafetera, licuadora, hervidor y copas': 'Kitchen with coffee maker, blender, kettle and glasses',
  'Cocina y sala-comedor con vista a la ciudad': 'Kitchen and dining area with city views',
  'Comedor para cuatro personas': 'Dining table for four',
  'Detalle de bienvenida en la mesa del comedor': 'Welcome detail on the dining table',
  'Dormitorio 1 con cama queen y cabecera tapizada': 'Bedroom 1 with a queen bed and upholstered headboard',
  'Dormitorio 1: cama queen con toallas y cojines tierra': 'Bedroom 1: queen bed with towels and earth-tone cushions',
  'Dormitorio 1 con televisor': 'Bedroom 1 with TV',
  'Aire acondicionado en el dormitorio 1': 'Air conditioning in bedroom 1',
  'Dormitorio 2 con cama king': 'Bedroom 2 with a king bed',
  'Dormitorio 2: cama king con mesas de noche': 'Bedroom 2: king bed with nightstands',
  'Dormitorio 2 con aire acondicionado': 'Bedroom 2 with air conditioning',
  'Baño 1 con espejo iluminado': 'Bathroom 1 with lit mirror',
  'Ducha con mampara de vidrio': 'Shower with glass screen',
  'Lavamanos con espejo de luz LED': 'Sink with LED mirror',
  'Baño 2': 'Bathroom 2',
  'Baño 2 con espejo iluminado y plantas': 'Bathroom 2 with lit mirror and plants',
  'Coworking del edificio': 'Building coworking space',
  'Coworking con sillones y mesa de trabajo': 'Coworking space with armchairs and work table',
  'Sala de reuniones del coworking': 'Coworking meeting room',
  'Vista desde el balcón al atardecer': 'View from the balcony at sunset',
  'Vista de la Av. José Pardo desde el balcón': 'View of Av. José Pardo from the balcony',
  'Piscina en la azotea al atardecer': 'Rooftop pool at sunset',
  'Piscina de la azotea durante el día': 'Rooftop pool during the day',
  'Camastros junto a la piscina': 'Loungers by the pool',
  'Piscina con vista a la ciudad': 'Pool with city views',
  'Piscina iluminada de noche': 'Pool lit up at night',
  'Zona de picnic con césped y sofá': 'Picnic area with lawn and sofa',
  'Vista al mar desde el último piso': 'Ocean view from the top floor',
  'Zona de parrilla con mesa compartida': 'Grill area with shared table',
  'Jardín interno con iluminación cálida': 'Inner garden with warm lighting',
  'Lobby del edificio': 'Building lobby',
  'Ingreso del edificio': 'Building entrance',
  'Zona de picnic con plantas': 'Picnic area with plants',
  'Gimnasio del edificio': 'Building gym',
  'Equipamiento del gimnasio': 'Gym equipment',
  'Clóset de lavado con lavaseca ': 'Laundry closet with washer-dryer',
  'Área de lavado con lavaseca': 'Laundry area with washer-dryer',

  // Servicios
  'Servicios': 'Amenities',
  'Aire acondicionado portátil': 'Portable air conditioning',
  'Wifi': 'Wi-Fi',
  'Zona de trabajo': 'Workspace',
  'Cocina equipada': 'Equipped kitchen',
  'Comedor': 'Dining area',
  'Lavaseca': 'Washer-dryer',
  'Área de limpieza': 'Cleaning area',
  'Llegada autónoma': 'Self check-in',
  'Piscina': 'Pool',
  'Parrilla': 'Grill',
  'Gimnasio': 'Gym',
  'Seguridad 24 horas': '24-hour security',
  'Piscina en la azotea con vista a la ciudad': 'Rooftop pool with city views',

  // El edificio
  'Un edificio nuevo, diseñado por el estudio Reusche + Reyna Atelier, con áreas comunes en el primer y el último piso: espacios para nadar, entrenar, trabajar o simplemente mirar el atardecer sobre el mar.':
    'A new building designed by the studio Reusche + Reyna Atelier, with shared spaces on the ground and top floors: places to swim, work out, work or simply watch the sunset over the ocean.',
  'Coworking': 'Coworking',
  'Camas': 'Beds',
  'Dormitorio 1: queen · Dormitorio 2 (principal): king': 'Bedroom 1: queen · Bedroom 2 (main): king',
  '2 completos': '2 full bathrooms',
  'Áreas comunes en el primer y el último piso: espacios para nadar, entrenar, trabajar o simplemente mirar el atardecer sobre el mar.': 'Shared spaces on the ground and top floors: places to swim, work out, work or simply watch the sunset over the ocean.',
  'El último piso también tiene lavandería. Algunas áreas se usan con reserva previa, según las normas del edificio: te ayudamos a reservarlas para tus fechas.': 'The top floor also has a laundry room. Some spaces require advance booking under building rules: we will help you reserve them for your dates.',
  'Respondemos en menos de una hora.': 'We reply in under an hour.',
  'En la azotea, con vista al mar y atardeceres de postal.': 'On the rooftop, with ocean views and postcard sunsets.',
  'Mesas amplias y buena conexión para trabajar a distancia.': 'Large tables and a good connection for remote work.',
  'Césped, sofás y sombra para pasar la tarde.': 'Lawn, sofas and shade to spend the afternoon.',
  'Cocina y mesa compartida para una buena parrillada.': 'Kitchen and shared table for a great barbecue.',
  'Equipado para que no pierdas tu rutina.': 'Equipped so you can keep up your routine.',
  'Un respiro verde con iluminación cálida.': 'A green retreat with warm lighting.',
  'Bancas al aire libre para leer o conversar.': 'Outdoor benches to read or chat.',
  'Ingreso con seguridad las 24 horas.': 'Entrance with 24-hour security.',
  '¿Listo para reservar?': 'Ready to book?',
  'Elige la opción que prefieras.': 'Choose the option you prefer.',
  'Reservar en Airbnb': 'Book on Airbnb',
  'Reservar directo': 'Book direct',
  'Pago seguro con la protección de Airbnb': 'Secure payment with Airbnb protection',
  '¿Preguntas?': 'Questions?',
  'Un edificio pensado para vivir Miraflores': 'A building designed for living Miraflores',
  'Render del edificio': 'Building rendering',
  'Render de la fachada del edificio sobre la Av. José Pardo, Miraflores': 'Rendering of the building facade on Av. José Pardo, Miraflores',
  'Zona de picnic': 'Picnic area',
  'Zona de parrilla': 'Grill area',
  'Jardín interno': 'Inner garden',
  'Terraza común': 'Shared terrace',
  'Lobby': 'Lobby',
  'Primer piso': 'Ground floor',
  'Último piso': 'Top floor',
  'Piscina con vista al mar': 'Pool with ocean views',
  'Con reserva': 'Booking required',
  'Algunas áreas comunes se usan con reserva previa, según las normas del edificio. Escríbenos y te ayudamos a reservarlas para tus fechas.':
    'Some shared spaces require advance booking, according to building rules. Message us and we will help you reserve them for your dates.',
  'Piscina en la azotea al atardecer, con vista al mar': 'Rooftop pool at sunset, with ocean views',
  'Zona de picnic con césped, sofá y cojines': 'Picnic area with lawn, sofa and cushions',
  'Zona de parrilla con cocina y mesa compartida': 'Grill area with kitchen and shared table',
  'Terraza común con bancas': 'Shared terrace with benches',

  // Ubicación
  'Miraflores, Lima': 'Miraflores, Lima',
  'Sobre una de las avenidas más arboladas de Miraflores, a unos 10 minutos a pie del Parque Kennedy y cerca de la costa, de cafés, restaurantes y tiendas.':
    'On one of the most tree-lined avenues in Miraflores, about a 10-minute walk from Kennedy Park and close to the coast, cafés, restaurants and shops.',
  'Parque Kennedy, a unos 10 minutos a pie': 'Kennedy Park, about a 10-minute walk',
  'Malecón Cisneros y Parque del Amor': 'Malecón Cisneros and Love Park',
  'Faro de la Marina': 'La Marina Lighthouse',
  'Cómo llegar': 'Get directions',
  'En una de las avenidas más arboladas de Miraflores, a un paso de todo lo que necesitas en tu día a día: cafés, buenos restaurantes, parques y el malecón para caminar al atardecer.': 'On one of the most tree-lined avenues in Miraflores, steps from everything you need day to day: cafés, great restaurants, parks and the oceanfront for a sunset walk.',
  'El círculo marca 1 km a la redonda. Los minutos son la ruta real a pie; datos del mapa: OpenStreetMap.': 'The circle marks a 1 km radius. Minutes are the actual walking route; map data: OpenStreetMap.',
  'Mapa de Casa Pardo y lugares cercanos': 'Map of Casa Pardo and nearby places',
  'Av. José Pardo 669, en una de las avenidas más arboladas de Miraflores: cafés, parques y el malecón a una caminata.': 'Av. José Pardo 669, on one of the most tree-lined avenues in Miraflores: cafés, parks and the oceanfront within walking distance.',
  'Gimnasio Smart Fit': 'Smart Fit gym',
  'Malecón Cisneros': 'Cisneros oceanfront',
  'El círculo marca lo que tienes a 15 minutos caminando.': 'The circle shows everything within a 15-minute walk.',
  'Tiempos aproximados caminando. Datos del mapa: OpenStreetMap.': 'Approximate walking times. Map data: OpenStreetMap.',
  'Filtrar lugares del mapa': 'Filter places on the map',
  'Mapa de Casa Pardo y lugares a 15 minutos caminando': 'Map of Casa Pardo and places within a 15-minute walk',
  'Mapa: Av. José Pardo 669, Miraflores': 'Map: Av. José Pardo 669, Miraflores',

  // Tu Miraflores
  'Todo a una caminata: cafés, buenos restaurantes, supermercado, gimnasio y el malecón. Estos son algunos favoritos alrededor de Av. José Pardo.':
    'Everything within walking distance: cafés, great restaurants, a supermarket, a gym and the oceanfront. Here are some favorites around Av. José Pardo.',
  'Para comer': 'To eat',
  'Café y algo dulce': 'Coffee and sweets',
  'Para la noche': 'At night',
  'El día a día': 'Everyday',
  'Supermercado Vivanda': 'Vivanda supermarket',
  'Mercado San Ramón': 'San Ramón market',
  'Farmacias y bancos': 'Pharmacies and banks',
  'Para pasear': 'To explore',
  'Parque Kennedy': 'Kennedy Park',
  'Parque del Amor': 'Love Park',

  // Llegada y normas
  'Llegada y normas de la casa': 'Arrival and house rules',
  'Tu llegada': 'Your arrival',
  'Check-in': 'Check-in',
  'desde las 3:00 p. m.': 'from 3:00 p.m.',
  'con cerradura inteligente: entras a tu hora, sin esperar a nadie.': 'with a smart lock: arrive whenever you like, no waiting.',
  'Antes de tu viaje te enviamos las instrucciones de llegada y la clave del wifi.': 'Before your trip we send you arrival instructions and the Wi-Fi password.',
  'El edificio cuenta con seguridad las 24 horas.': 'The building has 24-hour security.',
  'Hay una cámara de vigilancia afuera del departamento, en el ingreso. Dentro del departamento no hay cámaras.': 'There is a security camera outside the apartment, at the entrance. There are no cameras inside the apartment.',
  'Para cuidar la casa': 'Caring for the home',
  'Prohibido fumar.': 'No smoking.',
  'No se admiten mascotas.': 'No pets.',
  'No se permiten visitas sin autorización.': 'No visitors without prior approval.',
  'Horas de silencio de 11:00 p. m. a 7:00 a. m.': 'Quiet hours from 11:00 p.m. to 7:00 a.m.',
  'Cuida el departamento: los objetos dañados o perdidos pueden generar un cobro por reparación o reposición.': 'Please take care of the apartment: damaged or lost items may be charged for repair or replacement.',
  'No se permite fumar dentro del departamento.': 'No smoking inside the apartment.',
  'No se permiten fiestas ni eventos.': 'No parties or events.',
  'Silencio desde las 10:00 p. m. para respetar a los vecinos.': 'Quiet hours from 10:00 p.m. out of respect for neighbors.',
  'Las áreas comunes se usan según el horario del edificio.': 'Shared spaces follow the building’s opening hours.',

  // Anfitriones y reseñas
  'Tus anfitriones': 'Your hosts',
  'Venimos de la arquitectura, y se nota en los detalles: cada espacio de Casa Pardo está pensado para que descanses, trabajes y disfrutes Miraflores como en casa.':
    'We come from architecture, and it shows in the details: every space at Casa Pardo is designed so you can rest, work and enjoy Miraflores as if you were at home.',
  'Índice de respuesta': 'Response rate',
  'Tiempo de respuesta': 'Response time',
  'Seguridad en el edificio': 'Building security',
  'Nuevo': 'New',
  'Sé de los primeros en hospedarte': 'Be one of our first guests',
  'Nuestro anuncio es nuevo en Airbnb y aún no tiene reseñas.': 'Our listing is new on Airbnb and has no reviews yet.',
  'Sé de los primeros en hospedarte y contarnos tu experiencia. Cada reseña aparecerá aquí.': 'Be one of our first guests and tell us about your stay. Every review will appear here.',

  // Reserva y contacto
  'Reserva y contacto': 'Booking and contact',
  'Tu estadía en Miraflores empieza aquí': 'Your stay in Miraflores starts here',
  'Atención cercana': 'Personal attention',
  'Respondemos en menos de una hora y te ayudamos a planear tu estadía.': 'We reply in under an hour and help you plan your stay.',
  'Cerradura inteligente: entras a tu hora, sin esperar a nadie.': 'Smart lock: arrive whenever you like, no waiting.',
  'Reserva segura': 'Secure booking',
  'Pagas a través de Airbnb, con su protección para huéspedes.': 'You pay through Airbnb, with its guest protection.',
  'Correo': 'Email',
  'Solicitud de reserva': 'Booking request',
  'Nombre': 'Name',
  'Tu nombre': 'Your name',
  'Comentario': 'Comments',
  '¿Alguna petición especial?': 'Any special requests?',
  'Ver disponibilidad en Airbnb': 'Check availability on Airbnb',
  'Te llevamos a nuestro anuncio de Airbnb con tus fechas listas.': 'We take you to our Airbnb listing with your dates filled in.',
  'Enviar solicitud por WhatsApp': 'Send request via WhatsApp',
  'Te respondemos en menos de una hora. La reserva se confirma y se paga por Airbnb.': 'We reply in under an hour. Bookings are confirmed and paid through Airbnb.',
  'Escríbenos por WhatsApp': 'Message us on WhatsApp',

  // Preguntas frecuentes
  'Preguntas frecuentes': 'Frequently asked questions',
  '¿Cómo es la llegada?': 'How does check-in work?',
  'El check-in es desde las 3:00 p. m. y la llegada es autónoma, con cerradura inteligente. Antes de tu viaje te enviamos las instrucciones. El horario de salida lo ves en tu reserva de Airbnb.':
    'Check-in is from 3:00 p.m. and it is self check-in with a smart lock. We send you the instructions before your trip. You can see the checkout time in your Airbnb booking.',
  '¿Cómo reservo?': 'How do I book?',
  'Con el botón "Reserva ahora", que te lleva a nuestro anuncio en Airbnb. Ahí ves la disponibilidad y el precio de tus fechas.':
    'With the "Book now" button, which takes you to our Airbnb listing. There you can see availability and prices for your dates.',
  '¿El departamento tiene aire acondicionado?': 'Does the apartment have air conditioning?',
  'Sí, los dos dormitorios tienen aire acondicionado portátil. Muy pronto instalaremos equipos nuevos, más potentes y con calefacción para el invierno limeño.':
    'Yes, both bedrooms have portable air conditioning. Very soon we will install new, more powerful units with heating for the Lima winter.',
  '¿Puedo usar la piscina, la parrilla y el gimnasio?': 'Can I use the pool, grill and gym?',
  'Sí. Las áreas comunes del edificio están disponibles para los huéspedes, según el horario y las normas del edificio.':
    'Yes. The building’s shared spaces are available to guests, according to the building’s hours and rules.',
  '¿Hay estacionamiento?': 'Is there parking?',
  'Consúltanos antes de reservar y te confirmamos la disponibilidad.': 'Ask us before booking and we will confirm availability.',

  // Pie y visor
  'Av. José Pardo 669, Miraflores · Lima, Perú': 'Av. José Pardo 669, Miraflores · Lima, Peru',
  'Reserva en Airbnb': 'Book on Airbnb',
  'Galería de fotos': 'Photo gallery',
  'Cerrar': 'Close',
  'Foto anterior': 'Previous photo',
  'Foto siguiente': 'Next photo',
};

// ---------------------------------------------------------------
// Mecanismo de cambio de idioma
// ---------------------------------------------------------------
const IDIOMA = (() => {
  const originales = new Map();   // nodo de texto -> texto original en español
  const ATRIBUTOS = ['alt', 'placeholder', 'aria-label', 'title'];
  const limpiar = (t) => t.replace(/\s+/g, ' ').trim();
  let actual = 'es';

  const inicial = () => {
    const param = new URLSearchParams(location.search).get('lang');
    if (param === 'en' || param === 'es') return param;
    try { const g = localStorage.getItem('casapardo-idioma'); if (g === 'en' || g === 'es') return g; } catch (e) { /* sin almacenamiento */ }
    return 'es';
  };

  const traducirTexto = (nodo, lang) => {
    if (!originales.has(nodo)) originales.set(nodo, nodo.nodeValue);
    const base = originales.get(nodo);
    const clave = limpiar(base);
    nodo.nodeValue = lang === 'en' && TRADUCCIONES[clave] ? base.replace(base.trim(), TRADUCCIONES[clave]) : base;
  };

  const aplicar = (lang) => {
    actual = lang;
    document.documentElement.lang = lang;
    const recorrido = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && !n.parentElement.closest('script, style, svg, [data-dinamico]') && n.nodeValue.trim()
        ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    let n; while ((n = recorrido.nextNode())) traducirTexto(n, lang);
    document.querySelectorAll(ATRIBUTOS.map((a) => `[${a}]`).join(',')).forEach((el) => {
      ATRIBUTOS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        const k = `es${a.replace(/-./g, (m) => m[1].toUpperCase())}`;
        if (!(k in el.dataset)) el.dataset[k] = el.getAttribute(a);
        const base = el.dataset[k];
        el.setAttribute(a, lang === 'en' && TRADUCCIONES[limpiar(base)] ? TRADUCCIONES[limpiar(base)] : base);
      });
    });
    // Título de la pestaña y descripción
    if (!document.documentElement.dataset.esTitle) document.documentElement.dataset.esTitle = document.title;
    const t = document.documentElement.dataset.esTitle;
    document.title = lang === 'en' && TRADUCCIONES[t] ? TRADUCCIONES[t] : t;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      if (!meta.dataset.es) meta.dataset.es = meta.content;
      meta.content = lang === 'en' && TRADUCCIONES[meta.dataset.es] ? TRADUCCIONES[meta.dataset.es] : meta.dataset.es;
    }
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('casapardo-idioma', lang); } catch (e) { /* sin almacenamiento */ }
    document.dispatchEvent(new CustomEvent('idioma', { detail: lang }));
  };

  return {
    get actual() { return actual; },
    inicial,
    aplicar,
    // Para textos que arma script.js: tx('texto en español', 'text in English')
    tx: (es, en) => (actual === 'en' ? en : es),
  };
})();
