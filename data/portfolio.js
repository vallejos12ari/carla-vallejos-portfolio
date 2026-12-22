const ayudayaCaptures = [
  {
    id: "cover",
    label: "Portada de AyudaYa",
    alt: "Portada pública de AyudaYa con acceso a centros de ayuda y opciones de asistencia",
    description: "Vista pública inicial de la plataforma y acceso a la búsqueda de centros de ayuda.",
    src: "/images/ayudaya/portada.jpeg",
    width: 970,
    height: 572,
  },
  {
    id: "center-registration",
    label: "Registro de centros",
    alt: "Formulario de AyudaYa para registrar un nuevo centro de asistencia",
    description: "Formulario de registro de un centro de asistencia.",
    src: "/images/ayudaya/registro-centro.jpeg",
    width: 1320,
    height: 644,
  },
  {
    id: "center-hours",
    label: "Horarios de atención",
    alt: "Formulario de AyudaYa para configurar días y horarios de atención de un centro",
    description: "Configuración de días y horarios de atención.",
    src: "/images/ayudaya/horarios-centro.jpeg",
    width: 1320,
    height: 644,
  },
  {
    id: "center-map",
    label: "Mapa de centros",
    alt: "Mapa de AyudaYa con la ubicación geográfica de un centro de asistencia",
    description: "Visualización de la ubicación geográfica de un centro.",
    src: "/images/ayudaya/mapa-centro.jpeg",
    width: 1320,
    height: 644,
  },
];

export const technologyGroups = [
  {
    id: "web-mobile",
    title: "Desarrollo web y mobile",
    items: ["JavaScript", "React", "Vite", "Spring Boot", "ASP.NET Core MVC", "Razor", "HTML5", "CSS3", "Android", "Consumo de APIs"],
  },
  {
    id: "languages",
    title: "Lenguajes",
    items: ["JavaScript", "Java", "C++", "C#", "PHP", "SQL"],
  },
  {
    id: "data-fundamentals",
    title: "Bases de datos y fundamentos",
    items: ["PostgreSQL", "SQL Server", "SQLite", "Consultas", "CRUD", "Persistencia de datos", "POO", "Arquitectura en capas", "Validaciones", "Pruebas funcionales"],
  },
  {
    id: "tools-deployment",
    title: "Herramientas, gestión y despliegue",
    items: ["Git", "GitHub", "Visual Studio", "SSMS", "Android Studio", "Jira", "Vercel"],
  },
  {
    id: "ayudaya-stack",
    title: "Aplicadas en AyudaYa",
    items: ["C#", "ASP.NET Core MVC", "Razor", "PostgreSQL", "Git", "GitHub", "Render", "Neon"],
  },
  {
    id: "ai-assisted-development",
    title: "Desarrollo asistido por IA",
    items: ["ChatGPT", "GitHub Copilot", "Codex", "Cursor", "Gemini"],
  },
];

export const learningTechnologies = ["Next.js", "Tailwind CSS"];

export const featuredProject = {
  id: "ayudaya",
  title: "AyudaYa",
  subtitle: "Plataforma web de gestión de asistencia en emergencias",
  context: "Proyecto integrador colaborativo de la UTN · 2026",
  status: "Finalizado y desplegado",
  description:
    "Aplicación web colaborativa orientada a la gestión de organizaciones, centros de asistencia y solicitudes de ayuda.",
  technologies: ["C#", "ASP.NET Core MVC", "Razor", "PostgreSQL", "Git", "GitHub", "Render", "Neon"],
  generalFeatures: [
    "Gestión de organizaciones y centros de asistencia.",
    "Consulta de centros y solicitudes de ayuda.",
  ],
  contributions: [
    "Registro de centros de asistencia.",
    "Visualización de centros.",
    "Integración del mapa para su ubicación geográfica.",
  ],
  href: "https://ayudaya.onrender.com/",
  captures: ayudayaCaptures,
};

export const academicProjects = [
  {
    id: "android-contactos",
    title: "Aplicación Android de gestión de contactos",
    context: "UTN · 2026",
    status: "Referencia académica",
    description:
      "Aplicación Android con formularios, validaciones, navegación entre pantallas y persistencia de datos con SQLite.",
    technologies: ["Java", "Android", "XML", "SQLite"],
    contributions: [
      "Desarrollo de formularios con validaciones.",
      "Implementación de listado de contactos y consultas mediante componentes nativos de Android.",
    ],
  },
  {
    id: "gestion-tareas",
    title: "Sistema de Gestión de Tareas",
    context: "UTN · 2025",
    status: "Referencia académica",
    description:
      "Sistema con interfaz, validaciones, formularios, consultas SQL y conexión de vistas con lógica backend.",
    technologies: ["C#", "SQL"],
    contributions: [
      "Implementación de arquitectura en capas para organizar el flujo del sistema.",
    ],
  },
  {
    id: "gestion-salon-eventos",
    title: "Sistema de Gestión de Salón de Eventos",
    context: "UTN · 2025",
    status: "Referencia académica",
    description:
      "Sistema orientado al registro y la administración de datos relacionados con un salón de eventos.",
    technologies: ["C++"],
    contributions: [
      "Desarrollo de módulos de registro y administración de datos, lógica de negocio y pruebas funcionales.",
    ],
  },
];
