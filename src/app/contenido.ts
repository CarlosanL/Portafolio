// Todo el contenido editable del portafolio vive en este archivo.

export const MENU = [
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'odoo', texto: 'Odoo' },
  { id: 'ia', texto: 'IA' },
  { id: 'tecnologias', texto: 'Tecnologías' },
  { id: 'trayectoria', texto: 'Trayectoria' },
];

export const REDES = [
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/carlosan1117/' },
  { nombre: 'GitHub', url: 'https://github.com/CarlosanL' },
  { nombre: 'Instagram', url: 'https://www.instagram.com/ft_carlos_sl_/' },
];

export const DESTACADOS = [
  {
    titulo: 'Modernización de un sistema legado',
    texto:
      'Llevé a Laravel 12 un sistema gubernamental en PHP: expedientes, oficios, búsquedas, catálogos y reportes en PDF. Comparé los resultados contra el sistema original para conservar sus funciones.',
    tecnologias: 'PHP, Laravel 12, SQL Server, Tailwind CSS',
  },
  {
    titulo: 'Una lista de materiales para cada orden',
    texto:
      'En una fábrica de producto personalizado, cada pedido lleva materiales distintos. El módulo toma lo capturado en la venta y arma la lista de materiales de cada orden de fabricación.',
    tecnologias: 'Odoo 19, Python, PostgreSQL',
  },
  {
    titulo: 'Tablero mensual para dirección',
    texto:
      'Un botón reúne piezas producidas, asistencia, eficiencia, pedidos y errores de producción que antes estaban en módulos separados.',
    tecnologias: 'Odoo 19, Python, SQL',
  },
  {
    titulo: 'Reportes y cargas masivas',
    texto:
      'Procesos de carga, validación y exportación para bases gubernamentales con muchos registros, con permisos por usuario e historial.',
    tecnologias: 'Laravel, SQL, Excel, CSV',
  },
];

export const ODOO = [
  { area: 'Ventas y CRM', texto: 'Cotizadores, cotizaciones consolidadas, seguimiento de prospectos, listas de precios por cliente y bloqueo de ventas por debajo del costo.' },
  { area: 'Manufactura', texto: 'Planeación de producción, costo de mano de obra, trazabilidad por lote y medición de entregas a tiempo.' },
  { area: 'Inventario', texto: 'Control por rollo o pieza, conteos cíclicos, reservas, reabastecimiento y etiquetas en impresoras Zebra.' },
  { area: 'Punto de venta', texto: 'Venta por rollo o por metro, peso en el ticket, control de atención por vendedor y corte de caja.' },
  { area: 'Contabilidad', texto: 'Cuentas por cobrar y pagar, pagos recurrentes, datos de CFDI y exportación de pólizas a CONTPAQi.' },
  { area: 'Recursos humanos', texto: 'Prenómina, pago a destajo, asistencia con código QR y solicitudes de vacaciones o préstamos con firma.' },
  { area: 'Portal y sitio web', texto: 'Avance de proyectos para clientes, citas en línea, tienda y recomendador de productos.' },
  { area: 'Integraciones', texto: 'Ajustes a la sincronización con Shopify y Amazon, rutas de entrega con GPS y lectura de constancias del SAT.' },
];

export const CAPACIDADES_IA = [
  { titulo: 'Levantar solicitudes claras', texto: 'Un chat entrevista al cliente y convierte la conversación en una solicitud que el equipo puede atender y probar.' },
  { titulo: 'Dar seguimiento a clientes', texto: 'El sistema detecta quién podría volver a comprar y la IA redacta el mensaje. Una persona lo revisa antes de enviarlo.' },
  { titulo: 'Conectar asistentes con tus datos', texto: 'Con MCP, un asistente como Claude consulta Odoo en lenguaje natural y respeta los permisos del usuario.' },
  { titulo: 'Leer documentos y mensajes', texto: 'Extraer datos de PDF, correos o chats, clasificarlos y llevarlos al sistema sin volver a capturarlos.' },
  { titulo: 'Resumir y buscar', texto: 'Asistentes internos que resumen historiales y responden con la información de la empresa.' },
  { titulo: 'Programar con IA', texto: 'Investigar errores, escribir pruebas, revisar cambios y coordinar subagentes.' },
];

export const TECNOLOGIAS = [
  { grupo: 'Front-end', principal: 'Angular', resto: ['TypeScript', 'JavaScript', 'RxJS', 'Tailwind CSS', 'HTML', 'CSS', 'Alpine.js', 'Leaflet', 'FullCalendar'] },
  { grupo: 'Back-end', principal: 'NestJS y Laravel', resto: ['Node.js', 'PHP', 'Python', 'Microservicios', 'API REST', 'RabbitMQ', 'WebSockets', 'JWT'] },
  { grupo: 'ERP', principal: 'Odoo 19', resto: ['Módulos en Python', 'Vistas XML', 'Reportes QWeb', 'JavaScript para punto de venta', 'Portal', 'Odoo.sh'] },
  { grupo: 'Datos', principal: 'SQL Server y PostgreSQL', resto: ['Prisma', 'Redis', 'Almacenamiento S3', 'Excel y CSV'] },
  { grupo: 'Inteligencia artificial', principal: 'API de Claude', resto: ['Subagentes', 'Skills', 'MCP', 'Automatización de navegador', 'Extracción de datos', 'Asistentes conversacionales'] },
  { grupo: 'Infraestructura', principal: 'Docker', resto: ['Contenedores para back-end', 'Git', 'GitLab', 'GitHub', 'Vercel'] },
  { grupo: 'Con lo que empecé a programar', principal: 'React', resto: ['HTML', 'CSS', 'JavaScript'] },
];

export const TRAYECTORIA = [
  { fecha: '2019 a 2022', titulo: 'Terapia Física', texto: 'Universidad de Especialidades.' },
  { fecha: '2021 a 2024', titulo: 'Coordinador de operaciones', texto: 'Coordiné equipos, recursos y atención al cliente en una clínica de rehabilitación.' },
  { fecha: '2023', titulo: 'Empecé a programar', texto: 'Aprendí por mi cuenta HTML, CSS, JavaScript y React, con formación en Alura Latam.' },
  { fecha: '2025 a la fecha', titulo: 'Desarrollador Full Stack en gobierno', texto: 'Plataformas internas y de atención a la ciudadanía con Angular, NestJS y Laravel.' },
  { fecha: '2026 a la fecha', titulo: 'Desarrollador Odoo', texto: 'Módulos a la medida para empresas de manufactura y comercio, desde el requerimiento hasta las pruebas y el despliegue.' },
];

export const USOS_IA = [
  { titulo: 'Entender código', texto: 'Ubicar cómo funciona un sistema que no escribí o que nadie documentó.' },
  { titulo: 'Corregir errores', texto: 'Seguir un fallo hasta su causa, no solo tapar el síntoma.' },
  { titulo: 'Construir funciones', texto: 'Escribir módulos, pantallas, consultas y pruebas siguiendo las reglas del proyecto.' },
  { titulo: 'Revisar y probar', texto: 'Buscar fallas antes de entregar y recorrer la pantalla como lo haría un usuario.' },
];

export const CASO_IA = [
  {
    paso: 'Entender',
    ia: 'Lee el reporte, las capturas y el código que calcula el total. Me explica por dónde pasa el descuento.',
    yo: 'Le doy el contexto que no está en el código: cómo vende la empresa y qué espera ver el vendedor.',
    resultado: 'Sabemos qué debería pasar y dónde buscar.',
  },
  {
    paso: 'Comprobar',
    ia: 'Prepara consultas para revisar datos reales en el ambiente de pruebas y compara casos.',
    yo: 'Ejecuto las consultas, reviso el resultado y descarto las suposiciones que no se sostienen.',
    resultado: 'La causa está confirmada: el descuento por cliente se aplica después de calcular el total.',
  },
  {
    paso: 'Corregir',
    ia: 'Propone el cambio más pequeño que corrige la causa y escribe una prueba para ese caso.',
    yo: 'Decido si la solución es correcta para el negocio y pido ajustes cuando hace falta.',
    resultado: 'Un cambio corto, con su prueba.',
  },
  {
    paso: 'Revisar',
    ia: 'Un subagente lee el cambio con otros ojos y reporta riesgos, con archivo y línea.',
    yo: 'Leo el reporte, separo lo importante y elijo qué se corrige.',
    resultado: 'Los riesgos se atienden antes de que lleguen al usuario.',
  },
  {
    paso: 'Entregar',
    ia: 'Recorre la pantalla en el navegador, incluidos los casos que deben fallar, y reúne la evidencia.',
    yo: 'Valido la evidencia y entrego. La responsabilidad del cambio es mía.',
    resultado: 'El total es correcto y otra persona puede comprobarlo paso a paso.',
  },
];

export const AGENTES = [
  { nombre: 'Explorador', texto: 'Recorre proyectos grandes y regresa solo los archivos que importan.' },
  { nombre: 'Investigador', texto: 'Consulta documentación en la web y resume la respuesta.' },
  { nombre: 'Revisor de back-end', texto: 'Busca permisos faltantes, datos sin validar y errores ocultos.' },
  { nombre: 'Revisor de front-end', texto: 'Compara lo que pide Angular con lo que existe en la API.' },
];

export const MEJORAS_IA = [
  { antes: 'Explicaba el proyecto desde cero en cada sesión.', ahora: 'Cada proyecto guarda sus reglas y decisiones, y la IA las lee al empezar.' },
  { antes: 'Cada cambio seguía un proceso distinto.', ahora: 'Escribí una guía reutilizable, llamada skill, con los pasos desde el análisis hasta la entrega.' },
  { antes: 'Las pruebas en pantalla se hacían a mano.', ahora: 'Un agente hace el recorrido en el navegador y yo reviso la evidencia.' },
  { antes: 'Los errores difíciles se resolvían y se olvidaban.', ahora: 'Cada solución se documenta para no repetir la investigación.' },
];
