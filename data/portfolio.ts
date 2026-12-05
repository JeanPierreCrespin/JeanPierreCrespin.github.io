export interface CaseStudy {
  number: string
  name: string
  type: string
  organization: string
  description: string
  highlights: string[]
  tags: string[]
  theme: 'gateway' | 'sdd' | 'quarkus' | 'insurtech'
}

export interface ExperienceItem {
  years: string
  role: string
  company: string
  location: string
  summary: string
  achievements: string[]
  stack: string[]
}

export interface EducationItem {
  years: string
  degree: string
  institution: string
  status?: string
}

export interface SkillCategory {
  id: string
  label: string
  /** core = experiencia laboral fuerte · practice = en práctica/producto · learning = exposición */
  tier: 'core' | 'practice'
  items: string[]
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  related: string[]
}

export interface InfraCapability {
  title: string
  description: string
  evidence: string
  tags: string[]
}

export const profile = {
  fullName: 'Jean Pierre Crespin Huaman',
  shortName: 'Jean Pierre',
  initials: 'JP',
  title: 'Software Engineer',
  titleExtended: 'Full Stack Development · Cloud & Infrastructure',
  tagline: 'Java · Kotlin · Spring Boot · TypeScript · React · Next.js · Docker · Cloud',
  location: 'MENDOZA, AR',
  locationFull: 'Mendoza, Argentina',
  coordinates: {
    lat: "32° 53' S",
    lon: "68° 50' W",
  },
  availability: 'Abierto a proyectos freelance y nuevos desafíos',
  email: 'crespinpierre98@gmail.com',
  phoneDisplay: '+54 9 261 611 4923',
  phoneHref: 'tel:+5492616114923',
  whatsappHref: 'https://wa.me/5492616114923',
  linkedinUrl: 'https://www.linkedin.com/in/jeanpierrecrespin',
  linkedinLabel: 'linkedin.com/in/jeanpierrecrespin',
  githubUrl: 'https://github.com/JeanPierreCrespin',
  githubLabel: 'github.com/JeanPierreCrespin',
  /** PDF local en /public (Jean_Pierre_Crespin_Huaman_CV_Backend_AI_Assisted_2026_11_12.pdf). */
  cvPath: '/cv.pdf',
  cvSourceUrl: '/cv.pdf',
  /** Nombre a escala hero (sin segundo apellido para escaneo). */
  heroBrand: 'Jean Pierre Crespin',
  heroHeadline: 'Diseño y construyo productos digitales de principio a fin.',
  /** Una sola frase de apoyo en el primer viewport. */
  heroLede:
    'Software Engineer con +5 años en backend, frontend e infraestructura. Llevo productos de la idea a producción.',
  summaryShort:
    'Software Engineer con más de 5 años de experiencia desarrollando soluciones digitales. Trabajo en backend, frontend e infraestructura, conectando arquitectura, experiencia de usuario y tecnología para convertir ideas en productos funcionales y escalables.',
  aboutHeadline: 'Construyo soluciones de software conectando ',
  aboutHeadlineMuted: 'tecnología y negocio.',
  aboutDescription:
    'Ingeniero de software con trayectoria en banca, seguros y productos digitales. Especializado en backend (microservicios, APIs, seguridad e integraciones) y con foco creciente en frontend, infraestructura y automatización. Construyo software mantenible, escalable y orientado a problemas reales.',
} as const

export const profileIndicators = [
  { label: '+5 años', detail: 'de experiencia' },
  { label: 'Banca & seguros', detail: 'sistemas regulados' },
  { label: 'Productos digitales', detail: 'idea → producción' },
  { label: 'Full cycle', detail: 'backend · frontend · infra' },
] as const

export const heroTech = [
  'Java',
  'Kotlin',
  'Spring Boot',
  'TypeScript',
  'React',
  'Next.js',
  'Docker',
  'Cloud',
] as const

export const navItems = [
  { href: '#sobre-mi', index: '01', label: 'perfil' },
  { href: '#stack', index: '02', label: 'stack' },
  { href: '#proyectos', index: '03', label: 'proyectos' },
  { href: '#servicios', index: '04', label: 'servicios' },
  { href: '#trayectoria', index: '05', label: 'trayectoria' },
] as const

/** Bottom dock on small screens — thumb zone, max 4 destinations. */
export const mobileDockItems = [
  { href: '#inicio', id: 'inicio', label: 'Inicio', match: ['inicio', 'sobre-mi'] },
  { href: '#proyectos', id: 'proyectos', label: 'Proyectos', match: ['proyectos'] },
  { href: '#trayectoria', id: 'trayectoria', label: 'Trayectoria', match: ['trayectoria'] },
  { href: '#contacto', id: 'contacto', label: 'Contacto', match: ['contacto'] },
] as const

/** @deprecated use skillCategories — kept for gradual migration safety */
export const focusAreas = [
  'Backend empresarial & APIs',
  'Frontend e integración UI',
  'Cloud, Docker & CI/CD',
  'Arquitectura & microservicios',
  'AI-Assisted & Spec-Driven Dev',
  'Calidad, seguridad & observabilidad',
] as const

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    label: 'Backend Engineering',
    tier: 'core',
    items: [
      'Java',
      'Kotlin',
      'Spring Boot',
      'Spring Security',
      'Spring MVC',
      'Quarkus',
      'Hibernate / JPA',
      'REST APIs',
      'Microservicios',
      'BFF',
      'DDD',
      'CQRS',
      'Clean Architecture',
      'Arquitectura Hexagonal',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Engineering',
    tier: 'practice',
    items: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Responsive Design',
      'Integración con APIs REST',
      'Flutter',
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Infrastructure',
    tier: 'core',
    items: [
      'Docker',
      'Docker Compose',
      'Linux',
      'Google Cloud',
      'CI/CD',
      'GitLab CI/CD',
      'API Gateway',
      'Kong Gateway',
      'Despliegue de aplicaciones',
      'Amazon DocumentDB',
      'Amazon SQS',
    ],
  },
  {
    id: 'data',
    label: 'Databases & Storage',
    tier: 'core',
    items: [
      'PostgreSQL',
      'MySQL',
      'SQL Server',
      'Oracle',
      'SQL',
      'PL/SQL',
      'Modelado y optimización',
      'Firebase',
    ],
  },
  {
    id: 'quality',
    label: 'Quality & Security',
    tier: 'core',
    items: [
      'JUnit 5',
      'Mockito',
      'JaCoCo',
      'SonarQube',
      'Postman',
      'Swagger / OpenAPI',
      'OAuth 2.0',
      'OpenID Connect',
      'JWT',
      'Criptografía',
    ],
  },
  {
    id: 'ai-sdd',
    label: 'AI-Assisted Engineering',
    tier: 'core',
    items: [
      'Cursor AI',
      'GitHub Copilot CLI',
      'Spec-Driven Development',
      'Spec Kit',
      'Prompt Engineering',
      'AI-Assisted Software Development',
    ],
  },
  {
    id: 'practice-stack',
    label: 'En práctica / producto',
    tier: 'practice',
    items: [
      'NestJS',
      'Express.js',
      'Node.js',
      'Go',
      'Python',
      'Spring WebFlux',
      'GraphQL',
      'gRPC',
      'AWS',
      'MongoDB',
      'Redis',
      'Keycloak',
      'Jest',
    ],
  },
]

export const cobratick = {
  name: 'Cobratick',
  status: 'Producto en construcción',
  problem:
    'Prestamistas informales y pequeños operadores necesitan centralizar clientes, préstamos, cuotas y cobranzas sin depender de planillas dispersas.',
  description:
    'Aplicación para la gestión de préstamos, carteras y cobranzas. Permite administrar clientes, préstamos, cuotas y operaciones de cobranza desde una interfaz centralizada.',
  features: [
    'Gestión de clientes y cartera activa',
    'Simulación y alta de préstamos con cuotas e interés',
    'Cobro por cuota con confirmación y actualización de saldos',
    'Deep links a WhatsApp y demo interactiva en este portfolio',
  ],
  architecture:
    'App Flutter (Riverpod + go_router) con modo dual: Supabase Auth/Postgres/RLS o LocalStore; WhatsApp y tel solo como deep links.',
  stack: [
    'Flutter',
    'Dart',
    'Riverpod',
    'go_router',
    'Supabase',
    'SharedPreferences',
    'url_launcher',
    'Spec-Driven Development',
  ],
} as const

export type ArchitectureTone = 'fe' | 'be' | 'edge' | 'id' | 'data' | 'ext' | 'local'

export type ArchitectureNode = {
  id: string
  label: string
  detail: string
  tone: ArchitectureTone
  lane: 'person' | 'entry' | 'app' | 'services'
  group?: string
  role: string
}

export type ArchitectureMap = {
  title: string
  subtitle: string
  readOrder: string
  platformLabel: string
  toneLabels: Record<ArchitectureTone, string>
  legend: ReadonlyArray<{ tone: ArchitectureTone; label: string }>
  serviceGroups: ReadonlyArray<{ id: string; label: string }>
  nodes: ReadonlyArray<ArchitectureNode>
}

export const qatu = {
  name: "Q'atu",
  status: 'Capstone · Error404 / Jala University',
  problem:
    'En mercados locales, oferta y demanda se dispersan en canales informales. Se necesita un marketplace con identidad, mensajería y moderación — sin comisiones ni pasarela de pago real.',
  description:
    'Marketplace full stack para compra-venta regional: descubrimiento por catálogo, confianza con auth y chat en tiempo real, y un flujo de compra simulado de punta a punta.',
  features: [
    'Catálogo con categorías, filtros, ordenamiento y paginación',
    'Favoritos, chat en tiempo real (Socket.io) y roles usuario / vendedor / admin',
    'SSO con Keycloak (JWT, OAuth Google/GitHub)',
    'Carrito, checkout simulado y media con Cloudinary',
    'Despliegue containerizado DEV/PROD con pipeline de imágenes',
  ],
  architecture:
    'Cliente Vite (MVVM) + API Express (Clean Architecture), Keycloak OIDC/JWKS, MySQL marketplace y Compose DEV/PROD.',
  stack: [
    'Vite',
    'Vanilla JS',
    'Tailwind',
    'keycloak-js',
    'Node/Express',
    'Keycloak',
    'MySQL',
    'Postgres',
    'Socket.io',
    'Cloudinary',
    'Docker',
  ],
  demoUrl: 'https://dev-error404.devops.jala.edu/',
  demoNote: 'Entorno DEV universitario — la disponibilidad depende de la infra de Jala.',
} as const

export const qatuArchitectureMap = {
  title: "Arquitectura Q'atu",
  subtitle: 'Capstone · Error404 / Jala University',
  readOrder: 'Persona → Nginx → App → Identidad / Datos / Media',
  platformLabel: 'App · Docker Compose',
  toneLabels: {
    fe: 'Frontend',
    be: 'Backend',
    edge: 'Entrada',
    id: 'Identidad',
    data: 'Datos',
    ext: 'Externo',
    local: 'Local',
  },
  legend: [
    { tone: 'fe' as const, label: 'Frontend' },
    { tone: 'be' as const, label: 'Backend' },
    { tone: 'edge' as const, label: 'Entrada' },
    { tone: 'id' as const, label: 'Identidad' },
    { tone: 'data' as const, label: 'Datos' },
    { tone: 'ext' as const, label: 'Externo' },
  ],
  serviceGroups: [
    { id: 'identity', label: 'Identidad' },
    { id: 'data', label: 'Datos' },
    { id: 'media', label: 'Media' },
  ],
  nodes: [
    {
      id: 'users',
      label: 'Usuario',
      detail: 'Browser',
      tone: 'ext' as const,
      lane: 'person' as const,
      role: 'Entra al marketplace desde el navegador.',
    },
    {
      id: 'nginx',
      label: 'Nginx',
      detail: 'Proxy · static · /auth',
      tone: 'edge' as const,
      lane: 'entry' as const,
      role: 'Recibe HTTPS y reparte al cliente, a la API y a Keycloak.',
    },
    {
      id: 'client',
      label: 'Cliente',
      detail: 'Vite · MVVM · keycloak-js',
      tone: 'fe' as const,
      lane: 'app' as const,
      role: 'UI multipage con shell de sesión único (Vanilla + Tailwind).',
    },
    {
      id: 'api',
      label: 'API',
      detail: 'Express · Clean Arch · Socket.io',
      tone: 'be' as const,
      lane: 'app' as const,
      role: 'REST + chat en vivo. Valida JWT (JWKS) y habla con MySQL / Cloudinary.',
    },
    {
      id: 'keycloak',
      label: 'Keycloak',
      detail: 'OIDC',
      tone: 'id' as const,
      lane: 'services' as const,
      group: 'identity',
      role: 'Login, roles y tokens. Cliente público qatu-web.',
    },
    {
      id: 'postgres',
      label: 'Postgres',
      detail: 'DB Keycloak',
      tone: 'id' as const,
      lane: 'services' as const,
      group: 'identity',
      role: 'Usuarios y credenciales del IdP.',
    },
    {
      id: 'mysql',
      label: 'MySQL',
      detail: 'marketplace_db',
      tone: 'data' as const,
      lane: 'services' as const,
      group: 'data',
      role: 'Catálogo, carrito, pedidos, chat, favoritos y perfil local.',
    },
    {
      id: 'cloudinary',
      label: 'Cloudinary',
      detail: 'Imágenes',
      tone: 'ext' as const,
      lane: 'services' as const,
      group: 'media',
      role: 'Archivos de imagen; en MySQL solo URL / public_id.',
    },
  ],
} satisfies ArchitectureMap

export const cobratickArchitectureMap = {
  title: 'Arquitectura Cobratick',
  subtitle: 'Producto en construcción · App Flutter ↔ Supabase',
  readOrder: 'Prestamista → App → Local / Nube → WhatsApp · Tel (fuera)',
  platformLabel: 'Borde de producto · App + Supabase',
  toneLabels: {
    fe: 'App',
    be: 'Backend',
    edge: 'Entrada',
    id: 'Auth',
    data: 'Datos',
    ext: 'Externo',
    local: 'Local',
  },
  legend: [
    { tone: 'fe' as const, label: 'App' },
    { tone: 'local' as const, label: 'Local' },
    { tone: 'data' as const, label: 'Nube' },
    { tone: 'ext' as const, label: 'Externo' },
  ],
  serviceGroups: [
    { id: 'local', label: 'Demo local' },
    { id: 'cloud', label: 'Nube' },
    { id: 'external', label: 'Fuera del producto' },
  ],
  nodes: [
    {
      id: 'lender',
      label: 'Prestamista',
      detail: 'Usuario de la app',
      tone: 'ext' as const,
      lane: 'person' as const,
      role: 'Opera cartera, clientes, cuotas y cobros desde el móvil.',
    },
    {
      id: 'app',
      label: 'App Flutter',
      detail: 'Riverpod · go_router · UI features',
      tone: 'fe' as const,
      lane: 'app' as const,
      role: 'UI del prestamista. AuthRepository y PortfolioRepository eligen nube o LocalStore según AppEnv.',
    },
    {
      id: 'local',
      label: 'LocalStore',
      detail: 'SharedPreferences',
      tone: 'local' as const,
      lane: 'services' as const,
      group: 'local',
      role: 'Modo demo sin SUPABASE_URL / ANON_KEY. Mismas pantallas; no es sync offline del modo nube.',
    },
    {
      id: 'supabase',
      label: 'Supabase',
      detail: 'Auth · Postgres · RLS',
      tone: 'data' as const,
      lane: 'services' as const,
      group: 'cloud',
      role: 'Con keys: login y cartera en nube (profiles, clients, loans, installments, payments). RLS por user_id.',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      detail: 'url_launcher · wa.me',
      tone: 'ext' as const,
      lane: 'services' as const,
      group: 'external',
      role: 'Abre chat con mensaje; el prestamista envía a mano. Sin WhatsApp Business API.',
    },
    {
      id: 'phone',
      label: 'Marcador',
      detail: 'url_launcher · tel:',
      tone: 'ext' as const,
      lane: 'services' as const,
      group: 'external',
      role: 'Abre el marcador del sistema. Fuera del borde de producto.',
    },
  ],
} satisfies ArchitectureMap

export const caseStudies: CaseStudy[] = [
  {
    number: '01',
    name: 'Core de Seguros & BFF Bancario',
    type: 'Insurtech & Banca · 2025 — Actualidad',
    organization: 'itti — ueno bank',
    description:
      'Arquitectura distribuida en cloud y capa BFF para seguros digitales conectados a APIs bancarias de pagos, tarjetas, catálogos, reclamos y consentimientos.',
    highlights: [
      'Modelo de producto compartido para unificar riesgos, planes y asistencias.',
      'Persistencia y mensajería AWS (DocumentDB, DynamoDB, PostgreSQL, SQS, SNS, SES) con flujos orientados a eventos.',
      'Acceso a endpoints privados con Kong Gateway y cifrado asimétrico.',
      'Trazabilidad de cotización, emisión, renovación y consulta de pólizas en New Relic.',
    ],
    tags: ['Kotlin', 'Spring Boot', 'AWS', 'DocumentDB', 'SQS', 'Event-driven', 'Kong Gateway', 'New Relic'],
    theme: 'gateway',
  },
  {
    number: '02',
    name: 'Spec-Driven Development & Backoffice AI',
    type: 'AI-Assisted Engineering · 2025',
    organization: 'SDD · Spec Kit · Hackathon',
    description:
      'Método de trabajo asistido por IA para pasar de PRD a especificación, impacto técnico y pruebas sin perder trazabilidad.',
    highlights: [
      'Análisis de impacto sobre servicios existentes con Cursor AI y GitHub Copilot CLI.',
      'Descomposición de tareas con Spec Kit en una iniciativa de tenencia de auto.',
      'Backoffice funcional entregado en hackathon con pruebas de integración y E2E.',
    ],
    tags: ['Spec Kit', 'Cursor AI', 'Copilot CLI', 'JUnit 5', 'E2E Testing'],
    theme: 'sdd',
  },
  {
    number: '03',
    name: 'Procesamiento Asíncrono & Modernización',
    type: 'Backend & Refactoring · 2024 — 2025',
    organization: 'CDT Soluciones Tecnológicas',
    description:
      'Modernización de servicios Java/Quarkus con colas en Google Cloud y saneamiento progresivo de código legado.',
    highlights: [
      'Google Cloud Tasks para desacoplar cargas y procesos de larga duración.',
      'Refactor continuo de módulos críticos para bajar deuda técnica y riesgos de cambio.',
      'Documentación viva para acortar el onboarding del equipo.',
    ],
    tags: ['Java', 'Quarkus', 'Google Cloud Tasks', 'Refactoring', 'Clean Code'],
    theme: 'quarkus',
  },
  {
    number: '04',
    name: 'Integraciones Omnicanal de Pólizas',
    type: 'Microservicios Retail · 2022 — 2024',
    organization: 'Life Insurtech (ex Cardif)',
    description:
      'Capa de servicios para consulta y sincronización de pólizas frente a canales retail de alto volumen.',
    highlights: [
      'Integraciones productivas con La Anónima, Carrefour y Mercado Libre.',
      'Consultas y persistencia optimizadas sobre SQL Server y Oracle.',
      'Extracción gradual de capacidades desde monolitos hacia microservicios.',
    ],
    tags: ['Java', 'Spring Boot', 'SQL Server', 'Oracle', 'Microservicios'],
    theme: 'insurtech',
  },
]

/** Capacidades de infra derivadas solo de evidencia laboral existente */
export const infraCapabilities: InfraCapability[] = [
  {
    title: 'API Gateway & seguridad perimetral',
    description:
      'Exposición controlada de APIs privadas con gateway, autenticación y cifrado en entornos bancarios.',
    evidence: 'Core de Seguros & BFF · itti — ueno bank',
    tags: ['Kong Gateway', 'OAuth / JWT', 'Criptografía'],
  },
  {
    title: 'Procesamiento asíncrono en cloud',
    description:
      'Desacople de cargas con colas y eventos administrados (AWS SQS/SNS y Google Cloud Tasks) para estabilizar servicios productivos.',
    evidence: 'itti — ueno bank · CDT Soluciones Tecnológicas',
    tags: ['AWS SQS/SNS', 'Google Cloud Tasks', 'Event-driven'],
  },
  {
    title: 'Observabilidad y calidad continua',
    description:
      'Trazabilidad de flujos críticos y control de calidad en pipelines de entrega.',
    evidence: 'Banca e insurtech · experiencia reciente',
    tags: ['New Relic', 'SonarQube', 'CI/CD'],
  },
  {
    title: 'Contenedores y entornos Linux',
    description:
      'Empaquetado y operación de servicios en entornos Linux con flujos de CI/CD y compose.',
    evidence: 'Práctica transversal en despliegue de microservicios',
    tags: ['Docker', 'Docker Compose', 'Linux', 'GitLab CI/CD'],
  },
]

export const services: ServiceItem[] = [
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description:
      'Desarrollo de aplicaciones web completas, desde interfaces hasta APIs y persistencia.',
    related: ['TypeScript', 'React', 'Next.js', 'Spring Boot', 'PostgreSQL'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description:
      'Desarrollo de APIs REST, microservicios, integraciones y sistemas empresariales.',
    related: ['Java', 'Kotlin', 'Spring Boot', 'Quarkus', 'REST'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description:
      'Interfaces web modernas, responsive e integradas con servicios backend.',
    related: ['React', 'Next.js', 'TypeScript', 'CSS', 'APIs REST'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    description:
      'Contenedorización, configuración de entornos, CI/CD y despliegue de aplicaciones.',
    related: ['Docker', 'CI/CD', 'Linux', 'Google Cloud', 'Kong'],
  },
  {
    id: 'architecture',
    title: 'Software Architecture',
    description:
      'Diseño de soluciones técnicas, modelado de dominios y modernización de sistemas existentes.',
    related: ['Microservicios', 'BFF', 'DDD', 'Clean Architecture'],
  },
  {
    id: 'mvp',
    title: 'MVP Development',
    description:
      'Acompañamiento técnico para transformar una idea en un producto digital funcional.',
    related: ['Discovery', 'Arquitectura', 'Full stack', 'Deploy'],
  },
]

export const contactIntents = [
  'Desarrollo de productos digitales',
  'Proyectos freelance',
  'Colaboraciones técnicas',
  'Oportunidades laborales',
] as const

export const experiences: ExperienceItem[] = [
  {
    years: 'FEB 2025 — HOY',
    role: 'Backend Engineer (Semi Senior)',
    company: 'itti — ueno bank',
    location: 'Remoto',
    summary:
      'Ownership de seguros y BFFs sobre arquitectura distribuida cloud en un entorno bancario regulado.',
    achievements: [
      'Levantar y evolucionar el dominio de seguros desde cero junto al equipo de plataforma.',
      'Operar persistencia y mensajería AWS (DocumentDB, DynamoDB, PostgreSQL, SQS, SNS, SES) con arquitectura orientada a eventos.',
      'Blindar integraciones bancarias sensibles con gateway, auth y cifrado de punta a punta.',
      'Incorporar desarrollo asistido por IA (SDD, Cursor, GitHub Copilot) al flujo diario de entrega.',
      'Mantener calidad con New Relic, SonarQube y pipelines de CI/CD.',
    ],
    stack: ['Kotlin', 'Spring Boot', 'AWS', 'DocumentDB', 'SQS/SNS', 'Kong Gateway', 'Spec Kit'],
  },
  {
    years: 'AGO 2024 — ENE 2025',
    role: 'Backend Developer',
    company: 'CDT Soluciones Tecnológicas',
    location: 'Buenos Aires, AR',
    summary: 'Backend en Java/Quarkus con foco en asincronía cloud y mantenibilidad.',
    achievements: [
      'Sostener y extender servicios productivos en Java y Quarkus.',
      'Mover trabajo pesado a colas con Google Cloud Tasks.',
      'Bajar fricción de cambio con refactor y documentación técnica clara.',
    ],
    stack: ['Java', 'Quarkus', 'Google Cloud Tasks', 'Documentación'],
  },
  {
    years: 'OCT 2022 — JUL 2024',
    role: 'Java Backend Developer',
    company: 'Life Insurtech (ex Cardif)',
    location: 'Buenos Aires, AR',
    summary: 'Backend de seguros conectado a retail masivo y bases empresariales.',
    achievements: [
      'Operar microservicios Java en un dominio de pólizas de alto tráfico.',
      'Coordinar integraciones con partners retail de escala nacional.',
      'Acompañar la salida gradual de capacidades desde monolitos hacia microservicios.',
    ],
    stack: ['Java', 'Spring Boot', 'SQL Server', 'Oracle'],
  },
  {
    years: 'SEP 2021 — SEP 2022',
    role: 'Desarrollador Java Junior',
    company: 'Quinto Impacto',
    location: 'Mendoza, AR',
    summary: 'Primeros años de backend en proyectos de impacto social y educación.',
    achievements: [
      'Aportar features backend en una plataforma de préstamos para ASOBAN.',
      'Colaborar en la plataforma de cursos de la Cámara Argentina de la Construcción.',
    ],
    stack: ['Java', 'Backend', 'Trabajo colaborativo'],
  },
]

export const education: EducationItem[] = [
  {
    years: 'ENE 2025 — HOY',
    degree: 'Ingeniería de Software Comercial',
    institution: 'Jala University',
    status: 'En curso',
  },
  {
    years: 'MAR 2022 — DIC 2023',
    degree: 'Certified Tech Developer',
    institution: 'Digital House',
  },
  {
    years: 'MAR 2019 — 2022',
    degree: 'Ingeniería Electrónica',
    institution: 'Universidad Tecnológica Nacional (UTN)',
  },
  {
    years: 'JUL 2020 — DIC 2020',
    degree: 'Desarrollador Full Stack',
    institution: 'Egg Education',
  },
  {
    years: 'AGO 2019 — NOV 2019',
    degree: 'Diseño Web',
    institution: 'Casa del Futuro',
  },
]
