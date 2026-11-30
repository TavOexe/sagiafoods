// Datos de la empresa: cámbialos aquí y se actualizan en toda la web (contenido, SEO y datos estructurados).
export const site = {
  name: 'SagiaFoods Perú',
  /** Otras formas en que la gente escribe la marca (ayuda a Google a reconocerla). */
  alternateName: ['Sagia Foods', 'SagiaFoods', 'Sagia Foods Perú'],
  url: 'https://sagiafoods.pe',
  title: 'Sagia Foods | Verduras y hortalizas con delivery en Lima',
  description:
    'Sagia Foods: espinaca, ensaladas, bastones de apio, zanahoria y hortalizas frescas del Valle de Lurín, lavadas y empacadas. Delivery a domicilio en Lima.',
  email: 'sagia@sagiafoods.com',
  phone: '+51 955 260 181',
  phoneHref: 'tel:+51955260181',
  // WhatsApp para pedidos (solo dígitos, con código de país). Déjalo vacío si el número no usa WhatsApp.
  whatsapp: '51955260181',
  // Código de verificación de Google Search Console (método "etiqueta HTML"): pega solo el valor de content="...".
  googleSiteVerification: '',
  address: {
    street: 'Av. 7 de Junio 534, Nueva Esperanza',
    district: 'Villa María del Triunfo',
    city: 'Lima',
    country: 'PE',
    full: 'Av. 7 de Junio 534, Nueva Esperanza, Villa María del Triunfo, Lima, Perú',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+7+de+Junio+534+Nueva+Esperanza+Villa+Maria+del+Triunfo+Lima',
  // Agrega aquí las URLs reales de redes sociales; solo se muestran las que tengan URL.
  social: [] as { name: string; url: string }[],
  // Formulario de contacto. Sin endpoint, el botón abre el correo del visitante con el mensaje ya escrito.
  // Con un servicio como Web3Forms o Formspree: define PUBLIC_FORM_ENDPOINT (y PUBLIC_FORM_ACCESS_KEY si
  // el servicio la pide) en un archivo .env o en el workflow de GitHub Actions.
  form: {
    endpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
    accessKey: import.meta.env.PUBLIC_FORM_ACCESS_KEY ?? '',
  },
};

// Afirmaciones tomadas de las etiquetas de los productos.
export const sellos = [
  'Cultivado en el Valle de Lurín',
  'Agua de fuente propia',
  'Libre de pesticidas',
  'Envase 100% reciclable',
  'Listo para servir',
  'Entregas en Lima',
];
