export interface ServiceData {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string[];
  includes: string[];
  icon: string;
}

export const services: ServiceData[] = [
  {
    slug: "construccion-industrial",
    title: "Construcción Industrial",
    shortDescription:
      "Galeras, bodegas y plantas industriales llave en mano, con estrictos estándares de calidad y cumplimiento normativo.",
    fullDescription: [
      "Nuestra división de construcción industrial diseña y ejecuta proyectos de gran escala para el sector productivo panameño. Desde galeras de almacenamiento hasta complejas plantas de manufactura, integramos ingeniería estructural, sistemas MEP y acabados industriales en una solución llave en mano.",
      "Trabajamos bajo normas ASTM y códigos locales, garantizando estructuras que resisten las condiciones climáticas del Istmo. Nuestro equipo gestiona permisos, inspecciones y coordinación con entes reguladores durante todo el proceso constructivo.",
      "Cada proyecto industrial inicia con un estudio de suelos y levantamiento topográfico para asegurar la correcta cimentación. Entregamos en plazo y dentro del presupuesto acordado, con garantía de obra.",
    ],
    includes: [
      "Diseño estructural y memorias de cálculo",
      "Tramitación de permisos y permisos de construcción",
      "Estructuras metálicas y de concreto reforzado",
      "Sistemas eléctricos, hidráulicos y mecánicos",
      "Pisos industriales de alta resistencia",
      "Entrega con garantía y manual de mantenimiento",
    ],
    icon: "Building2",
  },
  {
    slug: "edificacion-residencial",
    title: "Edificación Residencial",
    shortDescription:
      "Diseño y construcción de viviendas, apartamentos y penthouses con acabados de primera, adaptados al estilo de vida panameño.",
    fullDescription: [
      "Construimos hogares que combinan funcionalidad y estética. Desde casas unifamiliares en urbanizaciones hasta torres de apartamentos y penthouses de lujo, nuestro equipo de arquitectos e ingenieros cuida cada detalle para entregar espacios que superan las expectativas.",
      "Utilizamos materiales de primera calidad seleccionados con rigor: cerámicas italianas, porcelanatos de gran formato, ventanería de aluminio de alta prestación y sistemas de climatización eficientes. Cada acabado se planifica junto al cliente para reflejar su gusto personal.",
      "Nuestro proceso residencial incluye acompañamiento en el diseño de interiores, coordinación de subcontratistas especializados y supervisión continua en obra para asegurar que cada etapa cumpla los estándares pactados.",
    ],
    includes: [
      "Anteproyecto arquitectónico y renders 3D",
      "Gestión de permisos y planos aprobados",
      "Construcción de estructura, mampostería y cubierta",
      "Instalaciones eléctricas, sanitarias y de gas",
      "Acabados: pisos, paredes, carpintería y pintura",
      "Supervisión técnica durante toda la obra",
    ],
    icon: "Home",
  },
  {
    slug: "oficinas-y-locales",
    title: "Oficinas y Locales",
    shortDescription:
      "Construcción y remodelación de espacios comerciales y corporativos que proyectan la identidad de tu marca.",
    fullDescription: [
      "El espacio donde opera tu empresa comunica quién eres. Diseñamos y construimos oficinas, locales comerciales y showrooms que optimizan el flujo de trabajo, la experiencia del cliente y la imagen corporativa, todo bajo un mismo contrato.",
      "Manejamos proyectos desde la adecuación de locales en centros comerciales hasta la construcción de sedes corporativas de varios pisos. Coordinamos arquitectos, ingenieros MEP y especialistas en tecnología para entregar espacios listos para operar.",
      "Nuestra experiencia en el sector comercial nos permite anticipar requisitos de arrendadores, normas contra incendios y reglamentos de comunidad, reduciendo demoras y costos imprevistos.",
    ],
    includes: [
      "Diseño de planta y distribución de espacios",
      "Demolición y preparación del espacio existente",
      "Tabiquería, cielorrasos y pisos flotantes",
      "Red eléctrica, data, iluminación LED y climatización",
      "Señalética, mobiliario fijo y vitrinería",
      "Entrega con certificado de ocupación comercial",
    ],
    icon: "Briefcase",
  },
  {
    slug: "remodelacion-y-acabados",
    title: "Remodelación y Acabados",
    shortDescription:
      "Pisos, paredes, cielorrasos, impermeabilización y acabados de construcción que transforman cualquier espacio.",
    fullDescription: [
      "Una remodelación bien ejecutada puede duplicar el valor de una propiedad y renovar completamente su funcionalidad. Nuestro equipo de acabados trabaja con precisión artesanal y materiales de calidad para transformar espacios residenciales y comerciales.",
      "Realizamos desde pequeñas actualizaciones — cambio de pisos, pintura y cielos rasos — hasta remodelaciones integrales que incluyen reconfiguración de espacios, impermeabilización de terrazas y losas, y renovación de fachadas.",
      "Contamos con aplicadores certificados para sistemas de impermeabilización SIKA y Mapei, garantizando trabajos con respaldo técnico del fabricante y garantías extendidas.",
    ],
    includes: [
      "Levantamiento y retiro de acabados existentes",
      "Impermeabilización de losas y terrazas",
      "Colocación de pisos: cerámico, porcelanato, madera",
      "Paredes: estuco, pintura, enchapes y paneles decorativos",
      "Cielorrasos: drywall, fibra mineral y madera",
      "Puertas, marcos, rodapiés y carpintería de detalle",
    ],
    icon: "Paintbrush",
  },
  {
    slug: "muebles-de-cocina",
    title: "Muebles de Cocina",
    shortDescription:
      "Confección de muebles de cocina en material hidrofugo Musp con sistema Blum, fabricados a la medida de tus planos.",
    fullDescription: [
      "La cocina es el corazón del hogar y merece la mejor carpintería. Fabricamos muebles a medida en material MDF hidrofugo marca Musp, reconocido por su resistencia a la humedad y durabilidad en el ambiente tropical panameño.",
      "Utilizamos herrajes y sistemas de apertura Blum — la referencia mundial en calidad para cocinas — incluyendo rieles de cajón de cierre suave, bisagras amortiguadas y sistemas de organización interior que maximizan cada centímetro disponible.",
      "Nuestro proceso inicia con la visita técnica para tomar medidas exactas, seguida de un diseño 3D para revisión del cliente antes de la producción. La instalación la realiza personal certificado para garantizar el ajuste perfecto.",
    ],
    includes: [
      "Visita técnica y toma de medidas exactas",
      "Diseño 3D renderizado para aprobación del cliente",
      "Fabricación en MDF hidrofugo marca Musp",
      "Herrajes Blum: bisagras, rieles y sistemas de cierre suave",
      "Encimeras: granito, mármol o cuarzo a elección",
      "Instalación profesional con garantía de ajuste",
    ],
    icon: "UtensilsCrossed",
  },
  {
    slug: "corte-de-precision",
    title: "Corte de Precisión",
    shortDescription:
      "Equipo PlasmaCam para corte de precisión en acero y metales, con tolerancias exactas para proyectos industriales y decorativos.",
    fullDescription: [
      "Contamos con tecnología PlasmaCam de última generación que permite cortar acero y otros metales con tolerancias milimétricas. Este servicio es clave para fabricar estructuras metálicas, puertas, rejas, escaleras y elementos decorativos a medida.",
      "El corte por plasma es hasta cinco veces más rápido que el oxicorte tradicional y produce bordes limpios que reducen el trabajo de acabado posterior. Aceptamos archivos DXF, DWG y CAD, por lo que podemos reproducir cualquier diseño con precisión exacta.",
      "Prestamos el servicio tanto a otros talleres y contratistas como directamente a clientes finales. La capacidad de nuestra máquina permite trabajar con planchas de hasta 6 metros de largo y espesores de 1 a 25 mm en acero al carbono.",
    ],
    includes: [
      "Lectura y preparación de archivos CAD / DXF",
      "Corte en acero al carbono, inoxidable y aluminio",
      "Espesores de 1 mm a 25 mm",
      "Planchas de hasta 6 m de largo",
      "Servicio de doblado y rolado complementario",
      "Entrega en taller o en obra según necesidad",
    ],
    icon: "Scissors",
  },
];
