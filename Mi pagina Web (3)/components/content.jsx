// Shared translations (ES/EN) + content data for TecnologyApp site
// Attach to window so all page components can read it

const TAP_CONTENT = {
  es: {
    nav: { home: 'Inicio', services: 'Servicios', about: 'Nosotros', contact: 'Contacto' },
    cta: { quote: 'Cotizar proyecto', contact: 'Contáctanos', learnMore: 'Ver más', start: 'Iniciar proyecto' },
    hero: {
      eyebrow: 'SOLUCIONES TECNOLÓGICAS A LA MEDIDA',
      title: 'Tecnología que impulsa tu negocio.',
      sub: 'Desarrollamos aplicaciones, sistemas a la medida, dashboards y plataformas de encuestas para empresas que quieren decidir con datos.',
      stat1: { n: '+8', l: 'años de experiencia' },
      stat2: { n: '100%', l: 'cumplimiento CR' },
      stat3: { n: '24/7', l: 'soporte técnico' },
    },
    trust: 'Integrado con Hacienda · CCSS · INS · Ministerio de Trabajo',
    services: {
      title: 'Lo que construimos',
      sub: 'Soluciones probadas que resuelven problemas reales de tu operación.',
      items: [
        {
          k: '01',
          t: 'Sistema de Recursos Humanos',
          d: 'Planilla completa integrada con Hacienda, CCSS, INS y Ministerio de Trabajo. Actualizado al día con la normativa costarricense, con los mejores precios del mercado.',
          tags: ['Planilla', 'Hacienda', 'CCSS', 'INS', 'Min. Trabajo'],
        },
        {
          k: '02',
          t: 'Control de Vencimientos',
          d: 'Aplicación para rastrear fechas críticas de productos, contratos, permisos y documentos. Alertas automáticas para que nada se te pase.',
          tags: ['Alertas', 'Inventario', 'Mobile'],
        },
        {
          k: '03',
          t: 'Supervisión y Mercaderistas',
          d: 'App de campo con seguimiento GPS, check-in, tiempos y movimientos. Control total de tu equipo en ruta en tiempo real.',
          tags: ['GPS', 'Check-in', 'Tiempos'],
        },
        {
          k: '04',
          t: 'Plataforma de Encuestas',
          d: 'Crea encuestas profesionales en segundos. Lógica condicional, reportes automáticos y exportación a los formatos que necesites.',
          tags: ['Encuestas', 'Reportes', 'API'],
        },
        {
          k: '05',
          t: 'Apps de Recolección en Campo',
          d: 'Aplicaciones personalizadas para capturar datos donde estén: offline-first, fotos georreferenciadas, firmas digitales, sincronización automática.',
          tags: ['Offline', 'GPS', 'Firmas'],
        },
        {
          k: '06',
          t: 'Dashboards y Análisis de Datos',
          d: 'Tableros interactivos que conectan tus fuentes y muestran lo que importa. KPIs en tiempo real para tomar decisiones basadas en evidencia.',
          tags: ['BI', 'KPIs', 'Tiempo real'],
        },
      ],
    },
    process: {
      title: 'Cómo trabajamos',
      sub: 'Un proceso claro, sin sorpresas. De la idea al software en producción.',
      steps: [
        { n: '01', t: 'Descubrimiento', d: 'Escuchamos tu operación y mapeamos el problema real antes de escribir una línea de código.' },
        { n: '02', t: 'Propuesta y alcance', d: 'Definimos entregables, plazos y costo fijo. Sin letra pequeña.' },
        { n: '03', t: 'Diseño y desarrollo', d: 'Iteramos con entregas semanales. Ves tu producto crecer en tiempo real.' },
        { n: '04', t: 'Pruebas con tu equipo', d: 'Capacitamos a los usuarios finales y refinamos con su feedback.' },
        { n: '05', t: 'Lanzamiento', d: 'Puesta en producción, migración de datos y acompañamiento inicial.' },
        { n: '06', t: 'Soporte continuo', d: 'Mantenimiento, nuevas funciones y mejoras según evoluciona tu negocio.' },
      ],
    },
    about: {
      title: 'Sobre TecnologyApp',
      lead: 'Somos un equipo costarricense de ingenieros y diseñadores dedicados a construir software que las empresas realmente usan.',
      body: 'Creemos que la tecnología debe simplificar, no complicar. Por eso cada sistema que hacemos nace de entender tu operación paso a paso, no de imponer una solución prefabricada. Trabajamos con PyMEs, corporaciones, startups y el sector público en Costa Rica y Centroamérica.',
      values: [
        { t: 'Confianza', d: 'Cumplimos plazos, respetamos presupuestos y mantenemos comunicación constante.' },
        { t: 'Precisión', d: 'Cada detalle importa. El software que hacemos es el que usaríamos nosotros.' },
        { t: 'Cercanía', d: 'No eres un ticket. Eres un socio con nombre, teléfono y un problema que vamos a resolver juntos.' },
      ],
    },
    contact: {
      title: 'Hablemos de tu proyecto',
      sub: 'Cuéntanos qué necesitas. Respondemos en menos de 24 horas hábiles.',
      fields: { name: 'Nombre', email: 'Correo electrónico', company: 'Empresa', phone: 'Teléfono', message: '¿En qué podemos ayudarte?', send: 'Enviar mensaje' },
      email: 'info.administrador@tecnology-app.com',
      phone: '+506 7286 5728',
      location: 'Costa Rica',
    },
    footer: {
      tagline: 'Software que acompaña tu operación.',
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    nav: { home: 'Home', services: 'Services', about: 'About', contact: 'Contact' },
    cta: { quote: 'Get a quote', contact: 'Contact us', learnMore: 'Learn more', start: 'Start a project' },
    hero: {
      eyebrow: 'CUSTOM TECHNOLOGY SOLUTIONS',
      title: 'Technology that moves your business.',
      sub: 'We build apps, custom systems, dashboards and survey platforms for companies that want to decide with data.',
      stat1: { n: '+8', l: 'years of experience' },
      stat2: { n: '100%', l: 'CR compliance' },
      stat3: { n: '24/7', l: 'technical support' },
    },
    trust: 'Integrated with Hacienda · CCSS · INS · Ministry of Labor',
    services: {
      title: 'What we build',
      sub: 'Proven solutions that solve real operational problems.',
      items: [
        { k: '01', t: 'HR & Payroll System', d: 'Full payroll integrated with Hacienda, CCSS, INS and Ministry of Labor. Always up to date with Costa Rican regulations, best price in market.', tags: ['Payroll', 'Tax', 'Compliance'] },
        { k: '02', t: 'Expiration Tracking', d: 'Track critical dates for products, contracts, permits and documents. Automatic alerts so nothing falls through the cracks.', tags: ['Alerts', 'Inventory', 'Mobile'] },
        { k: '03', t: 'Field Supervision', d: 'Field app with GPS tracking, check-in, and time & motion studies. Full control of your team on the road, in real time.', tags: ['GPS', 'Check-in', 'Realtime'] },
        { k: '04', t: 'Survey Platform', d: 'Build professional surveys in seconds. Conditional logic, automatic reporting and export to any format you need.', tags: ['Surveys', 'Reports', 'API'] },
        { k: '05', t: 'Field Data Collection', d: 'Custom apps to capture data wherever you are: offline-first, geotagged photos, digital signatures, automatic sync.', tags: ['Offline', 'GPS', 'Signatures'] },
        { k: '06', t: 'Dashboards & Analytics', d: 'Interactive dashboards that connect your sources and show what matters. Real-time KPIs for evidence-based decisions.', tags: ['BI', 'KPIs', 'Realtime'] },
      ],
    },
    process: {
      title: 'How we work',
      sub: 'A clear process, no surprises. From idea to production software.',
      steps: [
        { n: '01', t: 'Discovery', d: 'We listen to your operation and map the real problem before writing a single line of code.' },
        { n: '02', t: 'Proposal & scope', d: 'We define deliverables, timelines and fixed cost. No fine print.' },
        { n: '03', t: 'Design & build', d: 'We iterate with weekly deliveries. You watch your product grow in real time.' },
        { n: '04', t: 'User testing', d: 'We train the end users and refine based on their feedback.' },
        { n: '05', t: 'Launch', d: 'Production deployment, data migration and initial hand-holding.' },
        { n: '06', t: 'Ongoing support', d: 'Maintenance, new features and improvements as your business evolves.' },
      ],
    },
    about: {
      title: 'About TecnologyApp',
      lead: 'We are a Costa Rican team of engineers and designers dedicated to building software companies actually use.',
      body: 'We believe technology should simplify, not complicate. Every system we build comes from understanding your operation step by step, not from imposing a prefab solution. We work with SMBs, corporations, startups and the public sector across Costa Rica and Central America.',
      values: [
        { t: 'Trust', d: 'We meet deadlines, respect budgets and keep communication constant.' },
        { t: 'Precision', d: 'Every detail matters. The software we build is the software we would use.' },
        { t: 'Closeness', d: 'You are not a ticket. You are a partner with a name, a phone and a problem we will solve together.' },
      ],
    },
    contact: {
      title: "Let's talk about your project",
      sub: 'Tell us what you need. We reply within 24 business hours.',
      fields: { name: 'Name', email: 'Email', company: 'Company', phone: 'Phone', message: 'How can we help?', send: 'Send message' },
      email: 'info.administrador@tecnology-app.com',
      phone: '+506 7286 5728',
      location: 'Costa Rica',
    },
    footer: {
      tagline: 'Software that runs with your operation.',
      rights: 'All rights reserved.',
    },
  },
};

window.TAP_CONTENT = TAP_CONTENT;
