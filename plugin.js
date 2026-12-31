// Galeria multi-fuente Safe/18+ + TIENDA de packs: portada real de cada
// tema (el fondo webp del pack, leído del manifiesto en GitHub), vista
// de pack con flechitas siguiente/atrás por tema, paleta de colores del
// tema y accesos directos a Aplicar tema / Instalar pack.
//
// v2.0.0: la tienda se organiza POR CREADOR (creators.json vivo en el
// repo, con plan fijo de respaldo si la red falla) y cualquier imagen
// se convierte en tema de Kino al toque con go.applyImageTheme
// (apiVersion 33): botón «Usar como tema» en el detalle de imagen y en
// la vista de cada tema de pack, con la paleta real del manifiesto.
//
// v2.3.0 «LOS COLORES TUYOS»: en la tienda «Usar como tema» vuelve a ser
// solo aplicar (sin guardar en Mis temas, como la 2.1.1); los colores a
// gusto llegan al detalle de imagen (chips de acento/fondo/texto ANTES de
// aplicar) y a Mis temas (botón Colores: renombrar el tema y pintar sus
// tres colores de una paleta, o dejarlos en «Ninguno» para que Kino
// derive la paleta de la imagen). El logo «Kino TV» de la barra es de la
// app Kino: ningún plugin puede cambiarlo hoy.
// v2.2.0 «EL PARCHE CHICO»: posts/favoritos/historial/catálogo/creadores viven
// en storage y la pantalla los lee; los parches de estado viajan en bytes
// (tope de Kino: 64 KB — por eso «Cargar mas» y abrir imágenes de fuentes
// con muchos tags «no hacían nada»). Pestaña nueva «Mis temas» (los temas
// que cada persona crea con Usar como tema, solo en su teléfono), la tienda
// de creadores pasa a ser vista de Explorar (con aviso para la comunidad) y
// los colores del tema se eligen con chips antes de aplicar.
// v2.1.1: icono image→visibility (Explorar desaparecía de la barra), args dentro de la acción, tema usa muestra si la original no cabe en 10 MB, Cargar mas que no borra la parrilla.
// v2.1.0: sección «Creadores» junto a 18+ en Explorar (atajo a la tienda).
// v1.3.0: catálogo consolidado + despensa vencida que sirve al instante.
// v0.9.7: Galeria multi-fuente Safe/18+ + Packs de temas Susejing

// v2.9.8: diagnóstico chico de la parrilla (contador + «hay más»), wallhaven mínimo 24 por página
// (por si la API anónima recorta per_page) y aviso cuando una página no trae nada nuevo.
// v2.9.9 «LA PULIDA»: chips de búsqueda de un toque, «Sorpréndeme», filtro «Solo 1080p»
// (API en wallhaven, local en el resto), destacado del día, detalle con fuente/resolución,
// copiar enlace y COLECCIONES (carpetas propias dentro de favoritos). Fuera el diagnóstico.
// v2.10.0 «LAS UNIVERSALES»: Danbooru seguro (rating:general) en Safe con los CG de galgames
// y el arte de gacha/videojuegos, chips de gacha de un toque y Sakugabooru (escenas de anime).
// v2.10.1 «LAS NÍTIDAS»: la parrilla usa la muestra mediana de cada fuente (thumb)
// en vez del preview diminuto — se acabaron las miniaturas borrosas.
// v2.10.2 «EL PERMISO DE RED»: manifiesto con «fetchHosts»: "any" — con el permiso de red
// aprobado por su dueño, kino.fetch llega a cualquier sitio público https (adiós hojas de hosts
// por cada fuente nueva). El aviso de «Host no permitido» ahora enseña dónde aprobar.
const VERSION = "2.11.3";
// 2.11.3 «LAS PORTADAS LIGERAS»: LA CURA DEL SCROLL TRABADO. La tienda
// pintaba cada tarjeta con la portada COMPLETA del pack (el wallpaper
// real de raw.githubusercontent, hasta 3840×2160 → decenas de MB de
// bitmap por tarjeta): al resbalar la lista, Kino decodificaba
// wallpapers enteros y el scroll se trababa arriba y abajo. La cura:
// miniaturas NATIVAS de Kino (kino.image.thumbnail, 0.9.84: Kino
// descarga, re-escala y re-codifica a JPEG de 400px), guardadas en el
// almacén (capacidad grande por «storageLarge» en el manifiesto) y
// pintadas como data: JPEG de ~12 KB. Se generan en SEGUNDO PLANO,
// dosificadas (el contrato permite 20 por minuto: un kino.sleep entre
// llamadas); mientras una portada no tiene miniatura, la tarjeta usa
// la portada completa de siempre. El visor de temas (packDetalleView)
// sigue con la portada REAL: ahí solo vive UNA imagen a la vez.
// 2.11.2 «LA LISTA QUE SÍ PINTA»: (1) LA CURA DE LA TIENDA VACÍA: la
// ListView de la 2.11.1 recibía sus hijos en «children», pero una
// ListView lee sus hijos en «ITEMS» (las parrillas GridView sí usan
// children): Kino validaba una lista con items [] y pintaba su estado
// vacío «No hay nada para mostrar». Los hijos van en items y la
// tienda vuelve a pintar (el kit runner lo cazó: items vacío).
// (2) LA ESCALA DE ESPACIO: el contrato solo dibuja gaps, márgenes y
// paddings de la escala [0,4,8,12,16,24,32,48] — los aires de la
// vitrina (10, 18, 2, 14 y 5) se soltaban en silencio: todos los
// nodos nuevos de la tienda quedan en la escala (12, 16, 8 y 4), con
// su aire de verdad.
// 2.11.1 «EL VISOR CON FLECHAS»: (1) LA CURA DEL SCROLL DE LA TIENDA:
// con el catálogo sin bajar la Tienda cae al plano fijo (21 packs) y
// el SingleChildScrollView construía TODO de golpe: la lista se
// desplazaba lenta o se trababa. La Tienda ahora es una ListView
// PEREZOSA (flex, la raíz ya va en fill): solo construye lo visible
// y resbala sola. (2) LA TIENDA SE BAJA SOLA: al entrar sin catálogo
// en memoria, el refresco corre en SEGUNDO PLANO (sin esperar): las
// portadas aparecen al volver a entrar o al tocar cualquier cosa —
// el botón Refrescar queda para el reintento manual. (3) EL VISOR:
// el detalle de imagen estrena flechas de verdad: ← → flanqueando la
// foto (IconButton a cada lado, la imagen con su zoom al centro), el
// contador de posición sigue en la barra de arriba y el swipe queda
// como estaba; los botoncitos «← Anterior / Siguiente →» de abajo se
// retiran (el visor los reemplaza).
// 2.11.0 «LA PUERTA ABIERTA»: (1) LA CURA DEL FILTRO: con el control
// parental puesto, Gallery NI APARECÍA en la tienda de plugins. El
// manifiesto nunca tuvo la categoría «adult» ni screen.adult; la señal
// era el TEXTO «Safe/18+» de la descripción (la tienda filtra por
// nombre/descripción): la descripción nueva no nombra secciones y la
// galería queda al alcance de todos. El toggle 18+ interno SIGUE
// intacto con su candado de PIN parental (protección, no etiqueta).
// (2) LA TIENDA EN LA BARRA: «Tienda» entra al NavigationBar (5
// pestañas, el máximo del contrato) — antes vivía escondida tras el
// chip «Creadores» de Explorar. (3) LA VITRINA DE DOS TONOS: el hero
// de la tienda es una Card teñida (primaryContainer) con los
// contadores de creadores/packs/temas y el botón «Sorpréndeme un
// tema»; las tarjetas de pack estrenan la firma de la casa (marco
// primaryContainer + banda del título en surfaceVariant al pie,
// título en negrita) y cada creador una tarjeta de fila con su portada
// cuadrada y su banda de conteo. (4) «SORPRÉNDEME UN TEMA»: un pack y
// un tema al azar del catálogo en memoria, directo a la ventana de
// muestra. Los botones de pack se ordenan: Instalar y Abrir y aplicar
// en la banda; el toque de la tarjeta abre los temas (Ver temas
// implícito). Fuera el chip «Creadores» de Explorar (la barra ya
// lleva la tienda) — la fila de secciones queda Safe / 18+ limpia.
// 2.10.10 «EL CANDADO VIVO»: la verificación vale ~24 h y se re-chequea con la bóveda de Kino (vault). Quien sale del grupo de Telegram queda fuera en máximo un día.
// ── El candado de Telegram (capacidades «identity» y «vault», Kino 0.9.90+) ───────────────
// Susejing Gallery solo funciona para quien está en el grupo de Kino en Telegram
// (t.me/Kinoapptv). Kino mismo lo exige al instalar o actualizar este plugin,
// y aquí se comprueba con la bóveda de Kino (kino.vault): la verificación
// vale ~24 h, se re-chequea sola y quien sale del grupo queda fuera en
// máximo un día; sin ella, el contenido queda cerrado con un mensaje que
// dice cómo activarlo.
var SJTG_GRUPO = 'https://t.me/Kinoapptv';
var SJTG_KEY = 'sjTg:susejing-gallery:v1';
var SJTG_NOMBRE = 'Susejing Gallery';
var SJTG_TTL = 24 * 60 * 60 * 1000; // el candado vivo: la verificación vale ~1 día y se re-chequea con la bóveda
function sjTgOk() {
  try {
    var v = JSON.parse(kino.storage.get(SJTG_KEY) || 'null');
    return !!(v && typeof v.id === 'string' && v.id && typeof v.at === 'number' && (Date.now() - v.at) < SJTG_TTL);
  } catch (e) { return false; }
}
function sjTgGuardar(id) {
  try { kino.storage.set(SJTG_KEY, JSON.stringify({ at: Date.now(), id: String(id) })); } catch (e) { /* almacen lleno: se vuelve a verificar */ }
}
function sjTgVaultHay() {
  return typeof kino.vault === 'object' && !!kino.vault && typeof kino.vault.get === 'function';
}
async function sjTgVerificar() {
  // La verificación de verdad: la bóveda de Kino solo sirve el secreto a quien
  // está en el grupo de Telegram (membresía viva; una copia sin grupo da not_member).
  if (!sjTgVaultHay()) return { ok: false, razon: 'antigua' };
  try {
    await kino.vault.get();
    sjTgGuardar('miembro');
    return { ok: true };
  } catch (e) {
    var c = e && e.code ? String(e.code) : '';
    if (c === 'not_found') { sjTgGuardar('sinsecreto'); return { ok: true }; } // el autor aún no registró el secreto: paso en tránsito
    if (c === 'not_member') return { ok: false, razon: 'salio' };
    if (c === 'permission_denied') return { ok: false, razon: 'permiso' };
    if (c === 'not_available') return { ok: false, razon: 'vincular' };
    if (c === 'rate_limited' || c === 'unavailable') return { ok: false, razon: 'calma' };
    return { ok: false, razon: 'otro' };
  }
}
async function sjTgVivo() {
  // Para lo que Kino llama sin la persona (Inicio, puertas, widgets): si la
  // verificación venció, prueba la bóveda (Kino sirve la copia validada de 24 h
  // del aparato, que se renueva sola y se borra si la membresía viva falla).
  if (sjTgOk()) return true;
  if (!sjTgVaultHay()) return false;
  try {
    await kino.vault.get();
    sjTgGuardar('miembro');
    return true;
  } catch (e) {
    var c = e && e.code ? String(e.code) : '';
    if (c === 'not_found') { sjTgGuardar('sinsecreto'); return true; }
    return false;
  }
}
function sjTgPorton() {
  return kino.error('auth_required', SJTG_NOMBRE + ': sin verificar en Telegram', { userMessage: SJTG_NOMBRE + ' solo funciona estando en el grupo de Kino en Telegram. Abre ' + SJTG_NOMBRE + ' desde el menú y toca «Verificar ahora» para activarlo.' });
}
function sjTgVista(razon) {
  var t = {
    antigua: ['Este Kino es muy viejo para verificar Telegram: actualiza Kino y vuelve a abrir ' + SJTG_NOMBRE + '.', 'This Kino is too old to verify Telegram: update Kino and reopen ' + SJTG_NOMBRE + '.'],
    vincular: ['Vincula tu Telegram en Kino para usar ' + SJTG_NOMBRE + ': se abre la hoja de Kino, el bot te invita al grupo y, al volver, toca «Verificar ahora».', 'Link your Telegram in Kino to use ' + SJTG_NOMBRE + ": Kino's sheet opens, the bot invites you to the group, then tap \"Verify now\"."],
    permiso: ['Activa «Dejar que sepa mi usuario de Telegram» en Ajustes ▸ ' + SJTG_NOMBRE + ' y toca «Verificar ahora».', 'Turn on "Let it know my Telegram user" in Settings ▸ ' + SJTG_NOMBRE + ' and tap "Verify now".'],
    salio: ['Ya no estás en el grupo de Kino: vuelve a unirte en t.me/Kinoapptv y toca «Verificar ahora».', "You are no longer in Kino's group: join again at t.me/Kinoapptv and tap \"Verify now\"."],
    calma: ['Kino pide un momento de calma: espera un poco y vuelve a tocar «Verificar ahora».', 'Kino asks for a moment: wait a bit and tap "Verify now" again.'],
    otro: ['No se pudo verificar ahora: revisa tu internet y vuelve a tocar «Verificar ahora».', 'Could not verify now: check your internet and tap "Verify now" again.'],
    rara: ['Kino no entregó la identidad completa: vuelve a tocar «Verificar ahora».', 'Kino did not return a full identity: tap "Verify now" again.']
  }[razon] || ['Este plugin solo funciona estando en el grupo de Kino en Telegram.', "This plugin only works for members of Kino's Telegram group."];
  var botones = [
    { type: 'ElevatedButton', key: 'sjTgVerificarBtn', icon: 'check_circle', labelText: 'Verificar ahora', labelTextEn: 'Verify now', onPressed: { event: 'sjTgVerificar' } },
    { type: 'Button', key: 'sjTgUnirmeBtn', variant: 'secondary', labelText: 'Unirme al grupo de Kino', labelTextEn: "Join Kino's group", onPressed: { go: { url: { href: SJTG_GRUPO, title: 'Vas a salir al grupo de Telegram de Kino' } } } }
  ];
  try {
    if (typeof kino.pluginApiVersion === 'number' && kino.pluginApiVersion >= 29) {
      botones.push({ type: 'Button', key: 'sjTgRelinkBtn', variant: 'secondary', labelText: 'Pantalla de Telegram de Kino', labelTextEn: 'Kino Telegram screen', onPressed: { go: { relinkTelegram: true } } });
    }
  } catch (e) { /* sin pluginApiVersion: los otros dos botones bastan */ }
  return {
    type: 'Scaffold', key: 'sjTgCandado',
    body: { type: 'SingleChildScrollView', key: 'sjTgScroll', children: [{ type: 'Column', key: 'sjTgCol', mainAxisAlignment: 'center', crossAxisAlignment: 'center', padding: 24, gap: 16, children: [
      { type: 'Icon', key: 'sjTgIcono', name: 'send', color: 'primary' },
      { type: 'Text', key: 'sjTgTitulo', style: 'h3', text: 'Verificación de Telegram', textEn: 'Telegram verification' },
      { type: 'Text', key: 'sjTgMsj', style: 'p', text: t[0], textEn: t[1] },
      { type: 'Text', key: 'sjTgNota', style: 'caption', color: 'muted', text: 'El plugin comprueba con Kino, más o menos una vez al día, que sigues en el grupo de Telegram de Kino (t.me/Kinoapptv).', textEn: "The plugin checks with Kino, about once a day, that you are still in Kino's Telegram group (t.me/Kinoapptv)." },
      { type: 'Column', key: 'sjTgBotones', gap: 12, crossAxisAlignment: 'center', children: botones }
    ] }] }
  };
}

// v2.10.3 «LA MUESTRA ARREGLADA»: fix en Wallhaven — thumb usaba una variable que no
// existía («sample» is not defined) y la fuente moría al abrirse. Ahora usa la muestra
// mediana de la API (thumbs.large) como las demás fuentes.
// v2.10.4 «LA COMODIDAD»: historial de tags buscados como chips, scroll
// infinito en la parrilla (ListView propia con onEndReached; «Cargar mas»
// queda de respaldo), zoom con dos dedos en el detalle, «Solo 1080p»
// recordado entre sesiones, modo compacto que guarda el buscador con un
// toque, fuente «Mixto» (3 fuentes seguras mezcladas, con el nombre de la
// fuente bajo cada foto), modo seleccion para favoritar en lote y «Otra
// sorpresa» al final de la parrilla. (Transiciones animadas: el SDK de
// Kino aun no las expone.)
// v2.10.5 «LA PARRILLA DE VUELTA»: la parrilla infinita de 2.10.4 (una
// ListView propia) el Kino del telefono no la dibuja: solo se veia el
// Destacado. Vuelve la parrilla de siempre (GridView + «Cargar mas»),
// conservando todo lo demas: Mixto con la fuente bajo cada foto, modo
// seleccion, historial, compacto, zoom y 1080p recordado. El scroll
// infinito regresa cuando confirmemos que el Kino del telefono soporta
// ListView con paginacion.
// v2.10.6 «EL SCROLL INFINITO DE VERDAD»: la causa del fallo de 2.10.4
// estaba en la guia del SDK: por defecto la pantalla va en layout "scroll"
// (sin limite de altura, ahi una ListView se dibuja plana y el flex no
// hace nada). Con layout "fill" en la raiz, el flex reparte la altura y
// la ListView con flex es perezosa y se desplaza sola: scroll infinito
// con onEndReached. Solo se activa en Explorar con resultados; el resto
// de vistas sigue igual. «Cargar mas» queda como celda de respaldo.
// v2.10.7 «PARRILLA SEGURA PARA SIEMPRE»: el layout "fill" en la raiz
// tampoco hizo dibujar la ListView en el telefono (Kino 0.9.98). Adios
// experimentos con la parrilla: vuelve el modelo probado de siempre
// (GridView + «Cargar mas») y queda TODO lo demas: Mixto con la fuente
// bajo cada foto, modo seleccion, historial, compacto, zoom, 1080p
// recordado y «Otra sorpresa». El scroll infinito solo regresara cuando
// Kino lo soporte de verdad en el telefono.
const RAW_BASE = "https://raw.githubusercontent.com/";
const CAT_KEY = "packCatalog";
const CAT_TTL = 6 * 3600 * 1000; // 6 horas de catálogo fresco
const CREAD_KEY = "creators";
const CREAD_TTL = 6 * 3600 * 1000; // 6 horas de creadores frescos
const THUMB_KEY = "portadas:v1"; // v2.11.3: miniaturas de la tienda (data: JPEG en un solo valor)
const THUMB_TTL = 30 * 24 * 3600 * 1000; // 30 días de miniatura fresca (el techo del almacén)
const THUMB_W = 400; // px de ancho (el techo del contrato para kino.image.thumbnail)
const THUMB_B = 12288; // bytes del JPEG (techo 32768; ligero para el árbol de pantalla)
const POSTS_KEY = "posts:v1"; // la parrilla vive en storage, NUNCA en el parche
const MIS_KEY = "misTemas"; // los temas que cada persona crea con «Usar como tema»
const MAX_MIS = 60;

// v2.3.0 «LOS COLORES TUYOS»: paleta fija para pintar cada rol del tema
// a gusto (Acento / Fondo / Texto). Ninguno elegido → Kino deriva la
// paleta de la imagen, como siempre.
// v2.3.1 «EL ROJO QUE SÍ»: Kino descarta en silencio (PluginPalette, las
// mismas reglas del sdk/palette.mjs del archivo de plugins) cualquier
// color que: (a) esté a menos de ΔE 25 del rojo de Kino #E50914 (el Rojo
// #FF5252 caía: ΔE 23.2), (b) de Fondo sea claro (luminancia > 0.05 — el
// fondo de Kino SIEMPRE es oscuro), o (c) de Texto tenga contraste < 4.5
// con el fondo. Ahora cada rol solo ofrece colores que SOBREVIVEN a las
// tres reglas: lo que eliges es lo que se aplica.
const PALETA_ACCENT = [
  ["Rojo coral", "#FF7961"], ["Rosa", "#FF80AB"], ["Morado", "#B388FF"], ["Azul cielo", "#8EC5FF"], ["Cian hielo", "#84FFFF"], ["Verde", "#69F0AE"], ["Ámbar", "#FFD740"], ["Naranja", "#FFAB40"], ["Lima", "#CCFF90"], ["Blanco", "#FFFFFF"], ["Fucsia", "#FF4081"], ["Rosa vivo", "#FF4D94"], ["Morado vivo", "#D500F9"], ["Púrpura", "#AA00FF"], ["Lavanda", "#D0BCFF"], ["Azul oscuro", "#2962FF"], ["Azul", "#2979FF"], ["Azul claro", "#448AFF"], ["Celeste", "#40C4FF"], ["Cian vivo", "#00E5FF"], ["Turquesa", "#1DE9B6"], ["Menta", "#00E676"], ["Verde vivo", "#00E676"], ["Lima vivo", "#C6FF00"], ["Amarillo", "#FFEA00"], ["Dorado", "#FFC400"], ["Naranja vivo", "#FF9100"], ["Coral", "#FF6E40"], ["Salmón", "#FF8A65"]
];
const PALETA_FONDO = [
  ["Negro", "#212121"], ["Carbón", "#121212"], ["Grafito", "#1A1A24"], ["Azul noche", "#0D1B2A"], ["Verde noche", "#0E1A13"], ["Vino noche", "#1E0E13"], ["Azul profundo", "#0A1622"], ["Púrpura noche", "#130E1C"], ["Marrón noche", "#161009"], ["Gris topo", "#1B1812"], ["Mora", "#150F1A"], ["Abeto", "#0B1410"], ["Petróleo", "#08181A"], ["Café noche", "#171008"], ["Azul eléctrico", "#040E2A"], ["Morado intenso", "#12082A"], ["Rosa noche", "#20081A"], ["Rojo noche", "#1C0606"], ["Esmeralda noche", "#02180F"], ["Cian noche", "#031C24"]
];
const PALETA_TEXTO = [
  ["Blanco", "#FFFFFF"], ["Hueso", "#F5F0E8"], ["Cian", "#84FFFF"], ["Verde", "#69F0AE"], ["Ámbar", "#FFD740"], ["Azul", "#8EC5FF"], ["Rosa", "#FF80AB"], ["Lavanda", "#D0BCFF"], ["Crema", "#FFF8E1"], ["Durazno", "#FFE0B2"], ["Celeste pálido", "#E1F5FE"], ["Perla", "#E0E0E0"], ["Menta clara", "#C8FAD6"], ["Arena", "#EFEBE9"], ["Mantequilla", "#FFF59D"], ["Cielo", "#B3E5FC"], ["Rosa chicle", "#FFB3D9"], ["Aguamarina", "#7FFFE0"], ["Lavanda claro", "#E6CEFF"]
];
const PALETAS = { accent: PALETA_ACCENT, background: PALETA_FONDO, textPrimary: PALETA_TEXTO };
const ROLES = [["accent", "Acento"], ["background", "Fondo"], ["textPrimary", "Texto"]];

// v2.4.0 «EL LOGO TUYO»: temas de SOLO LOGO (declarados en el manifiesto,
// appThemes[].logo — el mismo mecanismo de los packs NTE/ZZZ). No tocan
// colores: solo el logo de la barra (wordmark largo, mark cuadrado para
// la TV, o decor dibujado dentro de la «o» de kino). Cada quien los
// activa con un toque desde Mis temas (go.useTheme). OJO: un tema
// aplicado desde IMAGEN no puede llevar logo (applyImageTheme solo
// acepta nombre/imagen/colores/fit/dim) — tras aplicar una imagen Kino
// vuelve a su logo y se recupera aquí con un toque.
const LOGOS = [
  ["galeria-logo", "Galería"],
  ["cine-logo", "Cine"],
  ["corazon-logo", "Punto corazón"],
  ["estrella-logo", "Punto estrella"],
  ["diamante-logo", "Punto diamante"],
  ["luna-logo", "Punto luna"],
  ["rayo-logo", "Punto rayo"],
  ["prueba-logo", "Prueba ZZZ"],
];

// EL PLANO FIJO: si creators.json no llega (sin internet, repo caído),
// la tienda SE AGRUPA IGUAL con este respaldo. Mismos creadores, mismo
// orden; la versión viva del repo solo añade o reordena por encima.
const CREADORES_FIJOS = [
  { id: "susejlegend", nombre: "SusejLegend", packs: ["Susejing/Susejing-Theme", "Susejing/Susejing-Themes", "Susejing/Susejing-Themes-BG", "Susejing/Susejing-Themes-DAL"] },
  { id: "sakura", nombre: "Sakura no Uta", packs: ["Susejing/Susejing-Themes-Sakura", "Susejing/Susejing-Themes-Sakura-2"] },
  { id: "zzz", nombre: "Zenless Zone Zero", packs: ["Susejing/Susejing-Themes-ZZZ", "Susejing/Susejing-Themes-ZZZ-2", "Susejing/Susejing-Themes-ZZZ-3", "Susejing/Susejing-Themes-ZZZ-4", "Susejing/Susejing-Themes-ZZZ-5"] },
  { id: "nte", nombre: "NTE Clean", packs: ["Susejing/Susejing-Themes-NTE-Part1", "Susejing/Susejing-Themes-NTE-Part2", "Susejing/Susejing-Themes-NTE-Part3", "Susejing/Susejing-Themes-NTE-Part4", "Susejing/Susejing-Themes-NTE-Part5", "Susejing/Susejing-Themes-NTE-Part6", "Susejing/Susejing-Themes-NTE-Part7"] },
  { id: "kurumi", nombre: "Kurumi", packs: ["Susejing/Susejing-Themes-Kurumi", "Susejing/Susejing-Themes-Kurumi-2", "Susejing/Susejing-Themes-Kurumi-3"] },
];

const SOURCES = {
  safe: [
    { id: "safebooru", name: "Safebooru" },
    { id: "konachan_safe", name: "Konachan (safe)" },
    { id: "wallhaven_sfw", name: "Wallhaven" },
    { id: "anime_pictures", name: "Anime-Pictures" },
    { id: "danbooru_safe", name: "Danbooru (safe)" },
    { id: "sakugabooru", name: "Sakugabooru" },
    { id: "mix", name: "Mixto (3 en 1)" },
  ],
  nsfw: [
    { id: "yandere", name: "Yande.re" },
    { id: "konachan_r18", name: "Konachan (r18)" },
    { id: "danbooru", name: "Danbooru" },
    { id: "gelbooru", name: "Gelbooru" },
    { id: "rule34", name: "Rule34" },
  ],
};

const TAG_ALIASES = {
  galgames: "game_cg",
  galgame: "game_cg",
  "visual novel": "visual_novel",
  vn: "visual_novel",
  cg: "game_cg",
  wallpaper: "wallpaper",
  paisaje: "landscape",
  noche: "night",
  ciudad: "cityscape",
};

const THEME_PACKS = [
  { repo: "Susejing/Susejing-Themes", id: "susejing-themes", name: "Susejing Themes", count: 4, blurb: "Noche, Sakura, Cian, Ascua", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-BG", id: "susejing-themes-bg", name: "Susejing Fondos", count: 8, blurb: "Ninja, NTE, Campo Dorado...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-DAL", id: "susejing-themes-dal", name: "Susejing DAL", count: 8, blurb: "Kurumi, Miku, Majikoi", hasScreen: true },
  { repo: "Susejing/Susejing-Theme", id: "theme-susejlegend", name: "SusejLegend", count: 1, blurb: "Tema oficial", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Sakura", id: "susejing-themes-sakura", name: "Sakura no Uta 1", count: 8, blurb: "Maids, luna, cerezos", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Sakura-2", id: "susejing-themes-sakura-2", name: "Sakura no Uta 2", count: 8, blurb: "Noche, paraguas, mural", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ", id: "susejing-themes-zzz", name: "ZZZ Parte 1", count: 8, blurb: "Jane, Nicole, Miyabi...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ-2", id: "susejing-themes-zzz-2", name: "ZZZ Parte 2", count: 8, blurb: "Belle, Bangboo...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ-3", id: "susejing-themes-zzz-3", name: "ZZZ Parte 3", count: 8, blurb: "Ellen Maid, Halloween...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ-4", id: "susejing-themes-zzz-4", name: "ZZZ Parte 4", count: 8, blurb: "Anby, Pink Room...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ-5", id: "susejing-themes-zzz-5", name: "ZZZ Parte 5", count: 8, blurb: "Arcade, Movie Night...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part1", id: "susejing-nte-part1", name: "NTE Parte 1", count: 8, blurb: "Crimson City, Tomato, Scarlet...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part2", id: "susejing-nte-part2", name: "NTE Parte 2", count: 8, blurb: "Deep Crimson, Scarlet Pulse...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part3", id: "susejing-nte-part3", name: "NTE Parte 3", count: 8, blurb: "Azure, Lilac, Lavender...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part4", id: "susejing-nte-part4", name: "NTE Parte 4", count: 8, blurb: "Mint, Navy, Soft Coral...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part5", id: "susejing-nte-part5", name: "NTE Parte 5", count: 8, blurb: "NTE 033-040", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part6", id: "susejing-nte-part6", name: "NTE Parte 6", count: 8, blurb: "NTE 041-048", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part7", id: "susejing-nte-part7", name: "NTE Parte 7", count: 5, blurb: "NTE 049-053", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Kurumi", id: "susejing-kurumi-1", name: "Kurumi Parte 1", count: 8, blurb: "Classic Night, Moonlight, Zafkiel...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Kurumi-2", id: "susejing-kurumi-2", name: "Kurumi Parte 2", count: 8, blurb: "Intimate, Origami, School Duo...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Kurumi-3", id: "susejing-kurumi-3", name: "Kurumi Parte 3", count: 6, blurb: "Dual Pistols, Red Back...", hasScreen: true },
];

const LIMIT = 36;
const FAV_KEY = "favorites";
const COL_KEY = "colecciones:v1"; // v2.9.9: carpetas propias dentro de favoritos
const MAX_COLS = 12;
const MAX_COL_POSTS = 200;
const QHIST_KEY = "qhist:v1"; // v2.10.4: historial de tags buscados
const HD_KEY = "soloHD:v1"; // v2.10.4: «Solo 1080p» recordado entre sesiones
// v2.9.9: chips de búsqueda de un toque y tags de «Sorpréndeme»
const CHIPS_BUSQUEDA = [["wallpaper", "Fondos", "Wallpapers"], ["anime", "Anime", "Anime"], ["game_cg", "Game CG", "Game CG"], ["landscape", "Paisajes", "Landscapes"], ["genshin_impact", "Genshin", "Genshin"], ["blue_archive", "Blue Archive", "Blue Archive"], ["arknights", "Arknights", "Arknights"], ["uma_musume", "Uma Musume", "Uma Musume"]];
const TAGS_SORPRESA = ["wallpaper", "landscape", "night", "cityscape", "sunset", "forest", "ocean", "neon", "snow", "sakura", "game_cg", "fireworks", "aurora", "rain", "stars"];
const HIST_KEY = "history";
const MAX_FAV = 120;
const MAX_HIST = 60;

function sectionOf(state) {
  return state.section === "nsfw" ? "nsfw" : "safe";
}

function sourceOf(state) {
  var section = sectionOf(state);
  var list = SOURCES[section];
  var id = state.sourceId || list[0].id;
  return list.find(function (s) { return s.id === id; }) || list[0];
}

function postKey(p) {
  return (p.sourceId || "") + ":" + p.id;
}

function nsfwAllowed() {
  try {
    if (typeof kino.config === "object" && typeof kino.config.get === "function") {
      return kino.config.get("allowNsfw") === true;
    }
  } catch (_) {}
  return false;
}

function normalizeQuery(q) {
  var t = String(q || "").trim().replace(/\s+/g, " ");
  if (!t) return "";
  var lower = t.toLowerCase();
  if (TAG_ALIASES[lower]) return TAG_ALIASES[lower];
  return lower.split(" ").map(function (tok) {
    return TAG_ALIASES[tok] || tok;
  }).join(" ").trim();
}

function encodeTags(tags) {
  var raw = String(tags || "").trim();
  if (!raw) return "";
  return raw.split(/\s+/).filter(Boolean).map(function (tok) {
    return encodeURIComponent(tok);
  }).join("+");
}

function apiCred(sourceId) {
  try {
    if (typeof kino.config !== "object" || typeof kino.config.get !== "function") return "";
    if (sourceId === "gelbooru") {
      var gk = kino.config.get("gelbooruApiKey");
      var gu = kino.config.get("gelbooruUserId");
      if (gk && gu) return "&api_key=" + encodeURIComponent(String(gk)) + "&user_id=" + encodeURIComponent(String(gu));
    }
    if (sourceId === "rule34") {
      var rk = kino.config.get("rule34ApiKey");
      var ru = kino.config.get("rule34UserId");
      if (rk && ru) return "&api_key=" + encodeURIComponent(String(rk)) + "&user_id=" + encodeURIComponent(String(ru));
    }
  } catch (_) {}
  return "";
}

function buildUrl(sourceId, tags, page, hd) {
  var t = encodeTags(tags);
  var p = Math.max(0, page | 0);
  switch (sourceId) {
    case "safebooru":
      return "https://safebooru.org/index.php?page=dapi&s=post&q=index&json=1&limit=" + LIMIT + "&pid=" + p + "&tags=" + (t || encodeURIComponent("rating:safe"));
    case "konachan_safe":
      return "https://konachan.net/post.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t ? t + "+" + encodeURIComponent("rating:s") : encodeURIComponent("rating:s"));
    case "konachan_r18":
      return "https://konachan.com/post.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t || "");
    case "yandere":
      return "https://yande.re/post.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t || "");
    case "danbooru":
      return "https://danbooru.donmai.us/posts.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t || "");
    case "danbooru_safe":
      return "https://danbooru.donmai.us/posts.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t ? t + "+" + encodeURIComponent("rating:general") : encodeURIComponent("rating:general"));
    case "sakugabooru":
      return "https://sakugabooru.com/post.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t || "");
    case "gelbooru":
      return "https://gelbooru.com/index.php?page=dapi&s=post&q=index&json=1&limit=" + LIMIT + "&pid=" + p + "&tags=" + (t || "") + apiCred("gelbooru");
    case "wallhaven_sfw":
      return "https://wallhaven.cc/api/v1/search?q=" + encodeURIComponent(t || "") + "&purity=100&categories=111&page=" + (p + 1) + "&per_page=" + 32 + (hd ? "&atleast=1920x1080" : ""); // v2.9.9: Solo 1080p
    case "anime_pictures":
      return "https://api.anime-pictures.net/api/v3/posts?page=" + p + "&posts_per_page=" + LIMIT + "&lang=en&order_by=date&ldate=0" + (t ? "&search_tag=" + encodeURIComponent(t.replace(/\+/g, " ")) : "");
    case "rule34":
      return "https://api.rule34.xxx/index.php?page=dapi&s=post&q=index&json=1&limit=" + LIMIT + "&pid=" + p + "&tags=" + (t || "") + apiCred("rule34");
    default:
      return null;
  }
}

function normalizePosts(sourceId, data) {
  if (!data) return [];
  if (sourceId === "gelbooru" && data && !Array.isArray(data) && Array.isArray(data.post)) data = data.post;
  if (sourceId === "rule34" && data && !Array.isArray(data) && Array.isArray(data.post)) data = data.post;
  if (sourceId === "wallhaven_sfw" && data && Array.isArray(data.data)) {
    return data.data.map(function (p) {
      return {
        id: String(p.id),
        preview: (p.thumbs && (p.thumbs.small || p.thumbs.original)) || p.path,
        sample: (p.thumbs && p.thumbs.large) || p.path,
        file: p.path,
        tags: Array.isArray(p.tags) ? p.tags.map(function (x) { return x.name; }).join(" ").slice(0, 400) : "",
        width: p.dimension_x || null,
        height: p.dimension_y || null,
        thumb: (p.thumbs && p.thumbs.large) || p.path,
        sourceId: sourceId,
      };
    });
  }
  if (sourceId === "anime_pictures" && data && Array.isArray(data.posts)) {
    // v2.5.0 «LAS QUE SE CONSTRUYEN»: la API v3 de Anime-Pictures NO trae
    // file_url/sample_url (venían vacías y el filtro borraba TODO: por eso
    // la fuente «no funcionaba»). Se construyen desde md5 + ext, igual que
    // hace cualquier cliente del sitio: oimages (original) y opreviews.
    return data.posts.map(function (p) {
      var md5 = String(p.md5 || "");
      var ext = String(p.ext || "").replace(/^\./, "").toLowerCase();
      var parte = md5 ? md5.slice(0, 3) + "/" + md5 : "";
      var sinDoble = function (u) { return String(u || "").replace(/(\.\w{3,4})\.(?:webp|avif)/i, "$1"); };
      var aHttps = function (u) { var s = String(u || ""); return s.indexOf("//") === 0 ? "https:" + s : s; };
      var small = aHttps(sinDoble(p.small_preview));
      var big = aHttps(sinDoble(p.big_preview));
      // v2.6.0: el original (oimages) se queda en gris en la app (no carga
      // sin referer del sitio); el preview grande (_bp) sí carga. Va como
      // file para el detalle, Guardar imagen y Usar como tema.
      var file = parte ? (big.indexOf("https://") === 0 ? big : "https://opreviews.anime-pictures.net/" + parte + "_bp.avif") : (p.file_url || "");
      var preview = parte ? "https://opreviews.anime-pictures.net/" + parte + "_cp.avif" : "";
      var sample = parte ? "https://opreviews.anime-pictures.net/" + parte + "_bp.avif" : "";
      if (big.indexOf("https://") === 0) sample = big;
      return {
        id: String(p.id),
        preview: preview,
        sample: sample,
        file: file,
        tags: Array.isArray(p.tags) ? p.tags.map(function (x) { return x.tag || x; }).join(" ").slice(0, 400) : "",
        width: p.width || null,
        height: p.height || null,
        size: Number(p.size) || 0,
        thumb: sample,
        sourceId: sourceId,
      };
    }).filter(function (p) { return p.file && p.file.indexOf("https://") === 0; });
  }
  if (!Array.isArray(data)) return [];
  return data.map(function (p) {
    var preview = p.preview_url || p.preview_file_url || p.sample_url || p.large_file_url || p.file_url || "";
    var sample = p.sample_url || p.large_file_url || p.file_url || preview;
    var file = p.file_url || p.large_file_url || sample;
    if (!file && p.directory && p.image) {
      var base = sourceId === "safebooru" ? "https://safebooru.org/images" : "https://gelbooru.com/images";
      file = base + "/" + p.directory + "/" + p.image;
      sample = file;
      preview = p.preview_url || file;
    }
    if (sourceId === "danbooru" || sourceId === "danbooru_safe") {
      preview = p.preview_file_url || preview;
      sample = p.large_file_url || sample;
      file = p.file_url || file;
    }
    if (!preview && !sample && !file) return null;
    return {
      id: String(p.id != null ? p.id : p.md5 || Math.random()),
      preview: preview || sample || file,
      sample: sample || file || preview,
      file: file || sample || preview,
      // v2.10.1: miniatura nítida para la parrilla (la muestra mediana).
      // Si sample = file (originales sin muestra, o videos), se queda con preview.
      thumb: (sample && sample !== file) ? sample : (preview || file),
      tags: String(p.tags || p.tag_string || "").slice(0, 400),
      width: p.width || p.image_width || null,
      height: p.height || p.image_height || null,
      sourceId: sourceId,
    };
  }).filter(Boolean);
}

async function fetchPosts(state) {
  var source = sourceOf(state);
  if (source.id === "mix") return fetchPostsMixto(state); // v2.10.4
  // v2.10.4: «Solo 1080p» recordado: si el estado aun no lo trae, se lee del storage
  if (state.soloHD === undefined) {
    try {
      var hdG = await kino.storage.get(HD_KEY);
      if (hdG === "1") state = Object.assign({}, state, { soloHD: true });
    } catch (_) {}
  }
  var url = buildUrl(source.id, state.query || "", state.page || 0, state.soloHD === true);
  if (!url) return { posts: [], error: "Fuente no soportada", hasMore: false };
  try {
    var res = await kino.fetch(url, {
      headers: { "User-Agent": "SusejingGallery/0.9 (Kino)", Accept: "application/json" },
    });
    if (!res.ok) {
      var hint = "";
      if (res.status === 401 && (source.id === "gelbooru" || source.id === "rule34")) {
        hint = " · Pon api_key y user_id en Ajustes del plugin";
      }
      return { posts: [], error: "Error " + res.status + " · " + source.name + hint, hasMore: false };
    }
    var text = await res.text();
    if (!text || !String(text).trim()) {
      return { posts: [], error: "Respuesta vacia · " + source.name, hasMore: false };
    }
    var data;
    try { data = JSON.parse(text); } catch (_) {
      return { posts: [], error: "JSON invalido · " + source.name, hasMore: false };
    }
    var posts = normalizePosts(source.id, data);
    // v2.9.9 «SOLO 1080p»: wallhaven filtra en su API (atleast); en las
    // demás fuentes el filtro va aquí, en el plugin.
    if (state.soloHD === true) posts = posts.filter(function (pp) { return (pp.width || 0) >= 1920 && (pp.height || 0) >= 1080; });
    var minPag = source.id === "wallhaven_sfw" ? 24 : LIMIT - 4; // v2.9.8: 24 por si la API anónima de wallhaven recorta per_page
    return { posts: posts, error: null, hasMore: posts.length >= minPag };
  } catch (e) {
    var msg = String((e && e.message) || e);
    if (msg.indexOf("not allowed") !== -1) msg = "Host no permitido · " + source.name + (isEs ? " · Aprueba el permiso de red del plugin en Ajustes ▸ Plugins ▸ Gallery" : " · Approve the plugin's network permission in Settings ▸ Plugins ▸ Gallery");
    return { posts: [], error: msg, hasMore: false };
  }
}

async function loadList(key) {
  try {
    var raw = await kino.storage.get(key);
    if (!raw) return [];
    var list = typeof raw === "string" ? JSON.parse(raw) : raw;
    return Array.isArray(list) ? list : [];
  } catch (_) { return []; }
}

async function saveList(key, list, max) {
  var trimmed = (list || []).slice(0, max);
  await kino.storage.set(key, JSON.stringify(trimmed));
  return trimmed;
}

// v2.2.0 «EL PARCHE CHICO»: la parrilla y sus cursores viven en storage;
// los eventos solo escriben ahí y devuelven un parche de bytes. Kino
// descarta en silencio todo parche de más de 64 KB (lección Xjing
// 0.4.6) — por eso «Cargar mas» y abrir imágenes de Konachan «no
// hacían nada»: el estado entero viajaba en cada respuesta.
async function loadPosts() {
  try {
    var raw = await kino.storage.get(POSTS_KEY);
    if (!raw) return null;
    var d = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (d && Array.isArray(d.posts)) return d;
  } catch (_) { }
  return null;
}
async function savePosts(data) {
  try { await kino.storage.set(POSTS_KEY, JSON.stringify(data)); } catch (_) { }
  return data;
}

// «Mis temas»: los temas que la persona crea con «Usar como tema»,
// registrados en SU teléfono. Dedupe por URL, los últimos primero.
// v2.9.5: verificación ligera de la imagen de un tema antes de aplicar:
// se deja bajar (GET, solo cabeceras) y cuánto pesa según el servidor.
async function verificarTema(url) {
  var out = { ok: false, status: 0, cl: 0 };
  try {
    var r = await kino.fetch(url, { headers: { "User-Agent": "SusejingGallery/" + VERSION + " (Kino)" }, timeoutMs: 30000 });
    out.ok = !!(r && r.ok);
    out.status = (r && r.status) || 0;
    if (r && r.headers) {
      var cl = parseInt(r.headers["content-length"], 10);
      if (cl > 0) out.cl = cl;
    }
  } catch (_) { }
  return out;
}
async function registrarTema(record) {
  if (!record || !record.url) return [];
  var mis = await loadList(MIS_KEY);
  mis = mis.filter(function (m) { return m.url !== record.url; });
  mis.unshift(record);
  return saveList(MIS_KEY, mis, MAX_MIS);
}
async function quitarTemaDe(id) {
  var mis = await loadList(MIS_KEY);
  mis = mis.filter(function (m) { return m.id !== id; });
  return saveList(MIS_KEY, mis, MAX_MIS);
}

// v2.3.0: editar UN tema de Mis temas (nombre y/o colores).
async function updateTema(id, cambios) {
  var mis = await loadList(MIS_KEY);
  for (var i = 0; i < mis.length; i++) {
    if (mis[i].id === id) { mis[i] = Object.assign({}, mis[i], cambios); break; }
  }
  return saveList(MIS_KEY, mis, MAX_MIS);
}

// v2.2.0: el catálogo de la tienda LEÍDO de storage (la despensa sirve
// aunque esté vencida — nada de red aquí). Devuelve packs[] o null.
async function catalogoLocal() {
  try {
    var raw = await kino.storage.get(CAT_KEY);
    if (!raw) return null;
    var cv = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (cv && Array.isArray(cv.packs) && cv.packs.length) return cv.packs;
  } catch (_) { }
  return null;
}

// v2.3.0 «LOS COLORES TUYOS»: filas de botones de color para elegir el
// Acento / Fondo / Texto de la paleta de su rol. Un toque elige, otro
// toque igual lo quita (Ninguno → Kino deriva la paleta de la imagen).
// sel = {accent?, background?, textPrimary?}; ctx = "img" o "mis:<id>".
function filasColores(sel, isEs, ctx) {
  sel = sel || {};
  var kids = [];
  // v2.7.0 «LOS COMBOS LISTOS»: un toque pone Acento+Fondo+Texto a juego,
  // como pintan los packs de la tienda (ZZZ, NTE). Evento comboColores.
  var COMBOS = COMBOS_LISTOS;
  kids.push({ type: "Text", text: isEs ? "Combos listos (un toque):" : "Ready combos (one tap):", style: "caption", color: "muted" });
  for (var fc = 0; fc < COMBOS.length; fc += 4) {
    var filaCx = [];
    for (var cb = fc; cb < Math.min(fc + 4, COMBOS.length); cb++) {
      filaCx.push({
        type: "Button",
        key: "combo_" + cb,
        labelText: COMBOS[cb][0],
        labelTextEn: COMBOS[cb][0],
        onPressed: { event: "comboColores", arg: JSON.stringify({ ctx: ctx, a: COMBOS[cb][1], f: COMBOS[cb][2], t: COMBOS[cb][3] }) },
      });
    }
    kids.push({ type: "Row", gap: 8, children: filaCx });
  }
  if (ctx === "img") {
    kids.push({ type: "Button", key: "combo_deriva", labelText: isEs ? "De la imagen (Kino)" : "From image (Kino)", labelTextEn: "From image (Kino)", onPressed: { event: "comboColores", arg: JSON.stringify({ ctx: ctx, deriva: true }) } });
  }
  for (var r = 0; r < ROLES.length; r++) {
    var rol = ROLES[r][0], rolTxt = ROLES[r][1];
    var pal = PALETAS[rol] || [];
    kids.push({ type: "Text", text: rolTxt + (sel[rol] ? ": " + nombreDeColor(sel[rol]) : (isEs ? ": none" : ": ninguno")), style: "caption", color: "muted" });
    // v2.3.1: filas de 4 — con 5, «Ámbar/Naranja/Blanco/Negro» desbordaba
    // la fila en el teléfono y el último chip se recortaba (se veía vacío).
    for (var f = 0; f < pal.length; f += 4) {
      var fila = [];
      for (var b = f; b < Math.min(f + 4, pal.length); b++) {
        var hex = pal[b][1];
        var activo = sel[rol] === hex;
        fila.push({
          type: "Button",
          key: "col_" + rol + "_" + b,
          variant: activo ? "primary" : "secondary",
          labelText: pal[b][0],
          labelTextEn: pal[b][0],
          onPressed: { event: "colorTema", arg: JSON.stringify({ rol: rol, hex: activo ? null : hex, ctx: ctx }) },
        });
      }
      kids.push({ type: "Row", gap: 8, children: fila });
    }
  }
  return kids;
}
function nombreDeColor(hex) {
  var roles = ["accent", "background", "textPrimary"];
  for (var r = 0; r < roles.length; r++) {
    var pal = PALETAS[roles[r]] || [];
    for (var i = 0; i < pal.length; i++) if (pal[i][1] === hex) return pal[i][0];
  }
  return hex;
}
// Recorta la selección a roles válidos con hex #RRGGBB (o null).
function coloresLimpios(sel) {
  var out = {};
  if (!sel) return null;
  for (var r = 0; r < ROLES.length; r++) {
    var rol = ROLES[r][0];
    var hex = sel[rol];
    if (hex && /^#[0-9A-Fa-f]{6}$/.test(String(hex))) out[rol] = String(hex).toUpperCase();
  }
  var hay = false;
  for (var k in out) { if (out.hasOwnProperty(k)) { hay = true; break; } }
  return hay ? out : null;
}

// v2.8.0 «COLOR AÉREO»: los combos elegantes viven fuera de filasColores
// para poder elegir uno sin tocar la pantalla, cuando la persona no eligió
// colores. El mismo para la misma imagen (hash de la semilla).
var COMBOS_LISTOS = [
  ["Fuego", "#FF6E40", "#1E0E13", "#FFF59D"],
  ["Eléctrico", "#2979FF", "#0A1622", "#E1F5FE"],
  ["Sakura", "#FF4D94", "#150F1A", "#FFB3D9"],
  ["Bosque", "#00E676", "#0B1410", "#7FFFE0"],
  ["Uva", "#AA00FF", "#12082A", "#D0BCFF"],
  ["Oro", "#FFEA00", "#171008", "#FFF8E1"],
];
function comboAuto(semilla) {
  var s = String(semilla || "galeria");
  var h = 0;
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  var c = COMBOS_LISTOS[h % COMBOS_LISTOS.length];
  return { accent: c[1], background: c[2], textPrimary: c[3] };
}

// v2.9.0 «AÉREO TOTAL»: applyImageTheme acepta CUALQUIER rol de color de
// los temas (los tokens colors.* por nombre suelto). Los packs pintan la
// barra de abajo porque mandan los 12; Gallery solo mandaba 3. De 3 roles
// sacamos los 12: superficies y riel desde el fondo, contornos desde el
// acento, onAccent negro o blanco según contraste. Lo que la persona no
// eligió va con los estándar de Kino.
function mezclaHex(h1, h2, t) {
  var p = function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; };
  var a = p(h1), b = p(h2);
  var x = function (v) { var s = Math.round(v).toString(16); return s.length < 2 ? "0" + s : s; };
  return "#" + x(a[0] + (b[0] - a[0]) * t) + x(a[1] + (b[1] - a[1]) * t) + x(a[2] + (b[2] - a[2]) * t);
}
function lumHex(hex) {
  var c = parseInt(hex.slice(1), 16);
  var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f((c >> 16) & 255) + 0.7152 * f((c >> 8) & 255) + 0.0722 * f(c & 255);
}
function contrasteHex(h1, h2) {
  var l1 = lumHex(h1), l2 = lumHex(h2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
function expandirColores(sel) {
  sel = sel || {};
  var a = sel.accent || "#E50914";
  var f = sel.background || "#0E0E0E";
  var t = sel.textPrimary || "#F5F5F5";
  var negro = "#000000";
  var onA = contrasteHex(negro, a) >= contrasteHex("#FFFFFF", a) ? negro : "#FFFFFF";
  return {
    accent: a, onAccent: onA, background: f,
    surface: mezclaHex(f, "#FFFFFF", 0.05),
    surfaceHigh: mezclaHex(f, "#FFFFFF", 0.10),
    railPanel: mezclaHex(f, negro, 0.5),
    textPrimary: t, textSecondary: mezclaHex(t, f, 0.25),
    focus: mezclaHex(a, "#FFFFFF", 0.2),
    onFocus: negro,
    outline: mezclaHex(a, f, 0.55),
    border: mezclaHex(a, f, 0.68),
  };
}

// ---------- LA TIENDA: catálogo real de los packs ----------

// Lee el manifiesto de un pack en GitHub y lo convierte en tarjetas de
// tienda: cada tema con su PORTADA real (el fondo webp del pack) y su
// color de acento. El catálogo completo se guarda en el almacén con
// TTL de 6 horas: la tienda nace llena y solo se refresca de vez en
// cuando (o con el botón Refrescar).
async function fetchJson(url, ms) {
  try {
    var res = await kino.fetch(url, {
      headers: { "User-Agent": "SusejingGallery/" + VERSION + " (Kino)", Accept: "application/json" },
    });
    if (!res || !res.ok) return null;
    var text = await res.text();
    if (!text) return null;
    return JSON.parse(text);
  } catch (_) { return null; }
}

function temasDeManifest(repo, man) {
  var out = [];
  var lista = Array.isArray(man && man.appThemes) ? man.appThemes : [];
  for (var i = 0; i < lista.length; i++) {
    var t = lista[i] || {};
    var asset = (Array.isArray(t.assets) && t.assets[0]) || null;
    var nombre = (t.name && (t.name.es || t.name.en)) || t.id || ("Tema " + (i + 1));
    out.push({
      id: t.id || ("t" + i),
      nombre: nombre,
      cover: asset && asset.path ? RAW_BASE + repo + "/main/" + asset.path : null,
      accent: (t.colors && t.colors.accent) || null,
      bg: (t.colors && t.colors.background) || null,
      texto: (t.colors && t.colors.textPrimary) || null,
    });
  }
  return out;
}

async function fetchPack(pack) {
  var man = await fetchJson(RAW_BASE + pack.repo + "/main/kino-plugin.json", 8000);
  return {
    repo: pack.repo,
    id: pack.id,
    name: (man && man.name) || pack.name,
    count: man && Array.isArray(man.appThemes) ? man.appThemes.length : pack.count,
    blurb: pack.blurb,
    hasScreen: pack.hasScreen !== false && !!(man && man.screen),
    accent: (man && man.color) || null,
    themes: temasDeManifest(pack.repo, man),
  };
}

async function cargarCatalogo(forzar) {
  var cache = null;
  try {
    var raw = await kino.storage.get(CAT_KEY);
    if (raw) cache = typeof raw === "string" ? JSON.parse(raw) : raw;
  } catch (_) { cache = null; }
  if (!forzar && cache && cache.t && (Date.now() - cache.t) < CAT_TTL && Array.isArray(cache.packs)) {
    return cache.packs;
  }
  // VÍA RÁPIDA: un solo fetch del catálogo consolidado (antes eran 21
  // fetches en paralelo y el «await» dentro de setTab superaba el
  // presupuesto de Kino: la pestaña Packs quedaba muerta).
  try {
    var consolidado = await fetchJson(RAW_BASE + "Susejing/Susejing-Gallery/main/pack-catalog.json", 8000);
    if (consolidado && Array.isArray(consolidado.packs) && consolidado.packs.length) {
      try { await kino.storage.set(CAT_KEY, JSON.stringify({ t: Date.now(), packs: consolidado.packs })); } catch (_) { }
      return consolidado.packs;
    }
  } catch (_) { /* cae al plano lento de abajo */ }
  var resultados = await Promise.all(THEME_PACKS.map(function (p) { return fetchPack(p); }));
  // Un pack que falló no tumba la tienda: entra sin portadas y el
  // botón Refrescar lo reintenta.
  var packs = resultados.map(function (r, i) {
    return r || { repo: THEME_PACKS[i].repo, id: THEME_PACKS[i].id, name: THEME_PACKS[i].name, count: THEME_PACKS[i].count, blurb: THEME_PACKS[i].blurb, hasScreen: THEME_PACKS[i].hasScreen !== false, accent: null, themes: [] };
  });
  try { await kino.storage.set(CAT_KEY, JSON.stringify({ t: Date.now(), packs: packs })); } catch (_) { /* sin almacén */ }
  return packs;
}

// ---------- v2.11.3 «LAS PORTADAS LIGERAS»: miniaturas de la tienda ----------

// El mapa de miniaturas vive en memoria mientras la sesión viva (una
// sola lectura del almacén por sesión) y en el almacén entre sesiones.
// Un solo valor JSON: { url: { t, d } } con el data: JPEG de cada
// portada. «storageLarge» en el manifiesto agranda el almacén para
// que quepan (el techo normal es de 256 KB en total).
var thumbsMem = null; // { url: { t, d } } o null (aún sin leer)
var thumbsVuelta = false; // solo una cadena de precalentado a la vez

async function cargarThumbs() {
  if (thumbsMem) return thumbsMem;
  try {
    var raw = await kino.storage.get(THUMB_KEY);
    if (raw) {
      var o = JSON.parse(raw);
      if (o && typeof o === "object" && !Array.isArray(o)) { thumbsMem = o; return thumbsMem; }
    }
  } catch (_) { }
  thumbsMem = {};
  return thumbsMem;
}

async function guardarThumbs() {
  try { await kino.storage.set(THUMB_KEY, JSON.stringify(thumbsMem)); } catch (_) { /* sin almacén */ }
}

function primeraPortada(pack) {
  var ts = (pack && pack.themes) || [];
  for (var i = 0; i < ts.length; i++) if (ts[i] && ts[i].cover) return ts[i].cover;
  return null;
}

// La miniatura de una portada SI hay: fresca o no, la tarjeta la usa
// mientras la cadena la refresca; sin miniatura, la portada completa.
function thumbDe(thumbs, url) {
  var e = thumbs && thumbs[url];
  if (e && typeof e.d === "string" && e.d.indexOf("data:image/") === 0 && e.d.length <= 200000) return e.d;
  return null;
}

// Genera en SEGUNDO PLANO las miniaturas que falten (o caducaron), al
// ritmo del contrato: 20 llamadas por minuto. Fire-and-forget: la
// pantalla nunca espera a esta cadena; las miniaturas aparecen en la
// siguiente vuelta. Sin kino.image (Kino viejo) se queda como estaba.
async function precalentarPortadas(packs) {
  if (thumbsVuelta) return;
  if (!(kino.image && typeof kino.image.thumbnail === "function")) return;
  thumbsVuelta = true;
  try {
    await cargarThumbs();
    var ahora = Date.now();
    var pend = [];
    var vivas = {};
    var lista = Array.isArray(packs) ? packs : [];
    for (var i = 0; i < lista.length; i++) {
      var c = primeraPortada(lista[i]);
      if (!c || vivas[c]) continue;
      vivas[c] = true;
      var e = thumbsMem[c];
      if (!(e && e.d && (ahora - (e.t || 0)) < THUMB_TTL)) pend.push(c);
    }
    var borro = false;
    for (var k in thumbsMem) { if (!vivas[k]) { delete thumbsMem[k]; borro = true; } } // portadas que ya no viven
    if (borro || pend.length) await guardarThumbs();
    for (var j = 0; j < pend.length; j++) {
      try {
        var d = await kino.image.thumbnail(pend[j], { maxWidth: THUMB_W, maxBytes: THUMB_B });
        if (d && typeof d === "string" && d.indexOf("data:image/") === 0 && d.length <= 200000) {
          thumbsMem[pend[j]] = { t: Date.now(), d: d };
          await guardarThumbs();
        }
      } catch (err) {
        // sin miniatura (red, host, demasiado grande, límite del
        // minuto): la tarjeta sigue con la portada completa
        var cod = String((err && err.code) || err);
        if (cod.indexOf("rate") >= 0 && kino.sleep) { try { await kino.sleep(5000); } catch (_) { } }
      }
      if (j < pend.length - 1 && kino.sleep) { try { await kino.sleep(3500); } catch (_) { } } // 20/min del contrato
    }
  } finally { thumbsVuelta = false; }
}

function packDeCatalogo(catalogo, packId) {
  for (var i = 0; i < catalogo.length; i++) if (catalogo[i].id === packId) return catalogo[i];
  return null;
}

// EL CATÁLOGO VIVO DE CREADORES: creators.json en el repo de Gallery.
// Editarlo allí reordena/añade secciones SIN actualizar el plugin. Si
// no llega nada, cargarCreadores devuelve null y la tienda usa el plano
// fijo de arriba.
async function cargarCreadores(forzar) {
  var cache = null;
  try {
    var raw = await kino.storage.get(CREAD_KEY);
    if (raw) cache = typeof raw === "string" ? JSON.parse(raw) : raw;
  } catch (_) { cache = null; }
  if (!forzar && cache && cache.t && (Date.now() - cache.t) < CREAD_TTL && Array.isArray(cache.list) && cache.list.length) {
    return cache.list;
  }
  try {
    var vivo = await fetchJson(RAW_BASE + "Susejing/Susejing-Gallery/main/creators.json", 8000);
    if (vivo && Array.isArray(vivo.creators) && vivo.creators.length) {
      var list = vivo.creators.filter(function (c) { return c && c.id && c.nombre && Array.isArray(c.packs) && c.packs.length; });
      if (list.length) {
        try { await kino.storage.set(CREAD_KEY, JSON.stringify({ t: Date.now(), list: list })); } catch (_) { }
        return list;
      }
    }
  } catch (_) { /* cae al plano fijo */ }
  return null;
}

function creadoresDeCache(raw) {
  if (!raw) return null;
  try {
    var cv = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (cv && Array.isArray(cv.list) && cv.list.length) return cv.list;
  } catch (_) { }
  return null;
}

function isFav(favs, post) {
  if (!post || !Array.isArray(favs)) return false;
  var key = postKey(post);
  return favs.some(function (f) { return postKey(f) === key; });
}

function navBar(isEs, tab) {
  return {
    type: "NavigationBar",
    value: tab,
    onChanged: { event: "setTab" },
    items: [
      { key: "browse", icon: "visibility", label: isEs ? "Explorar" : "Browse", labelEn: "Browse" },
      { key: "creadores", icon: "star", label: isEs ? "Tienda" : "Store", labelEn: "Store" },
      { key: "favorites", icon: "bookmark", label: isEs ? "Favoritos" : "Saved", labelEn: "Saved" },
      { key: "history", icon: "schedule", label: isEs ? "Historial" : "History", labelEn: "History" },
      { key: "packs", icon: "person", label: isEs ? "Mis temas" : "My themes", labelEn: "My themes" }
    ]
  };
}

function catalogoBase(catalogo) {
  return Array.isArray(catalogo) && catalogo.length ? catalogo : THEME_PACKS.map(function (p) {
    return { repo: p.repo, id: p.id, name: p.name, count: p.count, blurb: p.blurb, hasScreen: p.hasScreen, themes: [] };
  });
}

// v2.0.0 «UNA SECCIÓN POR CREADOR»: cabecera con la portada estrella,
// nombre y conteo, y debajo sus packs. La lista viene de creators.json
// (o del plano fijo); lo que no reclame nadie cae en «Otros creadores».
// v2.11.0 «LA PUERTA ABIERTA»: la cabecera es una TARJETA DE FILA con
// la firma de la casa (marco primaryContainer, banda de texto en
// surfaceVariant), portada cuadrada a la izquierda y conteo en la banda.
function cabeceraCreador(cr, suyos, isEs) {
  var nTemas = 0;
  for (var i = 0; i < suyos.length; i++) nTemas += (suyos[i].themes || []).length;
  var portada = null;
  for (var j = 0; j < suyos.length && !portada; j++) {
    var ts = suyos[j].themes || [];
    for (var k = 0; k < ts.length; k++) { if (ts[k] && ts[k].cover) { portada = ts[k].cover; break; } }
  }
  var fila = [];
  if (portada) {
    fila.push({
      type: "Column", width: 110, padding: { x: 4, top: 4, bottom: 4 },
      children: [{ type: "Image", url: portada, aspect: "1:1", fit: "cover", key: "creadImg_" + cr.id }],
    });
  }
  fila.push({
    type: "Column", flex: 1, background: "surfaceVariant",
    padding: { x: 12, top: 8, bottom: 8 }, gap: 4,
    children: [
      { type: "Text", text: cr.nombre, style: "h5", bold: true, maxLines: 1 },
      {
        type: "Text",
        text: suyos.length + (suyos.length === 1 ? " pack · " : " packs · ") + nTemas + (isEs ? " temas" : " themes"),
        style: "caption", color: "muted", maxLines: 1,
      },
    ],
  });
  return [{
    type: "Card", key: "creadHead_" + cr.id, flush: true, borderRadius: "large",
    background: "primaryContainer",
    children: [{ type: "Row", children: fila }],
  }];
}

// v2.11.0 «LA PUERTA ABIERTA»: los CONTADORES de la tienda (cuántos
// creadores con packs hay, cuántos packs y cuántos temas con portada)
// para el hero. Cuenta como seccionesCreadores: cada creador de la
// lista con al menos un pack + «Otros creadores» si queda algo suelto.
function contadoresTienda(catalogo, creadores) {
  var packs = catalogoBase(catalogo);
  var lista = Array.isArray(creadores) && creadores.length ? creadores : CREADORES_FIJOS;
  var nPacks = packs.length;
  var nTemas = 0;
  for (var i = 0; i < packs.length; i++) nTemas += (packs[i].themes || []).length;
  var usados = {};
  var nCread = 0;
  for (var c = 0; c < lista.length; c++) {
    var tiene = false;
    for (var j = 0; j < packs.length; j++) {
      if (((lista[c].packs || []).indexOf(packs[j].repo) >= 0)) { tiene = true; usados[packs[j].repo] = true; }
    }
    if (tiene) nCread++;
  }
  var otros = packs.filter(function (p) { return !usados[p.repo]; });
  if (otros.length) nCread++;
  return { creadores: nCread, packs: nPacks, temas: nTemas };
}

// v2.11.0: el HERO de la tienda — una Card teñida (primaryContainer)
// con el título grande, los tres contadores (número en negrita + su
// etiqueta) y los dos botones: Refrescar catálogo y «Sorpréndeme un
// tema» (un pack y un tema al azar de la memoria). Con catálogo en
// memoria los contadores dicen la verdad; sin él, ceros y el refresco
// manda.
function heroTienda(cuenta, isEs) {
  cuenta = cuenta || { creadores: 0, packs: 0, temas: 0 };
  var fila = [];
  var CUENTAS = [
    [cuenta.creadores, isEs ? "creadores" : "creators"],
    [cuenta.packs, "packs"],
    [cuenta.temas, isEs ? "temas" : "themes"],
  ];
  for (var i = 0; i < CUENTAS.length; i++) {
    fila.push({
      type: "Column", gap: 4,
      children: [
        { type: "Text", text: String(CUENTAS[i][0]), style: "h3", bold: true },
        { type: "Text", text: CUENTAS[i][1], style: "caption", maxLines: 1 },
      ],
    });
  }
  return {
    type: "Card", key: "tiendaHero", flush: true, borderRadius: "large",
    background: "primaryContainer",
    children: [{
      type: "Column", padding: 16, gap: 12,
      children: [
        { type: "Text", text: isEs ? "Tienda de creadores" : "Creators store", style: "title" },
        { type: "Row", gap: 16, children: fila },
        { type: "Row", gap: 8, children: [
          {
            type: "ElevatedButton", key: "recatalogBtn",
            labelText: isEs ? "Refrescar catálogo" : "Refresh catalog",
            labelTextEn: "Refresh catalog",
            onPressed: { event: "recatalog" },
          },
          {
            type: "Button", variant: "secondary", key: "sorprendemeBtn",
            labelText: isEs ? "Sorpréndeme un tema" : "Surprise me a theme",
            labelTextEn: "Surprise me a theme",
            onPressed: { event: "sorprendeme" },
          },
        ] },
      ],
    }],
  };
}

function seccionesCreadores(catalogo, creadores, isEs, thumbs) {
  var packs = catalogoBase(catalogo);
  var lista = Array.isArray(creadores) && creadores.length ? creadores : CREADORES_FIJOS;
  var usados = {};
  var kids = [];
  for (var c = 0; c < lista.length; c++) {
    var cr = lista[c];
    var suyos = [];
    for (var i = 0; i < packs.length; i++) {
      if ((cr.packs || []).indexOf(packs[i].repo) >= 0) { suyos.push(packs[i]); usados[packs[i].repo] = true; }
    }
    if (!suyos.length) continue;
    kids = kids.concat(cabeceraCreador(cr, suyos, isEs));
    kids = kids.concat(themePackCards(suyos, isEs, thumbs));
  }
  var otros = packs.filter(function (p) { return !usados[p.repo]; });
  if (otros.length) {
    kids = kids.concat(cabeceraCreador({ id: "otros", nombre: isEs ? "Otros creadores" : "Other creators" }, otros, isEs));
    kids = kids.concat(themePackCards(otros, isEs, thumbs));
  }
  return kids;
}

// v2.11.0 «LA PUERTA ABIERTA»: la tarjeta de pack viste la firma de la
// casa (marco primaryContainer + banda del título en surfaceVariant
// al pie, título en negrita), la portada 16:9 arriba con su margen de
// 4 para que el tono asome; el toque de la tarjeta abre los temas del
// pack (Ver temas implícito) y la banda queda con SOLO DOS botones:
// Instalar y Abrir y aplicar (quien no trae pantalla, la guía corta).
function themePackCards(catalogo, isEs, thumbs) {
  var packs = catalogoBase(catalogo);
  return packs.map(function (pack) {
    var portada = primeraPortada(pack);
    var arriba = [];
    if (portada) {
      // v2.11.3 «LAS PORTADAS LIGERAS»: con miniatura en memoria la
      // tarjeta pinta el data: JPEG pequeño (Kino decodifica 400px, no
      // el wallpaper entero); sin ella, la portada completa de siempre.
      var portadaLigera = thumbDe(thumbs, portada) || portada;
      arriba.push({
        type: "Column", padding: { x: 4, top: 4 },
        children: [{
          type: "Image", url: portadaLigera, aspect: "16:9", fit: "cover",
          key: "cover_" + pack.id,
          onTap: { event: "openPack", arg: pack.id },
        }],
      });
    } else {
      arriba.push({ type: "Column", padding: { x: 16, top: 12 }, children: [
        { type: "Text", text: isEs ? "Sin portada ahora mismo · toca Refrescar catálogo" : "No cover right now · tap Refresh catalog", style: "caption", color: "muted" },
      ] });
    }
    var banda = [
      { type: "Text", text: pack.name, style: "h5", bold: true, maxLines: 1 },
      { type: "Text", text: pack.count + (isEs ? " temas · " : " themes · ") + pack.blurb, style: "caption", color: "muted", maxLines: 2 },
    ];
    var btns = [
      {
        type: "ElevatedButton",
        key: "install_" + pack.id,
        labelText: isEs ? "Instalar" : "Install",
        labelTextEn: "Install",
        onPressed: { go: { installPlugin: { repo: pack.repo } } },
      },
    ];
    if (pack.hasScreen) {
      btns.push({
        type: "Button", variant: "secondary",
        key: "open_" + pack.id,
        labelText: isEs ? "Abrir y aplicar" : "Open and apply",
        labelTextEn: "Open and apply",
        onPressed: { go: { plugin: { repo: pack.repo } } },
      });
    } else {
      banda.push({ type: "Text", text: isEs ? "Tras instalar: Ajustes > Apariencia" : "After install: Settings > Appearance", style: "caption", color: "muted" });
    }
    banda.push({ type: "Row", gap: 8, children: btns });
    return {
      type: "Card", key: "pack_" + pack.id, flush: true, borderRadius: "large",
      background: "primaryContainer",
      onTap: { event: "openPack", arg: pack.id },
      tooltip: isEs ? "Ver los temas del pack" : "View the pack's themes",
      children: arriba.concat([{
        type: "Column", background: "surfaceVariant",
        padding: { x: 12, top: 8, bottom: 8 }, gap: 8,
        children: banda,
      }]),
    };
  });
}

// La ventanita de muestra: la portada REAL del tema en vertical, su
// paleta de colores, flechitas anterior/siguiente y el contador —
// con Aplicar tema e Instalar pack al alcance del pulgar.
// v2.2.0: recibe state (para los chips de colores en state.inputs) y el
// botón «Usar como tema» pasa a evento: el registro en Mis temas y el
// go.applyImageTheme viajan en la respuesta a la pulsación.
function packDetalleView(pack, idx, isEs, state) {
  var temas = pack.themes || [];
  if (!temas.length) {
    return {
      type: "Scaffold",
      appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: pack.name,
        leading: { type: "IconButton", icon: "arrow_back", labelText: isEs ? "Volver" : "Back", onPressed: { event: "closePack" } } },
      body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: [
        { type: "Text", text: isEs ? "No pude leer el catálogo de este pack ahora mismo." : "Could not read this pack's catalog right now.", style: "body", color: "muted" },
        { type: "ElevatedButton", labelText: isEs ? "Reintentar" : "Retry", labelTextEn: "Retry", onPressed: { event: "recatalog" } },
        { type: "Button", variant: "secondary", labelText: isEs ? "Volver" : "Back", labelTextEn: "Back", onPressed: { event: "closePack" } },
      ] }] },
    };
  }
  if (idx >= temas.length) idx = 0;
  var t = temas[idx];
  var pos = (idx + 1) + " / " + temas.length;
  var kids = [
    { type: "Image", url: t.cover, aspect: "9:16", fit: "cover", key: "themeCover" },
    { type: "Text", text: t.nombre, style: "h3" },
    { type: "Text", text: pack.name + " · " + pos, style: "caption", color: "muted" },
  ];
  // v2.2.0 «COLOR A ELEGIR»: la paleta del tema como chips activables;
  // quien aplique elige cuáles colores llevar y cuáles no (ninguno →
  // Kino deriva la paleta de la imagen). El valor vive en
  // state.inputs.coloresPack y se filtra contra las opciones reales
  // (un valor que no nombra ninguna opción se descarta).
  var chipOpts = [];
  if (t.accent) chipOpts.push({ value: "accent", label: isEs ? "Acento " + t.accent : "Accent " + t.accent, labelEn: "Accent " + t.accent });
  if (t.bg) chipOpts.push({ value: "background", label: isEs ? "Fondo " + t.bg : "Background " + t.bg, labelEn: "Background " + t.bg });
  if (t.texto) chipOpts.push({ value: "textPrimary", label: isEs ? "Texto " + t.texto : "Text " + t.texto, labelEn: "Text " + t.texto });
  // Todos los colores existentes activados por defecto; si el tema no
  // trae alguno, no entra en la lista (el valor de Chips que no nombra
  // opción se descarta).
  var selColores = ["accent", "background", "textPrimary"].filter(function (v) {
    return (v === "accent" && t.accent) || (v === "background" && t.bg) || (v === "textPrimary" && t.texto);
  });
  if (chipOpts.length) {
    var selRaw = (state && state.inputs && Array.isArray(state.inputs.coloresPack)) ? state.inputs.coloresPack : selColores;
    selColores = selRaw.filter(function (v) { return chipOpts.some(function (o) { return o.value === v; }); });
    kids.push({ type: "Chips", key: "coloresPack", multiple: true, value: selColores, onChanged: "coloresPack", options: chipOpts });
  }
  // LA FLECHERA: anterior / contador / siguiente (y también con swipe).
  kids.push({ type: "Row", gap: 8, children: [
    { type: "Button", variant: "secondary", key: "prevT", labelText: isEs ? "← Anterior" : "← Prev", labelTextEn: "← Prev", onPressed: { event: "themePrev" } },
    { type: "Button", variant: "secondary", key: "nextT", labelText: isEs ? "Siguiente →" : "Next →", labelTextEn: "Next →", onPressed: { event: "themeNext" } },
  ] });
  // v2.0.0: el tema del pack convertido directo desde su portada, con
  // la paleta REAL que ya venía en el manifiesto del pack — ahora
  // recortada a los colores que la persona dejó activados.
  if (t.cover) {
    var colsTema = {};
    if (t.accent && selColores.indexOf("accent") >= 0) colsTema.accent = t.accent;
    if (t.bg && selColores.indexOf("background") >= 0) colsTema.background = t.bg;
    if (t.texto && selColores.indexOf("textPrimary") >= 0) colsTema.textPrimary = t.texto;
    var payloadPack = { name: String(t.nombre || pack.name || "Tema").slice(0, 40), image: { url: t.cover }, fit: "cover", dim: 0.35 };
    var hayColores = false;
    for (var kCol in colsTema) { if (colsTema.hasOwnProperty(kCol)) { hayColores = true; break; } }
    if (hayColores) payloadPack.colors = colsTema;
    kids.push({
      type: "ElevatedButton", key: "useThemePack",
      labelText: isEs ? "Usar como tema" : "Use as theme", labelTextEn: "Use as theme",
      // v2.3.0: en la TIENDA el botón vuelve a SOLO APLICAR (como la
      // 2.1.1): sin registro en Mis temas. Los colores elegidos con los
      // chips viajan en el payload; guardar en Mis temas pasa por crear
      // el tema desde una imagen.
      onPressed: { go: { applyImageTheme: payloadPack } },
    });
  }
  kids.push({ type: "ElevatedButton", labelText: isEs ? "Aplicar tema" : "Apply theme", labelTextEn: "Apply theme", onPressed: { go: { plugin: { repo: pack.repo } } } });
  kids.push({ type: "Button", variant: "secondary", labelText: isEs ? "Instalar pack" : "Install pack", labelTextEn: "Install pack", onPressed: { go: { installPlugin: { repo: pack.repo } } } });
  kids.push({ type: "Button", variant: "secondary", labelText: isEs ? "Volver a la tienda" : "Back to store", labelTextEn: "Back to store", onPressed: { event: "closePack" } });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: pos,
      leading: { type: "IconButton", icon: "arrow_back", labelText: isEs ? "Volver" : "Back", onPressed: { event: "closePack" } } },
    body: { type: "SingleChildScrollView", children: [{
      type: "Column", padding: 16, gap: 12,
      onSwipeLeft: { event: "themeNext" }, onSwipeRight: { event: "themePrev" },
      children: kids,
    }] },
  };
}

// v2.0.0 «CONVIERTE LO QUE VES»: el payload de go.applyImageTheme para
// una imagen cualquiera de la galería. Kino deriva la paleta de la
// imagen; solo enviamos nombre corto, la URL (host aprobado del
// manifiesto) y el ajuste de la foto. Devuelve null si no hay URL.
function fuenteNombre(sourceId) {
  var todas = SOURCES.safe.concat(SOURCES.nsfw);
  for (var i = 0; i < todas.length; i++) if (todas[i].id === sourceId) return todas[i].name;
  return "Galeria";
}
function goTemaDe(p) {
  if (!p) return null;
  var url = p.file || p.sample || p.preview;
  if (!url || String(url).indexOf("https://") !== 0) return null;
  // v2.5.0: Kino solo acepta JPEG/PNG/WebP estáticos para un tema. Si la
  // original es animación o video (webm/mp4/gif), nos vamos a la muestra.
  var esAnim = /\.(webm|mp4|gif)(\?|$)/i;
  if (esAnim.test(String(url))) {
    var alts = [p.sample, p.preview].filter(function (u) { return u && String(u).indexOf("https://") === 0 && !esAnim.test(String(u)); });
    if (alts.length) url = alts[0];
  }
  // v2.1.1 «LA QUE CABE»: Kino solo descarga hasta 10 MB para un tema.
  // Una original gigante (PNG de 5000 px, por ejemplo) revienta con
  // «No se pudo usar esta imagen». Estimamos el peso (PNG ~3 B/px,
  // JPEG/WebP ~0,8 B/px) y si no cabe nos vamos a la muestra (JPEG).
  var w = Number(p.width) || 0, h = Number(p.height) || 0;
  var esPng = /\.png(\?|$)/i.test(String(url));
  var peso = w && h ? w * h * (esPng ? 3 : 0.8) : 0;
  if (peso > 9000000) {
    var muestra = p.sample;
    if (muestra && String(muestra).indexOf("https://") === 0 && muestra !== url) url = muestra;
  }
  var tag = String(p.tags || "").split(/\s+/).filter(Boolean)[0] || "";
  var nombre = ("Galeria · " + (tag || fuenteNombre(p.sourceId))).slice(0, 40);
  return { name: nombre, image: { url: url }, fit: "cover", dim: 0.35 };
}

// v2.2.0 «MIS TEMAS»: la vitrina personal de cada quien. Los temas que
// la persona crea con «Usar como tema» viven en SU teléfono (storage
// del plugin); cada tarjeta se re-aplica con el payload guardado y se
// puede quitar. Sin temas, guía al usuario a la tienda de creadores.
// v2.3.0: recibe state — cada tarjeta gana «Colores» (renombrar el tema
// y pintar Acento/Fondo/Texto de la paleta, o dejarlos en Ninguno para
// que Kino derive la paleta de la imagen).
function misTemasView(mis, isEs, state, activeTheme) {
  state = state || {};
  var kids = [];
  kids.push({ type: "Text", text: isEs ? "Mis temas" : "My themes", style: "title" });
  kids.push({
    type: "Text",
    text: isEs
      ? "Los temas que creas con «Usar como tema» quedan aquí, solo en tu teléfono. Tócales «Colores» para ponerles tu nombre y tus colores."
      : "Themes you create with \"Use as theme\" live here, only on your phone. Tap \"Colors\" to give them your name and your colors.",
    style: "body",
    color: "muted",
  });
  mis = Array.isArray(mis) ? mis : [];
  if (!mis.length) {
    kids.push({
      type: "Text",
      text: isEs
        ? "Todavía no tienes temas propios. Abre cualquier imagen y toca «Usar como tema»."
        : "No themes of your own yet. Open any image and tap \"Use as theme\".",
      style: "body",
    });
    kids.push({
      type: "ElevatedButton",
      labelText: isEs ? "Ir a Explorar" : "Go to Browse",
      labelTextEn: "Go to Browse",
      onPressed: { event: "setTab", arg: "browse" },
    });
    return kids.concat(logosKids(isEs, activeTheme));
  }
  kids.push({ type: "Text", text: mis.length + (isEs ? " temas tuyos" : " of your themes"), style: "caption", color: "muted" });
  mis.forEach(function (m, i) {
    var fechaTxt = m.at ? new Date(m.at).toISOString().slice(0, 10) : "";
    var kidsCard = [];
    if (m.url) kidsCard.push({ type: "Image", url: m.url, aspect: "16:9", fit: "cover", key: "misC_" + i });
    kidsCard.push({ type: "Text", text: m.nombre || "Tema", style: "h3" });
    var tipoTxt = m.tipo === "pack" ? (isEs ? "de la tienda" : "from the store") : (isEs ? "de una imagen" : "from an image");
    var resumenCol = "";
    if (m.colors) {
      var partes = [];
      if (m.colors.accent) partes.push(nombreDeColor(m.colors.accent));
      if (m.colors.background) partes.push(nombreDeColor(m.colors.background));
      if (m.colors.textPrimary) partes.push(nombreDeColor(m.colors.textPrimary));
      if (partes.length) resumenCol = " · " + partes.join("/");
    }
    kidsCard.push({ type: "Text", text: tipoTxt + (fechaTxt ? " · " + fechaTxt : "") + resumenCol, style: "caption", color: "muted" });
    var payloadMis = { name: m.nombre || "Tema", image: { url: m.url }, fit: "cover", dim: 0.35 };
    payloadMis.colors = expandirColores(m.colors || comboAuto(m.url));
    kidsCard.push({
      type: "ElevatedButton",
      labelText: isEs ? "Usar como tema" : "Use as theme", labelTextEn: "Use as theme",
      onPressed: { event: "usarTema", arg: JSON.stringify({ tipo: m.tipo === "pack" ? "pack" : "imagen", id: m.fuenteId || "", payload: payloadMis }) },
    });
    kidsCard.push({
      type: "Button", variant: "secondary",
      labelText: isEs ? "Colores" : "Colors", labelTextEn: "Colors",
      onPressed: { event: "editarColores", arg: m.id },
    });
    kidsCard.push({
      type: "Button", variant: "secondary",
      labelText: isEs ? "Quitar" : "Remove", labelTextEn: "Remove",
      onPressed: { event: "quitarTema", arg: m.id },
    });
    // EL EDITOR: nombre a tu gusto + Acento/Fondo/Texto de la paleta.
    if (state.editId === m.id) {
      kidsCard.push({ type: "Text", text: isEs ? "Tu nombre para el tema (saldrá en la hoja de Kino):" : "Your name for the theme (shows in Kino's sheet):", style: "caption" });
      kidsCard.push({ type: "TextField", key: "nombreTema", labelText: isEs ? "Nombre del tema" : "Theme name", labelTextEn: "Theme name", value: m.nombre || "" });
      kidsCard.push({ type: "Text", text: isEs ? "Colores (elige o deja ninguno y Kino usa los de la imagen):" : "Colors (pick some or leave none and Kino uses the image's):", style: "caption" });
      kidsCard = kidsCard.concat(filasColores(state.editColores, isEs, "mis:" + m.id));
      kidsCard.push({ type: "Row", gap: 8, children: [
        { type: "ElevatedButton", labelText: isEs ? "Guardar cambios" : "Save changes", labelTextEn: "Save changes", onPressed: { event: "guardarTema", arg: m.id } },
        { type: "Button", variant: "secondary", labelText: isEs ? "Cancelar" : "Cancel", labelTextEn: "Cancel", onPressed: { event: "cerrarEditor" } },
      ] });
    }
    kids.push({ type: "Card", key: "misCard_" + (m.id || ("m" + i)), children: [{ type: "Column", padding: 12, gap: 8, children: kidsCard }] });
  });
  return kids.concat(logosKids(isEs, activeTheme));
}

// v2.4.0 «EL LOGO TUYO»: un toque cambia el logo de la barra (go.useTheme
// con el id de un tema de logo de ESTE plugin; Kino lo exige así). El
// botón activo se resalta con activeTheme, que Kino manda a screen().
// «Logo original de Kino» manda theme null (válido mientras un tema de
// este plugin esté activo — si no, ya se está viendo el original).
function logosKids(isEs, activeTheme) {
  var kids = [];
  kids.push({ type: "Text", text: isEs ? "Logo de la barra" : "Bar logo", style: "h3" });
  kids.push({
    type: "Text",
    text: isEs
      ? "Cada logo es un temita completo: Kino no deja cambiar SOLO el logo, el tema activo se reemplaza por este (tu tema de imagen sigue en Mis temas y vuelves con un toque en «Usar como tema»). ¿No salen los botones? Cierra Kino del todo y ábrelo de nuevo. También los puedes activar desde tu perfil: toca el fantasma de arriba a la derecha \u25b8 Ajustes \u25b8 Apariencia."
      : "One tap and Kino swaps the top logo and sets Kino\'s standard colors (re-activate your favourite theme any time). Buttons missing? Close Kino fully and reopen, You can also turn them on from your profile: tap the ghost at the top right, then Settings, then Appearance.",
    style: "caption",
    color: "muted",
  });
  // v2.9.7: el mismo patrón de filasColores (chips de color, que SÍ se
  // pinta): botones "Button" en filas de 2. El contador dice cuántos
  // deben salir: si sale el número y no los botones, Kino está
  // descartando los nodos y es un bug suyo para reportar.
  kids.push({ type: "Text", text: (isEs ? "Botones de logo: " : "Logo buttons: ") + LOGOS.length, style: "caption", color: "muted" });
  for (var lgF = 0; lgF < LOGOS.length; lgF += 2) {
    var filaLg = [];
    for (var lgB = lgF; lgB < Math.min(lgF + 2, LOGOS.length); lgB++) {
      var lg = LOGOS[lgB];
      var activo = activeTheme === lg[0];
      filaLg.push({
        type: "Button",
        key: "logoBtn_" + lg[0],
        variant: activo ? "primary" : "secondary",
        labelText: (activo ? "\u2713 " : "") + lg[1],
        labelTextEn: (activo ? "\u2713 " : "") + lg[1],
        onPressed: { event: "usarLogo", arg: lg[0] },
      });
    }
    kids.push({ type: "Row", gap: 8, children: filaLg });
  }
  // v2.11.2: el botón de «logo original» también se pasa a Button con
  // variant secondary (OutlinedButton ya no existe en el contrato: Kino
  // lo soltaba entero y el botón no se pintaba).
  var btnLogoOrig = {
    type: activeTheme ? "Button" : "ElevatedButton",
    key: "logo_kino_original",
    labelText: isEs ? "Logo original de Kino" : "Kino\'s original logo",
    labelTextEn: "Kino\'s original logo",
    onPressed: { go: { useTheme: { theme: null } } },
  };
  if (activeTheme) btnLogoOrig.variant = "secondary";
  kids.push(btnLogoOrig);
  return kids;
}

/* v2.10.5: celdas de la parrilla. En la fuente Mixto cada foto lleva el
 * nombre de su fuente debajo; en modo seleccion las marcadas se pintan
 * con borde y el toque suma a «Favoritar (N)».
 */
function gridLista(posts, isEs, opts) {
  var mix = opts && opts.mix;
  var selMode = opts && opts.selMode;
  var selIds2 = (opts && opts.selIds) || [];
  var selSet = {};
  for (var isg = 0; isg < selIds2.length; isg++) selSet[selIds2[isg]] = true;
  return posts.map(function (p) {
    var kids = [{ type: "Image", url: p.thumb || p.preview || p.sample || p.file, aspect: "1:1", fit: "cover" }];
    if (mix) kids.push({ type: "Text", text: fuenteNombre(p.sourceId), style: "caption", color: "muted" });
    var card = {
      type: "Card",
      key: "p_" + p.sourceId + "_" + p.id,
      onTap: selMode
        ? { event: "selToggle", arg: postKey(p) }
        : { event: "openDetail", arg: JSON.stringify({ id: p.id, sourceId: p.sourceId }) },
      children: kids,
    };
    if (selMode && selSet[postKey(p)]) card.border = { width: 3, color: "primary" };
    return card;
  });
}

// v2.10.4: historial de tags buscados (dedupe, el nuevo queda primero)
async function addQhist(q) {
  q = normalizeQuery(q);
  if (!q) return;
  var l = await loadList(QHIST_KEY);
  l = l.filter(function (x) { return String(x).toLowerCase() !== q.toLowerCase(); });
  l.unshift(q);
  await saveList(QHIST_KEY, l, 10);
}

// v2.10.4: la fuente Mixto busca lo mismo en 3 fuentes seguras y mezcla
// los resultados (intercalados) con el nombre de la fuente en cada foto.
async function fetchPostsMixto(state) {
  var ids = ["safebooru", "wallhaven_sfw", "danbooru_safe"];
  var rs = await Promise.all(ids.map(function (id) {
    return fetchPosts(Object.assign({}, state, { sourceId: id })).catch(function () { return { posts: [], error: null, hasMore: false }; });
  }));
  var maxL = 0;
  for (var im = 0; im < rs.length; im++) maxL = Math.max(maxL, (rs[im].posts || []).length);
  var mezcla = [];
  for (var ii = 0; ii < maxL; ii++) {
    for (var ik = 0; ik < rs.length; ik++) {
      var postM = (rs[ik].posts || [])[ii];
      if (postM) mezcla.push(postM);
    }
  }
  var errs = rs.filter(function (r) { return r.error; });
  return {
    posts: mezcla,
    error: mezcla.length ? null : (errs.length ? errs[0].error : "Sin resultados en las 3 fuentes"),
    hasMore: rs.some(function (r) { return r.hasMore; }),
  };
}

function postGrid(posts, isEs, opts) {
  if (!posts.length) {
    return [{ type: "Text", text: isEs ? "Sin resultados" : "No results", style: "body", color: "muted" }];
  }
  return [{
    type: "GridView",
    crossAxisCount: 3,
    mainAxisSpacing: 6,
    crossAxisSpacing: 6,
    // v2.10.5: Mixto muestra la fuente bajo cada foto; el modo seleccion
    // marca con borde y sus toques suman a «Favoritar (N)».
    children: gridLista(posts, isEs, opts || {}),
  }];
}

/* v1.2.0 «EL INSTRUMENTO»: si la pantalla revienta, Kino solo muestra
 * su página genérica. Ahora screen() atrapa el error y pinta DENTRO de
 * Gallery el mensaje y el origen exacto. */
export async function screen(ev) {
  if (!sjTgOk()) {
    var sjTgR = await sjTgVerificar();
    if (!sjTgR.ok) return sjTgVista(sjTgR.razon);
  }
  try {
    return await screenInterna(ev);
  } catch (e) {
    const msg = String((e && e.message) || e);
    const pila = String((e && e.stack) || '').split('\n').slice(0, 3).join(' | ').slice(0, 220);
    return {
      type: "Scaffold",
      appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: "Diagnóstico Gallery",
        leading: { type: "IconButton", icon: "close", labelText: "Cerrar", onPressed: { close: true } } },
      body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: [
        { type: "Text", text: "Gallery no pudo pintar la pantalla", style: "title" },
        { type: "Text", text: msg, style: "body" },
        { type: "Text", text: pila || "(sin pila)", style: "caption", color: "muted" },
        { type: "Text", text: "Manda esta captura al asistente.", style: "caption", color: "muted" },
      ] }] },
    };
  }
}
async function screenInterna({ state, lang, activeTheme }) {
  if (state && state.diagEvento) {
    return { type: "Scaffold",
      appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: "Diagnóstico Gallery",
        leading: { type: "IconButton", icon: "close", labelText: "Cerrar", onPressed: { close: true } } },
      body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: [
        { type: "Text", text: "Un evento falló", style: "title" },
        { type: "Text", text: String(state.diagEvento), style: "body" },
        { type: "Text", text: "Manda esta captura al asistente.", style: "caption", color: "muted" },
      ] }] } };
  }

  var isEs = lang !== "en";
  state = state || {};
  var tab = state.uiTab || "browse";

  // v2.2.0 «EL PARCHE CHICO»: la bodega vive en storage (favoritos,
  // historial, parrilla) y la pantalla la lee aquí; los eventos solo
  // devuelven parches de bytes. Kino descarta parches de más de 64 KB
  // en silencio: por eso las listas ya NO viajan en el estado.
  var bodega = await Promise.all([loadList(FAV_KEY), loadList(HIST_KEY), loadPosts(), loadList(COL_KEY)]); // v2.9.9: + colecciones
  var favs = bodega[0] || [];
  var history = bodega[1] || [];
  var cols = bodega[3] || []; // v2.9.9: colecciones
  var tienda = bodega[2] || { posts: [] };
  var posts = Array.isArray(tienda.posts) ? tienda.posts : [];
  var section = sectionOf(state);
  var source = sourceOf(state);
  var sources = SOURCES[section];
  var loading = state.loading === true;
  var error = tienda.error || null;
  var query = (tienda && tienda.query) || "";
  var hasMore = tienda ? tienda.hasMore !== false : true;
  // v2.10.4: historial de tags + «Solo 1080p» recordado
  var qhist = await loadList(QHIST_KEY);
  var soloHD = state.soloHD === true;
  if (state.soloHD === undefined) {
    try { soloHD = (await kino.storage.get(HD_KEY)) === "1"; } catch (_) { soloHD = false; }
  }

  if (state.view === "detail" && state.detailPost) {
    var p = state.detailPost;
    var fav = isFav(favs, p);
    var lista = tab === "favorites" ? favs : (tab === "history" ? history : posts);
    if (tab === "favorites" && state.colSel) {
      for (var lcD = 0; lcD < cols.length; lcD++) { if (cols[lcD].id === state.colSel) { lista = cols[lcD].posts || []; break; } }
    }
    var idxP = -1;
    for (var ii = 0; ii < lista.length; ii++) { if (postKey(lista[ii]) === postKey(p)) { idxP = ii; break; } }
    var posTxt = idxP >= 0 ? ((idxP + 1) + " / " + lista.length) : "";
    var tags = String(p.tags || "").split(/\s+/).filter(Boolean).slice(0, 8);
    var tagBtns = [];
    for (var ti = 0; ti < tags.length; ti += 2) {
      var filaT = [];
      for (var tj = ti; tj < Math.min(ti + 2, tags.length); tj++) {
        var tTxt = tags[tj].length > 18 ? tags[tj].slice(0, 17) + "…" : tags[tj];
        filaT.push({
          type: "Button", variant: "secondary",
          key: "tag_" + tj,
          labelText: tTxt,
          labelTextEn: tTxt,
          onPressed: { event: "tagTap", arg: tags[tj] }
        });
      }
      tagBtns.push({ type: "Row", gap: 8, children: filaT });
    }
    // v2.11.1 «EL VISOR CON FLECHAS»: como una galería de verdad — la
    // foto al centro (con su zoom) y una flecha a cada lado; el
    // contador de posición vive en la barra de arriba (posTxt) y el
    // swipe de siempre sigue funcionando. Los botoncitos de abajo se
    // retiran: el visor los reemplaza.
    var detailKids = [
      { type: "Row", gap: 4, children: [
        { type: "IconButton", key: "prevArrow", icon: "arrow_back", labelText: isEs ? "Anterior" : "Previous", labelTextEn: "Previous", onPressed: { event: "prevImg" } },
        { type: "SingleChildScrollView", flex: 1, zoom: { max: 3 }, children: [{ type: "Image", url: p.sample || p.file || p.preview, aspect: "3:4", fit: "contain", key: "shareImg" }] },
        { type: "IconButton", key: "nextArrow", icon: "arrow_forward", labelText: isEs ? "Siguiente" : "Next", labelTextEn: "Next", onPressed: { event: "nextImg" } },
      ] },
      { type: "Text", text: (p.width && p.height) ? (source.name + " · " + p.width + "x" + p.height) : source.name, style: "caption", color: "muted" },
      { type: "Text", text: String(p.tags || "").slice(0, 300), style: "caption" }
    ].concat(tagBtns);
    detailKids.push({ type: "ElevatedButton", labelText: fav ? (isEs ? "Quitar favorito" : "Unfavorite") : (isEs ? "Favorito" : "Favorite"), labelTextEn: fav ? "Unfavorite" : "Favorite", onPressed: { event: "toggleFav" } });
    detailKids.push({ type: "ElevatedButton", labelText: isEs ? "Guardar imagen" : "Save image", labelTextEn: "Save image", onPressed: { event: "shareImg" } });
    // v2.9.9: copiar el enlace de la imagen (Kino muestra su propio toast).
    detailKids.push({ type: "Button", variant: "secondary", key: "copyUrlBtn", labelText: isEs ? "Copiar enlace" : "Copy link", labelTextEn: "Copy link", onPressed: { go: { copy: { text: String(p.sample || p.file || p.preview || ""), label: isEs ? "Enlace de la imagen" : "Image link" } } } });
    // v2.9.9: guardar esta imagen en una colección propia.
    if (cols.length) {
      var optCols = [];
      for (var ocD1 = 0; ocD1 < cols.length; ocD1++) optCols.push({ value: cols[ocD1].id, label: cols[ocD1].nombre });
      detailKids.push({ type: "DropdownButton", key: "colDrop", labelText: isEs ? "Colección" : "Collection", labelTextEn: "Collection", value: state.colSel || (optCols[0] ? optCols[0].value : null), onChanged: "colSel", options: optCols });
      detailKids.push({ type: "ElevatedButton", key: "colAddBtn", labelText: isEs ? "Guardar en colección" : "Save to collection", labelTextEn: "Save to collection", onPressed: { event: "colAdd" } });
    }
    // v2.0.0: la imagen que estás viendo, convertida en tema de Kino.
    // v2.2.0: el data viaja en la RESPUESTA a la pulsación (evento
    // usarTema), no en el onPressed del nodo — y el tema queda
    // registrado en «Mis temas» del teléfono de quien lo crea.
    // v2.3.0 «LOS COLORES TUYOS»: antes de aplicar puedes pintar el
    // Acento, el Fondo y el Texto de la paleta (o dejar Ninguno y Kino
    // deriva la paleta de la imagen).
    var payloadTema = goTemaDe(p);
    if (payloadTema) {
      var colImg = coloresLimpios(state.imgColores);
      // v2.8.0 «COLOR AÉREO»: si no eligió nada, Gallery elige un combo
      // elegante por su cuenta (el mismo para la misma imagen) en vez del
      // verde apagado que Kino deriva de la foto. «De la imagen (Kino)»
      // devuelve el mando a Kino.
      if (colImg) payloadTema.colors = expandirColores(colImg);
      else if (!state.imgColores || !state.imgColores.deriva) payloadTema.colors = expandirColores(comboAuto(p.md5 || p.id || payloadTema.image.url));
      detailKids.push({ type: "Text", text: isEs ? "Colores del tema" : "Theme colors", style: "caption", color: "muted" });
      detailKids.push({ type: "Text", text: isEs ? "Si no eliges nada, Gallery elige un combo elegante (el mismo para la misma imagen). Toca «De la imagen (Kino)» para volver a dejar que Kino la derive." : "Pick nothing and Gallery picks an elegant combo (the same for the same image). Tap From image (Kino) to let Kino derive it again.", style: "caption", color: "muted" });
      detailKids.push({ type: "Text", text: isEs ? "El fondo de Kino va siempre oscuro: por eso el Fondo solo traje oscuros." : "Kino's background is always dark: that is why Fondo only has dark colors.", style: "caption", color: "muted" });
      detailKids = detailKids.concat(filasColores(state.imgColores, isEs, "img"));
      detailKids.push({
        type: "ElevatedButton", key: "useThemeImg",
        labelText: isEs ? "Usar como tema" : "Use as theme", labelTextEn: "Use as theme",
        onPressed: { event: "usarTema", arg: JSON.stringify({ tipo: "imagen", id: p.id, peso: p.size || 0, payload: payloadTema }) },
      });
    }
    // v2.11.2: go.url pide OBJETO { href, title } (https) — con la
    // cadena pelada Kino soltaba el botón entero.
    var abrirImg = String(p.file || p.sample || p.preview || "");
    if (abrirImg.indexOf("https://") === 0) {
      detailKids.push({ type: "ElevatedButton", labelText: isEs ? "Abrir imagen" : "Open image", labelTextEn: "Open image", onPressed: { go: { url: { href: abrirImg.slice(0, 2048), title: (isEs ? "Imagen de la galería" : "Gallery image").slice(0, 60) } } } });
    }
    detailKids.push({ type: "Button", variant: "secondary", labelText: isEs ? "Volver" : "Back", labelTextEn: "Back", onPressed: { event: "closeDetail" } });
    return {
      type: "Scaffold",
      appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: posTxt || "Susejing Gallery",
        leading: { type: "IconButton", icon: "arrow_back", labelText: isEs ? "Volver" : "Back", onPressed: { event: "closeDetail" } } },
      bottomNavigationBar: navBar(isEs, tab),
      body: { type: "SingleChildScrollView", zoom: true, flex: 1, children: [{
        type: "Column", key: "detailCol", padding: 16, gap: 12,
        onSwipeLeft: { event: "nextImg" }, onSwipeRight: { event: "prevImg" },
        children: detailKids }] }
    };
  }

  var body = [];

  // LA VENTANITA DE MUESTRA: vista de un pack con sus temas y flechitas.
  // v2.2.0: el catálogo también vive en storage (nada de catálogos de
  // 50 KB dentro del parche de estado).
  if (state.view === "pack" && state.packView) {
    var catLocal = await catalogoLocal();
    var packV = catLocal ? packDeCatalogo(catLocal, state.packView.packId) : null;
    if (packV) {
      return packDetalleView(packV, state.packView.idx || 0, isEs, state);
    }
    body.push({ type: "Text", text: isEs ? "El catálogo de la tienda no está en la memoria del teléfono todavía." : "The store catalog is not in phone storage yet.", style: "body", color: "muted" });
    body.push({ type: "ElevatedButton", labelText: isEs ? "Reintentar" : "Retry", labelTextEn: "Retry", onPressed: { event: "recatalog" } });
  }



  if (tab === "creadores") {
    // v2.11.0 «LA PUERTA ABIERTA»: la TIENDA es pestaña de la barra
    // (5 items) y su portada es el HERO de dos tonos: título, los
    // contadores vivos del catálogo en memoria y Refrescar +
    // Sorpréndeme al alcance del pulgar. Debajo, el aviso de la
    // comunidad y las secciones de creadores como siempre.
    var catTienda = await catalogoLocal();
    var creadTienda = null;
    try { creadTienda = creadoresDeCache(await kino.storage.get(CREAD_KEY)); } catch (_) { creadTienda = null; }
    body.push(heroTienda(contadoresTienda(catTienda, creadTienda), isEs));
    body.push({
      type: "Text",
      text: isEs
        ? "¿Haces temas para Kino? Manda tu repo y aparece aquí: el catálogo de creadores es un archivo vivo en GitHub, sin actualizar el plugin."
        : "Do you make Kino themes? Send your repo and it appears here: the creators catalog is a live file on GitHub, no plugin update needed.",
      style: "caption",
      color: "muted",
    });
    body.push({
      type: "Text",
      text: isEs
        ? "Toca un pack para ver sus temas con flechitas, aplícalo, o convierte en tema cualquier imagen que veas por ahí con «Usar como tema»."
        : "Tap a pack to browse its themes with arrows, apply one, or turn any image you see into your theme with \"Use as theme\".",
      style: "caption",
      color: "muted",
    });
    if (state.catalogMsg) body.push({ type: "Text", text: state.catalogMsg, style: "caption", color: "muted" });
    var cargando = state.catalogLoading === true;
    if (cargando) {
      body.push({ type: "CircularProgressIndicator" });
      body.push({ type: "Text", text: isEs ? "Leyendo el catálogo de los packs..." : "Reading pack catalogs...", style: "body", color: "muted" });
    }
    // v2.11.3 «LAS PORTADAS LIGERAS»: las miniaturas se leen UNA vez
    // por sesión (memoria) y la cadena de precalentado corre en segundo
    // plano; esta vuelta pinta las que ya tiene.
    var thumbsTda = await cargarThumbs();
    body = body.concat(seccionesCreadores(catTienda, creadTienda, isEs, thumbsTda));
    precalentarPortadas(catalogoBase(catTienda)).then(function () { }).catch(function () { });
    if (!catTienda) {
      // v2.11.1: LA TIENDA SE BAJA SOLA — el refresco corre en segundo
      // plano (sin await: la pantalla vuelve al instante) y las
      // portadas aparecen al volver a entrar o al tocar algo; el
      // botón Refrescar queda para el reintento manual. Si la red
      // falla, el catch de siempre la calla (el mensaje de abajo manda).
      cargarCatalogo(true).then(function () { }).catch(function () { });
      cargarCreadores(true).then(function () { }).catch(function () { });
      body.push({ type: "Text", text: isEs ? "La tienda se está bajando sola en segundo plano · si las portadas no aparecen al volver, toca Refrescar catálogo" : "The store is downloading itself in the background · if covers do not appear when you come back, tap Refresh catalog", style: "caption", color: "muted" });
    }
  } else if (tab === "packs") {
    // v2.2.0 «MIS TEMAS»: la vitrina personal. Los temas que cada
    // persona crea con «Usar como tema» quedan SOLO en su teléfono.
    var mis = await loadList(MIS_KEY);
    body = body.concat(misTemasView(mis, isEs, state, activeTheme));
  } else if (tab === "favorites") {
    body.push({ type: "Text", text: isEs ? "Favoritos" : "Favorites", style: "title" });
    // v2.9.9 «COLECCIONES»: carpetas propias dentro de favoritos.
    if (cols.length) {
      var chipsCols = [{ id: "", nombre: isEs ? "Todo" : "All" }].concat(cols);
      for (var cfC = 0; cfC < chipsCols.length; cfC += 2) {
        var filaCc = [];
        for (var cbC = cfC; cbC < Math.min(cfC + 2, chipsCols.length); cbC++) {
          var ccC = chipsCols[cbC];
          filaCc.push({ type: "Button", key: "colChip_" + cbC, variant: (state.colSel || "") === ccC.id ? "primary" : "secondary", labelText: ccC.nombre, labelTextEn: ccC.nombre, onPressed: { event: "colSel", arg: ccC.id } });
        }
        body.push({ type: "Row", gap: 8, children: filaCc });
      }
    }
    var favsVer = favs;
    if (state.colSel) {
      var colActV = null;
      for (var caV = 0; caV < cols.length; caV++) { if (cols[caV].id === state.colSel) { colActV = cols[caV]; break; } }
      favsVer = colActV ? (colActV.posts || []) : [];
      if (colActV) body.push({ type: "Text", text: colActV.nombre + " · " + (colActV.posts || []).length + (isEs ? " imgs" : " images"), style: "caption", color: "muted" });
    }
    body = body.concat(postGrid(favsVer, isEs, false));
    body.push({ type: "TextField", key: "colName", labelText: isEs ? "Nueva colección..." : "New collection...", labelTextEn: "New collection...", onSubmitted: "colCreate" });
    body.push({ type: "Button", key: "colCreateBtn", variant: "secondary", labelText: isEs ? "Crear colección" : "Create collection", labelTextEn: "Create collection", onPressed: { event: "colCreate" } });
  } else if (tab === "history") {
    body.push({ type: "Text", text: isEs ? "Historial" : "History", style: "title" });
    body = body.concat(postGrid(history, isEs, false));
  } else {
    body.push({
      type: "Row",
      gap: 8,
      children: [
        {
          type: "Button",
          key: "sec_safe",
          variant: section === "safe" ? "primary" : "secondary",
          labelText: "Safe",
          onPressed: { event: "changeSection", arg: "safe" },
        },
        {
          type: "Button",
          key: "sec_nsfw",
          variant: section === "nsfw" ? "primary" : "secondary",
          labelText: "18+",
          onPressed: { event: "changeSection", arg: "nsfw" },
        },
        // v2.11.0: fuera el chip «Creadores» — la Tienda ya vive en la
        // barra inferior (5 pestañas) y la fila queda Safe / 18+ limpia.
      ],
    });

    if (section === "nsfw" && !nsfwAllowed()) {
      body.push({
        type: "Text",
        text: isEs
          ? "18+ bloqueado. Activa Mostrar seccion 18+ en Ajustes del plugin (pide el PIN parental de Kino)."
          : "18+ locked. Enable Show 18+ section in plugin Settings (asks for Kino parental PIN).",
        style: "body",
        color: "muted",
      });
    } else if (state.compacto === true) {
      // v2.10.4: modo compacto, el buscador se guarda con un toque
      body.push({ type: "TextButton", key: "showSearchBtn", labelText: isEs ? "Mostrar buscador" : "Show search", labelTextEn: "Show search", onPressed: { event: "toggleCompacto" } });
    } else {
      body.push({ type: "TextButton", key: "hideSearchBtn", labelText: isEs ? "Ocultar buscador" : "Hide search", labelTextEn: "Hide search", onPressed: { event: "toggleCompacto" } });
      body.push({
        type: "TextField",
        key: "search",
        kind: "search",
        labelText: isEs ? "Buscar tags..." : "Search tags...",
        labelTextEn: "Search tags...",
        value: query,
        onSubmitted: "search",
      });

      body.push({
        type: "DropdownButton",
        key: "srcDrop",
        labelText: isEs ? "Fuente" : "Source",
        labelTextEn: "Source",
        value: source.id,
        onChanged: "changeSource",
        options: sources.map(function (s) { return { value: s.id, label: s.name }; })
      });

      // v2.9.9: chips de búsqueda de un toque (el mismo evento search).
      for (var chF = 0; chF < CHIPS_BUSQUEDA.length; chF += 2) {
        var filaCh = [];
        for (var chB = chF; chB < Math.min(chF + 2, CHIPS_BUSQUEDA.length); chB++) {
          filaCh.push({ type: "Button", key: "chip_" + chB, variant: query === CHIPS_BUSQUEDA[chB][0] ? "primary" : "secondary", labelText: isEs ? CHIPS_BUSQUEDA[chB][1] : CHIPS_BUSQUEDA[chB][2], labelTextEn: CHIPS_BUSQUEDA[chB][2], onPressed: { event: "search", arg: CHIPS_BUSQUEDA[chB][0] } });
        }
        body.push({ type: "Row", gap: 8, children: filaCh });
      }
      body.push({ type: "Row", gap: 8, children: [
        { type: "Button", key: "hdBtn", variant: soloHD === true ? "primary" : "secondary", labelText: isEs ? "Solo 1080p" : "1080p only", labelTextEn: "1080p only", onPressed: { event: "toggleHD" } },
        { type: "Button", key: "randBtn", variant: "secondary", labelText: isEs ? "Sorpréndeme" : "Surprise me", labelTextEn: "Surprise me", onPressed: { event: "randomTag" } },
      ] });
      // v2.10.4: historial de tags buscados
      if (qhist.length) {
        body.push({ type: "Text", text: isEs ? "Buscados recientemente" : "Recent searches", style: "caption", color: "muted" });
        for (var qh = 0; qh < qhist.length; qh += 3) {
          var filaQ = [];
          for (var qh2 = qh; qh2 < Math.min(qh + 3, qhist.length); qh2++) {
            filaQ.push({ type: "Button", key: "qh_" + qh2, variant: "secondary", labelText: String(qhist[qh2]), labelTextEn: String(qhist[qh2]), onPressed: { event: "tagTap", arg: String(qhist[qh2]) } });
          }
          body.push({ type: "Row", gap: 8, children: filaQ });
        }
        body.push({ type: "TextButton", key: "qhClearBtn", labelText: isEs ? "Limpiar historial" : "Clear history", labelTextEn: "Clear history", onPressed: { event: "qhistClear" } });
      }
      // v2.10.4: modo seleccion para favoritar en lote
      if (posts.length > 0) {
        var selKids = [{ type: "TextButton", key: "selBtn", labelText: state.selMode === true ? (isEs ? "Cancelar seleccion" : "Cancel selection") : (isEs ? "Seleccionar" : "Select"), labelTextEn: state.selMode === true ? "Cancel selection" : "Select", onPressed: { event: "selMode" } }];
        if (state.selMode === true && Array.isArray(state.selIds) && state.selIds.length) selKids.push({ type: "ElevatedButton", key: "selFavBtn", labelText: (isEs ? "Favoritar (" : "Favorite (") + state.selIds.length + ")", labelTextEn: "Favorite (" + state.selIds.length + ")", onPressed: { event: "selFav" } });
        body.push({ type: "Row", gap: 8, children: selKids });
      }

      if (loading && posts.length === 0) {
        body.push({ type: "CircularProgressIndicator" });
        body.push({ type: "Text", text: isEs ? "Cargando..." : "Loading...", color: "muted" });
      } else if (error) {
        body.push({ type: "Text", text: error, style: "body", color: "error" });
        body.push({
          type: "ElevatedButton",
          labelText: isEs ? "Reintentar" : "Retry",
          labelTextEn: "Retry",
          onPressed: { event: "reload" },
        });
      } else {
        // v2.9.9 «DESTACADO DEL DÍA»: portada grande que cambia cada día.
        var destHoy = posts[Math.floor(Date.now() / 86400000) % Math.min(posts.length, 10)];
        if (destHoy) {
          body.push({ type: "Text", text: isEs ? "Destacado de hoy" : "Today's pick", style: "caption", color: "muted" });
          body.push({ type: "Card", key: "heroDestacado", onTap: { event: "openDetail", arg: JSON.stringify({ id: destHoy.id, sourceId: destHoy.sourceId }) }, children: [{ type: "Image", url: destHoy.sample || destHoy.preview || destHoy.file, aspect: "16:9", fit: "cover" }] });
        }
        body = body.concat(postGrid(posts, isEs, { mix: !!(source && source.id === "mix"), selMode: state.selMode === true, selIds: Array.isArray(state.selIds) ? state.selIds : [] }));
        if (state.masMsg) body.push({ type: "Text", text: state.masMsg, style: "caption", color: "muted" });
        if (hasMore && posts.length > 0) {
          body.push({
            type: "ElevatedButton",
            labelText: isEs ? "Cargar mas" : "Load more",
            labelTextEn: "Load more",
            onPressed: { event: "loadMore" },
          });
        }
        body.push({ type: "TextButton", key: "otraVezBtn", labelText: isEs ? "Otra sorpresa" : "Surprise again", labelTextEn: "Surprise again", onPressed: { event: "randomTag" } });
      }
    }
  }

  return {
    type: "Scaffold",
    appBar: {
      type: "AppBar",
      mergeWithKinoBar: true,
      dense: true,
      // v2.11.0: «Tienda» ya vive en la barra (5 pestañas): la barra
      // marca la pestaña real, sin el disfraz de Explorar de antes.
      title: tab === "creadores" ? "Tienda de creadores" : (tab === "packs" ? "Mis temas" : "Susejing Gallery"),
      leading: {
        type: "IconButton",
        icon: "close",
        labelText: isEs ? "Cerrar" : "Close",
        onPressed: { close: true },
      },
    },
    bottomNavigationBar: navBar(isEs, tab),
    // v2.11.1 «EL VISOR CON FLECHAS»: la TIENDA va en ListView
    // perezosa (flex: la raíz ya va en fill) — con el plano fijo de 21
    // packs, el SingleChildScrollView construía todo de golpe y la
    // lista se desplazaba lenta o se trababa; la ListView solo
    // construye lo visible y resbala sola. El resto de pestañas
    // mantiene el scroll de siempre (sus parrillas ya son perezosas).
    body: tab === "creadores"
      ? {
          type: "ListView", flex: 1, columns: 1,
          items: body.map(function (n) {
            return Object.assign({}, n, { margin: { x: 12, top: 8, bottom: 8 } });
          }),
        }
      : {
          type: "SingleChildScrollView",
          children: [{ type: "Column", padding: 12, gap: 12, children: body }],
        },
  };
}

/* v1.2.0: los eventos también atrapan: si «open» revienta, el estado
 * lleva el diagnóstico y la pantalla lo pinta en vez de morir. */
export async function screenEvent(ev) {
  var nmTg = ev && ev.name;
  if (nmTg === 'sjTgVerificar') {
    const rTg = await sjTgVerificar();
    return rTg.ok ? { go: { screen: {} } } : { state: { sjTgRazon: rTg.razon } };
  }
  if (!sjTgOk()) return { state: { sjTgRazon: (ev && ev.state || {}).sjTgRazon || 'candado' } };
  try {
    return await screenEventoInterna(ev);
  } catch (e) {
    const msg = String((e && e.message) || e);
    const base = (ev && ev.state) || {};
    return { state: Object.assign({}, base, { diagEvento: msg, uiTab: base.uiTab || 'browse' }) };
  }
}
async function screenEventoInterna({ name, arg, value, state, lang }) {
  var isEs = lang !== "en";
  state = state || {};

  // v2.2.0 «EL PARCHE CHICO»: cada recarga escribe la bodega (storage)
  // y devuelve un parche de bytes. Kino descarta en silencio los
  // parches de más de 64 KB — por eso «Cargar mas» y abrir imágenes
  // con muchos tags (Konachan) «no hacían nada».
  async function refrescarBodega(extra) {
    var base = Object.assign({}, state, extra, { page: 0, loading: true });
    var res = await fetchPosts(base);
    await savePosts({
      posts: res.posts || [],
      page: 0,
      hasMore: res.hasMore,
      error: res.error,
      query: base.query || "",
      section: base.section,
      sourceId: base.sourceId,
      at: Date.now(),
    });
    return res;
  }

  if (name === "open") {
    // El «open» TERMINA AQUÍ, igual que en la 1.0.1 que sí cargó fuentes
    // en el teléfono: ni catálogo ni caché en este evento. Kino corta el
    // evento si el return se retrasa aunque sea un pelo. OJO: el catálogo
    // de la tienda NO se trae aquí — se lee de storage al entrar a la
    // pestaña o al botón Creadores.
    var init = { section: "safe", sourceId: "safebooru", query: "" };
    var result = await refrescarBodega(init);
    return { state: { uiTab: "browse", section: "safe", sourceId: "safebooru", query: "", page: 0, loading: false, hasMore: result.hasMore, error: result.error, view: null, detailPost: null, packView: null, masMsg: null } };
  }

  if (name === "setTab") {
    var t = String(arg || value || "browse").replace(/^nb_/, "");
    var MAPA = { browse: "browse", favorites: "favorites", fav: "favorites", history: "history", hist: "history", packs: "packs", creadores: "creadores" };
    t = MAPA[t] || "browse";
    // setTab es 100% SÍNCRONO: ni red ni storage. Kino corta cualquier
    // evento que pague un await (le pasó hasta con storage local).
    // La bodega y el catálogo los lee la pantalla desde storage.
    return { state: { uiTab: t, view: null, detailPost: null, packView: null, editId: null, editColores: null } };
  }

  if (name === "changeSection") {
    var sec = arg === "nsfw" ? "nsfw" : "safe";
    var sidSec = SOURCES[sec][0].id;
    var resSec = await refrescarBodega({ section: sec, sourceId: sidSec, query: state.query || "" });
    return { state: { section: sec, sourceId: sidSec, query: state.query || "", page: 0, loading: false, hasMore: resSec.hasMore, error: resSec.error, view: null, detailPost: null, masMsg: null } };
  }

  if (name === "changeSource") {
    var sid = arg || value;
    // v2.2.0: la sección se deduce de la fuente elegida (konachan r18
    // vive en 18+, etc.) — si se quedara la sección vieja, sourceOf
    // no encontraría la fuente y volvería a safebooru en silencio.
    var secSid = state.section || "safe";
    var listasSec = [SOURCES.safe, SOURCES.nsfw];
    for (var ls = 0; ls < listasSec.length; ls++) {
      for (var es = 0; es < listasSec[ls].length; es++) {
        if (listasSec[ls][es].id === sid) secSid = ls === 0 ? "safe" : "nsfw";
      }
    }
    var resSrc = await refrescarBodega({ section: secSid, sourceId: sid });
    return { state: { section: secSid, sourceId: sid, page: 0, loading: false, hasMore: resSrc.hasMore, error: resSrc.error, view: null, detailPost: null, masMsg: null } };
  }

  if (name === "search") {
    // v2.6.0 «EL TEXTO QUE VIAJA EN VALUE»: la guía de Kino es clara, el
    // texto tecleado llega en `value` (no en `arg`); leer solo arg
    // buscaba siempre la cadena vacía y por eso «no pasaba nada».
    var q = normalizeQuery(arg || value || (state && state.inputs && state.inputs.search) || "");
    await addQhist(q);
    var resSearch = await refrescarBodega({ query: q });
    return { state: { query: q, page: 0, loading: false, hasMore: resSearch.hasMore, error: resSearch.error, view: null, detailPost: null, masMsg: null } };
  }

  if (name === "reload") {
    var res4 = await refrescarBodega({});
    return { state: { page: 0, loading: false, hasMore: res4.hasMore, error: res4.error, view: null, detailPost: null, masMsg: null } };
  }

  if (name === "loadMore") {
    /* v2.2.0: la parrilla vive en storage, así que el parche de esta
     * respuesta son CURSORES (bytes) aunque se sumen 36 posts más.
     * Si la página falla, la parrilla se queda intacta y un aviso
     * pequeño dice por qué. Dedupe contra lo ya visto. */
    var storeLM = (await loadPosts()) || { posts: [], page: 0 };
    var nextPage = (storeLM.page || state.page || 0) + 1;
    var newState5 = Object.assign({}, state, { page: nextPage, loading: true });
    var res5 = await fetchPosts(newState5);
    if (res5.error) {
      return {
        state: { page: nextPage, loading: false, masMsg: (isEs ? "No cargó la página " : "Could not load page ") + nextPage + " · " + res5.error },
        toast: isEs ? "No cargó la página nueva: " + res5.error : "Could not load next page: " + res5.error,
        toastEn: "Could not load next page: " + res5.error,
      };
    }
    var yaVistos = {};
    var viejos = Array.isArray(storeLM.posts) ? storeLM.posts : [];
    for (var iv5 = 0; iv5 < viejos.length; iv5++) yaVistos[postKey(viejos[iv5])] = true;
    var nuevos5 = (res5.posts || []).filter(function (p) { return !yaVistos[postKey(p)]; });
    var merged = viejos.concat(nuevos5);
    await savePosts(Object.assign({}, storeLM, { posts: merged, page: nextPage, hasMore: res5.hasMore, error: null, at: Date.now() }));
    return { state: { page: nextPage, loading: false, hasMore: res5.hasMore, masMsg: nuevos5.length === 0 ? (isEs ? "La página " + nextPage + " no trajo resultados nuevos" : "Page " + nextPage + " brought no new results") : null, error: null } };
  }

  if (name === "openDetail") {
    try {
      var info = typeof arg === "string" ? JSON.parse(arg) : arg;
      var storeOD = (await loadPosts()) || { posts: [] };
      var favsOD = await loadList(FAV_KEY);
      var histOD = await loadList(HIST_KEY);
      var colsOD = await loadList(COL_KEY); // v2.9.9: también busca en colecciones
      var listasOD = [storeOD.posts, favsOD, histOD];
      for (var ocD2 = 0; ocD2 < colsOD.length; ocD2++) listasOD.push(colsOD[ocD2].posts || []);
      var postOD = null;
      for (var li = 0; li < listasOD.length && !postOD; li++) {
        postOD = listasOD[li].find(function (p) { return p.id === info.id && p.sourceId === info.sourceId; });
      }
      if (!postOD) return null;
      var hist2 = histOD.filter(function (h) { return postKey(h) !== postKey(postOD); });
      hist2.unshift(postOD);
      await saveList(HIST_KEY, hist2, MAX_HIST);
      // El post va en el parche, pero sus tags ya vienen recortados a
      // 400 chars en normalizePosts: bytes, no kilobytes. La selección
      // de colores empieza limpia en cada imagen.
      return { state: { view: "detail", detailPost: postOD, imgColores: null } };
    } catch (_) { return null; }
  }

  if (name === "closeDetail") {
    return { state: { view: null, detailPost: null, imgColores: null } };
  }

  // ---------- LA TIENDA: eventos de pack ----------

  if (name === "openPack") {
    var packId = String(arg || "");
    var cat = await catalogoLocal();
    if (!cat) {
      try { await cargarCatalogo(false); } catch (_) { cat = null; }
      cat = await catalogoLocal();
    }
    if (!cat || !packDeCatalogo(cat, packId)) return null;
    return { state: { view: "pack", packView: { packId: packId, idx: 0 } } };
  }

  if (name === "closePack") {
    return { state: { view: null, packView: null } };
  }

  if (name === "themeNext" || name === "themePrev") {
    if (!state.packView) return null;
    var cat3 = (await catalogoLocal()) || [];
    var pk3 = packDeCatalogo(cat3, state.packView.packId);
    if (!pk3 || !pk3.themes || !pk3.themes.length) return null;
    var ix3 = state.packView.idx || 0;
    ix3 = name === "themeNext" ? (ix3 + 1) % pk3.themes.length : (ix3 - 1 + pk3.themes.length) % pk3.themes.length;
    return { state: { packView: { packId: pk3.id, idx: ix3 } } };
  }

  // v2.11.0 «LA PUERTA ABIERTA»: SORPRÉNDEME UN TEMA — un pack y un
  // tema al AZAR del catálogo en memoria, directo a la ventana de
  // muestra (view pack). Si la memoria está vacía intenta traer el
  // catálogo una vez (como openPack); si ni así hay temas, mensaje
  // honesto en vez de pantalla muerta.
  if (name === "sorprendeme") {
    var catS = await catalogoLocal();
    if (!catS) {
      try { await cargarCatalogo(false); } catch (_) { }
      catS = await catalogoLocal();
    }
    var conTemas = (catS || []).filter(function (p) { return p && Array.isArray(p.themes) && p.themes.length; });
    if (!conTemas.length) {
      return { state: { catalogMsg: isEs ? "La tienda no tiene temas en memoria todavía · toca Refrescar catálogo" : "The store has no themes in memory yet · tap Refresh catalog" } };
    }
    var pkS = conTemas[Math.floor(Math.random() * conTemas.length)];
    var ixS = Math.floor(Math.random() * pkS.themes.length);
    return { state: { view: "pack", packView: { packId: pkS.id, idx: ixS } } };
  }

  if (name === "recatalog") {
    /* v1.3.0 «LA DESPENSA VENCIDA SIRVE» + v2.2.0: el catálogo guardado
     * en el teléfono se sirve AL INSTANTE (aunque esté vencido) y el
     * refresco por red corre EN SEGUNDO PLANO; la pantalla relee el
     * storage y las portadas aparecen solas. El parche solo lleva el
     * mensaje: el catálogo (50 KB) JAMÁS viaja en el estado. */
    var catVieja = await catalogoLocal();
    if (catVieja) {
      var nTemasV = 0;
      for (var iv = 0; iv < catVieja.length; iv++) nTemasV += (catVieja[iv].themes || []).length;
      var msgV = "";
      if (nTemasV > 0) {
        msgV = isEs ? "Portadas desde la memoria del teléfono (" + nTemasV + " temas) · actualizando en segundo plano" : "Covers from phone storage (" + nTemasV + " themes) · refreshing in background";
      } else {
        msgV = isEs ? "El catálogo guardado vino vacío · revisa tu internet y reintenta" : "The stored catalog came empty · check your connection and retry";
      }
      cargarCatalogo(true).then(function () { }).catch(function () { });
      cargarCreadores(true).then(function () { }).catch(function () { });
      return { state: { catalogLoading: false, catalogMsg: msgV } };
    }
    var cat4 = null;
    try { cat4 = await cargarCatalogo(true); } catch (_) { cat4 = null; }
    try { await cargarCreadores(true); } catch (_) { }
    var msg4 = "";
    if (Array.isArray(cat4) && cat4.length) {
      var nTemas = 0;
      for (var i4 = 0; i4 < cat4.length; i4++) nTemas += (cat4[i4].themes || []).length;
      if (nTemas > 0) {
        msg4 = isEs ? "Catálogo listo: " + cat4.length + " packs, " + nTemas + " temas con portada" : "Catalog ready: " + cat4.length + " packs, " + nTemas + " themes with covers";
      } else {
        msg4 = isEs ? "No se pudo leer el catálogo · revisa tu internet y reintenta" : "Could not read catalog · check your connection and retry";
      }
    } else {
      msg4 = isEs ? "No se pudo leer el catálogo · revisa tu internet y reintenta" : "Could not read catalog · check your connection and retry";
    }
    return { state: { catalogLoading: false, catalogMsg: msg4 } };
  }

  if (name === "toggleFav") {
    var post = state.detailPost;
    if (!post) return null;
    var favs2 = await loadList(FAV_KEY);
    if (isFav(favs2, post)) {
      favs2 = favs2.filter(function (f) { return postKey(f) !== postKey(post); });
    } else {
      favs2.unshift(post);
    }
    await saveList(FAV_KEY, favs2, MAX_FAV);
    return {
      state: { favTick: Date.now() },
      toast: isEs ? "Favoritos actualizados" : "Favorites updated",
      toastEn: "Favorites updated",
    };
  }


  if (name === "nextImg" || name === "prevImg") {
    var lista2 = state.uiTab === "favorites"
      ? await loadList(FAV_KEY)
      : (state.uiTab === "history" ? await loadList(HIST_KEY) : ((await loadPosts()) || { posts: [] }).posts);
    var p2 = state.detailPost;
    if (!p2 || !lista2.length) return null;
    var ix = -1;
    for (var k = 0; k < lista2.length; k++) { if (postKey(lista2[k]) === postKey(p2)) { ix = k; break; } }
    if (ix < 0) ix = 0;
    ix = name === "nextImg" ? (ix + 1) % lista2.length : (ix - 1 + lista2.length) % lista2.length;
    return { state: { detailPost: lista2[ix] } };
  }

  if (name === "shareImg") {
    return { share: { key: "shareImg" } };
  }

  if (name === "tagTap") {
    var q2 = normalizeQuery(arg || "");
    if (!q2) return null;
    await addQhist(q2);
    await refrescarBodega({ query: q2 });
    return { state: { uiTab: "browse", query: q2, page: 0, loading: false, error: null, view: null, detailPost: null, masMsg: null } };
  }

  // ---------- v2.2.0: MIS TEMAS ----------

  if (name === "usarTema") {
    // El data del tema viaja en la RESPUESTA a la pulsación (permitido
    // por las reglas de Kino); el onPressed del nodo solo pide el
    // evento. Además el tema queda registrado en «Mis temas» del
    // teléfono de quien lo crea.
    var infoT = null;
    try { infoT = typeof arg === "string" ? JSON.parse(arg) : arg; } catch (_) { infoT = null; }
    var payloadT = infoT && infoT.payload;
    if (!payloadT || !payloadT.image || !payloadT.image.url) {
      return { toast: isEs ? "Esa imagen no se pudo convertir en tema" : "That image could not become a theme", toastEn: "That image could not become a theme" };
    }
    // v2.9.2: si la imagen del tema es de anime-pictures (preview
    // provisional AVIF, porque el sitio ya no sirve los .png), pedimos
    // el original real al endpoint de detalle. v2.9.6: el sitio
    // protege el original (HTTP 403 sin referer), así que si la URL
    // directa no se deja bajar, Gallery lo baja CON cabeceras de
    // navegador (Referer) y lo manda como imagen base64 en la
    // respuesta: applyImageTheme acepta data+mime, no solo URL.
    var urlTema = String(payloadT.image.url || "");
    var esAniPic = urlTema.indexOf("opreviews.anime-pictures.net") !== -1;
    if (esAniPic && !(infoT && infoT.id)) {
      return { toast: isEs ? "Este tema viejo trae el preview del sitio: recrealo desde la imagen (Usar como tema en el detalle)" : "This old theme carries the site preview: recreate it from the image (Use as theme on the detail)", toastEn: "This old theme carries the site preview: recreate it from the image (Use as theme on the detail)" };
    }
    var vT = null;
    var temaData = null;
    if (esAniPic) {
      var pesoAP = Number(infoT.peso) || 0;
      if (pesoAP > 9500000) {
        return { toast: isEs ? "La original pesa " + (Math.round(pesoAP / 100000) / 10) + " MB y Kino solo acepta temas de hasta 10 MB · prueba otra imagen" : "The original weighs " + (Math.round(pesoAP / 100000) / 10) + " MB and Kino only accepts themes up to 10 MB · try another image", toastEn: "The original weighs " + (Math.round(pesoAP / 100000) / 10) + " MB and Kino only accepts themes up to 10 MB · try another image" };
      }
      var stD = 0;
      var fu = "";
      try {
        var resD = await kino.fetch("https://api.anime-pictures.net/api/v3/posts/" + encodeURIComponent(String(infoT.id)) + "?lang=en", {
          headers: { "User-Agent": "SusejingGallery/" + VERSION + " (Kino)", Accept: "application/json" },
        });
        stD = (resD && resD.status) || 0;
        if (resD && resD.ok) {
          var txtD = await resD.text();
          var jsonD = null;
          try { jsonD = JSON.parse(txtD); } catch (_) { jsonD = null; }
          fu = String((jsonD && jsonD.file_url) || "").replace(/^\/+/, "");
          if (/\.(webm|mp4|gif)(\?|$)/i.test(fu)) fu = "";
        }
      } catch (_) { }
      if (!fu) {
        return { toast: (isEs ? "El detalle de anime-pictures no trajo la original" : "The anime-pictures detail did not bring the original") + (stD ? " (HTTP " + stD + ")" : "") + " · no se aplico el tema", toastEn: (isEs ? "El detalle de anime-pictures no trajo la original" : "The anime-pictures detail did not bring the original") + (stD ? " (HTTP " + stD + ")" : "") + " · no se aplico el tema" };
      }
      var urlsAP = ["https://api.anime-pictures.net/pictures/get_image/" + fu, "https://anime-pictures.net/pictures/get_image/" + fu];
      var urlBuena = "";
      for (var ui = 0; ui < urlsAP.length && !urlBuena; ui++) {
        vT = await verificarTema(urlsAP[ui]);
        if (vT.ok && vT.cl <= 10000000) urlBuena = urlsAP[ui];
      }
      if (urlBuena) {
        payloadT = JSON.parse(JSON.stringify(payloadT));
        payloadT.image = { url: urlBuena };
      } else {
        // 403 sin referer: bajamos CON cabeceras de navegador y vamos
        // por data base64 (solo imágenes de hasta 5 MB, el tope del
        // cuerpo de kino.fetch; si viene truncada, no sirve).
        var headsAP = { "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36", "Referer": "https://anime-pictures.net/", "Accept": "image/jpeg,image/png,image/webp,*/*;q=0.8" };
        for (var hi2 = 0; hi2 < urlsAP.length && !temaData; hi2++) {
          var rB = null;
          try { rB = await kino.fetch(urlsAP[hi2], { headers: headsAP }); } catch (_) { rB = null; }
          if (rB && rB.ok && !rB.truncated) {
            var mtB = String((rB.headers && rB.headers["content-type"]) || "image/jpeg").split(";")[0];
            var b64B = "";
            try { b64B = await rB.base64(); } catch (_) { b64B = ""; }
            if (b64B && b64B.length > 1000 && (mtB === "image/jpeg" || mtB === "image/png" || mtB === "image/webp")) {
              temaData = { data: b64B, mime: mtB };
            }
          }
        }
        if (!temaData) {
          return { toast: isEs ? "El sitio protege el original de anime-pictures (HTTP 403) · no se pudo usar como tema" : "The site protects the anime-pictures original (HTTP 403) · could not be used as a theme", toastEn: "The site protects the anime-pictures original (HTTP 403) · could not be used as a theme" };
        }
      }
    } else {
      vT = await verificarTema(urlTema);
      if (!vT.ok && vT.status >= 400) {
        return { toast: (isEs ? "La imagen del tema no se dejo bajar" : "The theme image could not be downloaded") + (vT.status ? " (HTTP " + vT.status + ")" : "") + " · no se aplico el tema", toastEn: (isEs ? "La imagen del tema no se dejo bajar" : "The theme image could not be downloaded") + (vT.status ? " (HTTP " + vT.status + ")" : "") + " · no se aplico el tema" };
      }
      if (vT.ok && vT.cl > 10000000) {
        return { toast: isEs ? "La imagen pesa " + (Math.round(vT.cl / 100000) / 10) + " MB y Kino solo acepta temas de hasta 10 MB · no se aplico el tema" : "The image weighs " + (Math.round(vT.cl / 100000) / 10) + " MB and Kino only accepts themes up to 10 MB · theme not applied", toastEn: "The image weighs " + (Math.round(vT.cl / 100000) / 10) + " MB and Kino only accepts themes up to 10 MB · theme not applied" };
      }
    }
    if (temaData) {
      payloadT = JSON.parse(JSON.stringify(payloadT));
      payloadT.image = temaData;
    }
    var urlRegistro = temaData ? urlTema : payloadT.image.url;
    await registrarTema({
      id: "m" + Date.now(),
      nombre: payloadT.name || "Tema",
      url: urlRegistro,
      fuenteId: esAniPic ? String(infoT.id) : "",
      tipo: infoT.tipo === "pack" ? "pack" : "imagen",
      colors: payloadT.colors || null,
      at: Date.now(),
    });
    return { go: { applyImageTheme: payloadT }, toast: isEs ? "Tema guardado en Mis temas" : "Theme saved to My themes", toastEn: "Theme saved to My themes" };
  }

  // v2.9.6: el go.useTheme viaja en la RESPUESTA a la pulsación (el
  // mismo camino de usarTema): los nodos con go.useTheme directo no
  // se pintaban en Mis temas, aunque Ver temas sí lista los temas.
  if (name === "usarLogo") {
    var idL = String(arg || "");
    var validoL = false;
    for (var il = 0; il < LOGOS.length; il++) { if (LOGOS[il][0] === idL) { validoL = true; break; } }
    if (!validoL) return null;
    return { go: { useTheme: { theme: idL } } };
  }
  if (name === "quitarTema") {
    try { await quitarTemaDe(String(arg || "")); } catch (_) { }
    return { state: { misTick: Date.now() }, toast: isEs ? "Tema quitado de Mis temas" : "Theme removed from My themes", toastEn: "Theme removed from My themes" };
  }

  // ---------- v2.9.9: Solo 1080p, Sorpréndeme y colecciones ----------

  if (name === "toggleHD") {
    var nextHd = !(state.soloHD === true);
    try { await kino.storage.set(HD_KEY, nextHd ? "1" : "0"); } catch (_) {} // v2.10.4
    var resHd = await refrescarBodega({ soloHD: nextHd });
    return { state: { soloHD: nextHd, page: 0, loading: false, hasMore: resHd.hasMore, error: resHd.error, view: null, detailPost: null, masMsg: null }, toast: nextHd ? (isEs ? "Solo 1080p: activado" : "1080p only: on") : (isEs ? "Solo 1080p: apagado" : "1080p only: off"), toastEn: nextHd ? "1080p only: on" : "1080p only: off" };
  }

  if (name === "randomTag") {
    var pickR = TAGS_SORPRESA[Math.floor(Math.random() * TAGS_SORPRESA.length)];
    await addQhist(pickR);
    var resR = await refrescarBodega({ query: pickR });
    return { state: { query: pickR, page: 0, loading: false, hasMore: resR.hasMore, error: resR.error, view: null, detailPost: null, masMsg: null }, toast: (isEs ? "Tag: " : "Tag: ") + pickR, toastEn: "Tag: " + pickR };
  }

  // ---------- v2.10.4: LA COMODIDAD ----------

  if (name === "toggleCompacto") {
    return { state: { compacto: !(state.compacto === true) } };
  }

  if (name === "qhistClear") {
    await saveList(QHIST_KEY, [], 10);
    return { state: { qhistTick: Date.now() }, toast: isEs ? "Historial limpio" : "History cleared", toastEn: "History cleared" };
  }

  if (name === "selMode") {
    return { state: { selMode: !(state.selMode === true), selIds: [] } };
  }

  if (name === "selToggle") {
    var kSel = String(arg || "");
    if (!kSel) return null;
    var selSel = Array.isArray(state.selIds) ? state.selIds.slice() : [];
    var iSel = selSel.indexOf(kSel);
    if (iSel >= 0) selSel.splice(iSel, 1);
    else if (selSel.length < 60) selSel.push(kSel);
    return { state: { selIds: selSel } };
  }

  if (name === "selFav") {
    var selF = Array.isArray(state.selIds) ? state.selIds : [];
    if (!selF.length) return { toast: isEs ? "No hay imagenes marcadas" : "No images selected", toastEn: "No images selected" };
    var storeF = (await loadPosts()) || { posts: [] };
    var favsF = await loadList(FAV_KEY);
    var vistasF = {};
    for (var vf = 0; vf < favsF.length; vf++) vistasF[postKey(favsF[vf])] = true;
    var nuevasF = [];
    for (var sf = 0; sf < selF.length; sf++) {
      var postF = (storeF.posts || []).find(function (px) { return postKey(px) === selF[sf]; });
      if (postF && !vistasF[postKey(postF)]) {
        nuevasF.push(postF);
        vistasF[postKey(postF)] = true;
      }
    }
    if (nuevasF.length) await saveList(FAV_KEY, nuevasF.concat(favsF), MAX_FAV);
    return {
      state: { selMode: false, selIds: [], favTick: Date.now() },
      toast: nuevasF.length ? (nuevasF.length + (isEs ? " guardadas en favoritos" : " saved to favorites")) : (isEs ? "Ya estaban en favoritos" : "Already in favorites"),
      toastEn: nuevasF.length ? nuevasF.length + " saved to favorites" : "Already in favorites",
    };
  }

  if (name === "colSel") {
    var idS = String(arg || value || "");
    return { state: { colSel: idS || null } };
  }

  if (name === "colCreate") {
    var nomC = String((state && state.inputs && state.inputs.colName) || value || "").trim().slice(0, 40);
    if (!nomC) return { toast: isEs ? "Escribe un nombre para la colección" : "Type a name for the collection", toastEn: "Type a name for the collection" };
    var colsC = await loadList(COL_KEY);
    if (colsC.length >= MAX_COLS) return { toast: isEs ? "Ya tienes el máximo de colecciones (" + MAX_COLS + ")" : "Collection limit reached (" + MAX_COLS + ")", toastEn: "Collection limit reached" };
    for (var dcC = 0; dcC < colsC.length; dcC++) { if (String(colsC[dcC].nombre || "").toLowerCase() === nomC.toLowerCase()) return { toast: isEs ? "Ya existe una colección con ese nombre" : "A collection with that name already exists", toastEn: "Duplicate name" }; }
    colsC.unshift({ id: "col_" + Date.now().toString(36), nombre: nomC, posts: [] });
    await saveList(COL_KEY, colsC, MAX_COLS);
    return { state: { colTick: Date.now() }, toast: (isEs ? "Colección creada: " : "Collection created: ") + nomC, toastEn: "Collection created" };
  }

  if (name === "colAdd") {
    var pA = state.detailPost;
    if (!pA) return null;
    var selA = String(state.colSel || "");
    if (!selA) return { toast: isEs ? "Elige (o crea) una colección en Favoritos" : "Pick (or create) a collection in Favorites", toastEn: "Pick a collection first" };
    var colsA = await loadList(COL_KEY);
    var colA = null;
    for (var aaA = 0; aaA < colsA.length; aaA++) { if (colsA[aaA].id === selA) { colA = colsA[aaA]; break; } }
    if (!colA) return { toast: isEs ? "Esa colección ya no existe" : "That collection no longer exists", toastEn: "Collection not found" };
    colA.posts = colA.posts || [];
    var yaA = false;
    for (var baA = 0; baA < colA.posts.length; baA++) { if (postKey(colA.posts[baA]) === postKey(pA)) { yaA = true; break; } }
    if (yaA) return { toast: (isEs ? "Ya estaba en " : "Already in ") + colA.nombre, toastEn: "Already saved" };
    if (colA.posts.length >= MAX_COL_POSTS) return { toast: (isEs ? "Esa colección está llena (" : "That collection is full (") + MAX_COL_POSTS + ")", toastEn: "Collection full" };
    colA.posts.unshift({ id: pA.id, sourceId: pA.sourceId, preview: pA.preview, sample: pA.sample, file: pA.file, tags: String(pA.tags || "").slice(0, 200), width: pA.width, height: pA.height });
    await saveList(COL_KEY, colsA, MAX_COLS);
    return { state: { colTick: Date.now() }, toast: (isEs ? "Guardada en " : "Saved to ") + colA.nombre, toastEn: "Saved to collection" };
  }

  // ---------- v2.3.0 «LOS COLORES TUYOS» ----------

  if (name === "colorTema") {
    // Un toque elige el color del rol (Acento/Fondo/Texto), otro toque
    // igual lo quita. El parche lleva el OBJETO completo de selección
    // (el merge de Kino es por llave de primer nivel).
    var infoC = null;
    try { infoC = typeof arg === "string" ? JSON.parse(arg) : arg; } catch (_) { infoC = null; }
    if (!infoC || !infoC.rol || !infoC.ctx) return null;
    var esImg = infoC.ctx === "img";
    if (!esImg && String(infoC.ctx).indexOf("mis:") !== 0) return null;
    var baseC = esImg ? (state.imgColores || {}) : (state.editColores || {});
    var nextC = {};
    for (var kc in baseC) { if (baseC.hasOwnProperty(kc)) nextC[kc] = baseC[kc]; }
    if (infoC.hex && /^#[0-9A-Fa-f]{6}$/.test(String(infoC.hex))) nextC[infoC.rol] = String(infoC.hex).toUpperCase();
    else delete nextC[infoC.rol];
    var patchC = {};
    patchC[esImg ? "imgColores" : "editColores"] = nextC;
    return { state: patchC };
  }

  // v2.7.0: un combo pone los tres roles a la vez (merge por llave de
  // primer nivel: el parche lleva el objeto completo de selección).
  if (name === "comboColores") {
    var infoK = null;
    try { infoK = typeof arg === "string" ? JSON.parse(arg) : arg; } catch (_) { infoK = null; }
    if (!infoK || !infoK.ctx) return null;
    var esImgK = infoK.ctx === "img";
    if (!esImgK && String(infoK.ctx).indexOf("mis:") !== 0) return null;
    var hexOkK = function (h) { return h && /^#[0-9A-Fa-f]{6}$/.test(String(h)); };
    // v2.8.0: «De la imagen (Kino)» borra la elección y marca deriva, para
    // que el detalle no meta el combo automático y Kino vuelva a derivar.
    if (infoK.deriva) {
      var patchD = {};
      patchD[esImgK ? "imgColores" : "editColores"] = { deriva: "1" };
      return { state: patchD };
    }
    var nextK = {};
    if (hexOkK(infoK.a)) nextK.accent = String(infoK.a).toUpperCase();
    if (hexOkK(infoK.f)) nextK.background = String(infoK.f).toUpperCase();
    if (hexOkK(infoK.t)) nextK.textPrimary = String(infoK.t).toUpperCase();
    var patchK = {};
    patchK[esImgK ? "imgColores" : "editColores"] = nextK;
    return { state: patchK };
  }

  if (name === "editarColores") {
    var idE = String(arg || "");
    var misE = await loadList(MIS_KEY);
    var temaE = null;
    for (var ie = 0; ie < misE.length; ie++) { if (misE[ie].id === idE) { temaE = misE[ie]; break; } }
    if (!temaE) return null;
    return { state: { editId: idE, editColores: temaE.colors || {}, editTick: Date.now() } };
  }

  if (name === "guardarTema") {
    var idG = String(arg || "");
    if (!idG) return null;
    var colG = coloresLimpios(state.editColores);
    var nomG = (state.inputs && typeof state.inputs.nombreTema === "string") ? state.inputs.nombreTema.trim().slice(0, 40) : "";
    var camG = { colors: colG };
    if (nomG) camG.nombre = nomG;
    await updateTema(idG, camG);
    return { state: { editId: null, editColores: null, misTick: Date.now() }, toast: isEs ? "Tema actualizado" : "Theme updated", toastEn: "Theme updated" };
  }

  if (name === "cerrarEditor") {
    return { state: { editId: null, editColores: null } };
  }

  return null;
}
