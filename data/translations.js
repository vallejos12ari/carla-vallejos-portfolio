const sharedProjects = {
  featuredId: "ayudaya",
  featuredHref: "https://ayudaya.onrender.com/",
  featuredTechnologies: ["C#", "ASP.NET Core MVC", "Razor", "PostgreSQL", "Git", "GitHub", "Render", "Neon"],
  captures: [
    { id: "cover", src: "/images/ayudaya/portada.jpeg", width: 970, height: 572 },
    { id: "center-registration", src: "/images/ayudaya/registro-centro.jpeg", width: 1320, height: 644 },
    { id: "center-hours", src: "/images/ayudaya/horarios-centro.jpeg", width: 1320, height: 644 },
    { id: "center-map", src: "/images/ayudaya/mapa-centro.jpeg", width: 1320, height: 644 },
  ],
  academicIds: ["android-contactos", "gestion-tareas", "gestion-salon-eventos"],
};

const spanishProjects = {
  ...sharedProjects,
  labels: {
    technology: "Tecnologías",
    generalFeatures: "Funcionalidades generales",
    contributions: "Contribuciones personales",
    caseStudy: "Caso de estudio",
    gallery: "Galería de funcionalidades",
    liveApplication: "Ver aplicación en vivo",
    otherProjects: "Otros proyectos",
  },
  featured: {
    title: "AyudaYa",
    subtitle: "Plataforma web de gestión de asistencia en emergencias",
    context: "Proyecto integrador colaborativo de la UTN · 2026",
    status: "Finalizado y desplegado",
    description: "Aplicación web colaborativa orientada a la gestión de organizaciones, centros de asistencia y solicitudes de ayuda.",
    generalFeatures: ["Gestión de organizaciones y centros de asistencia.", "Consulta de centros y solicitudes de ayuda."],
    contributions: ["Registro de centros de asistencia.", "Visualización de centros.", "Integración del mapa para su ubicación geográfica."],
    captures: [
      { id: "cover", label: "Portada de AyudaYa", alt: "Portada pública de AyudaYa con acceso a centros de ayuda y opciones de asistencia", description: "Vista pública inicial de la plataforma y acceso a la búsqueda de centros de ayuda." },
      { id: "center-registration", label: "Registro de centros", alt: "Formulario de AyudaYa para registrar un nuevo centro de asistencia", description: "Formulario de registro de un centro de asistencia." },
      { id: "center-hours", label: "Horarios de atención", alt: "Formulario de AyudaYa para configurar días y horarios de atención de un centro", description: "Configuración de días y horarios de atención." },
      { id: "center-map", label: "Mapa de centros", alt: "Mapa de AyudaYa con la ubicación geográfica de un centro de asistencia", description: "Visualización de la ubicación geográfica de un centro." },
    ],
  },
  academic: [
    { id: "android-contactos", title: "Aplicación Android de gestión de contactos", context: "UTN · 2026", status: "Referencia académica", description: "Aplicación Android con formularios, validaciones, navegación entre pantallas y persistencia de datos con SQLite.", technologies: ["Java", "Android", "XML", "SQLite"], contributions: ["Desarrollo de formularios con validaciones.", "Implementación de listado de contactos y consultas mediante componentes nativos de Android."] },
    { id: "gestion-tareas", title: "Sistema de Gestión de Tareas", context: "UTN · 2025", status: "Referencia académica", description: "Sistema con interfaz, validaciones, formularios, consultas SQL y conexión de vistas con lógica backend.", technologies: ["C#", "SQL"], contributions: ["Implementación de arquitectura en capas para organizar el flujo del sistema."] },
    { id: "gestion-salon-eventos", title: "Sistema de Gestión de Salón de Eventos", context: "UTN · 2025", status: "Referencia académica", description: "Sistema orientado al registro y la administración de datos relacionados con un salón de eventos.", technologies: ["C++"], contributions: ["Desarrollo de módulos de registro y administración de datos, lógica de negocio y pruebas funcionales."] },
  ],
};

const englishProjects = {
  ...sharedProjects,
  labels: {
    technology: "Technologies",
    generalFeatures: "General features",
    contributions: "Personal contributions",
    caseStudy: "Case study",
    gallery: "Features gallery",
    liveApplication: "View live application",
    otherProjects: "Other projects",
  },
  featured: {
    title: "AyudaYa",
    subtitle: "Web platform for emergency assistance management",
    context: "UTN collaborative capstone project · 2026",
    status: "Completed and deployed",
    description: "Collaborative web application focused on managing organizations, assistance centers, and help requests.",
    generalFeatures: ["Management of organizations and assistance centers.", "Search for assistance centers and help requests."],
    contributions: ["Registration of assistance centers.", "Display of assistance centers.", "Map integration to display assistance center locations."],
    captures: [
      { id: "cover", label: "AyudaYa cover", alt: "Public AyudaYa homepage with access to assistance centers and support options", description: "Public platform homepage and access to assistance center search." },
      { id: "center-registration", label: "Center registration", alt: "AyudaYa form for registering a new assistance center", description: "Assistance center registration form." },
      { id: "center-hours", label: "Opening hours", alt: "AyudaYa form for configuring an assistance center's days and opening hours", description: "Configuration of opening days and hours." },
      { id: "center-map", label: "Center map", alt: "AyudaYa map showing the geographic location of an assistance center", description: "Display of an assistance center's geographic location." },
    ],
  },
  academic: [
    { id: "android-contactos", title: "Android Contact Management Application", context: "UTN · 2026", status: "Academic reference", description: "Android application with forms, validations, screen navigation, and data persistence using SQLite.", technologies: ["Java", "Android", "XML", "SQLite"], contributions: ["Development of forms with validations.", "Implementation of contact listings and queries using native Android components."] },
    { id: "gestion-tareas", title: "Task Management System", context: "UTN · 2025", status: "Academic reference", description: "System with an interface, validations, forms, SQL queries, and connections between views and backend logic.", technologies: ["C#", "SQL"], contributions: ["Implementation of a layered architecture to organize the system flow."] },
    { id: "gestion-salon-eventos", title: "Event Hall Management System", context: "UTN · 2025", status: "Academic reference", description: "System focused on registering and managing data related to an event hall.", technologies: ["C++"], contributions: ["Development of data registration and management modules, business logic, and functional testing."] },
  ],
};

const baseTechnologyItems = [
  { id: "web-mobile", items: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Vite", "Spring Boot", "ASP.NET Core MVC", "Razor", "HTML5", "CSS3", "Android", "Consumo de APIs"] },
  { id: "languages", items: ["JavaScript", "Java", "C++", "C#", "PHP", "SQL"] },
  { id: "data-fundamentals", items: ["PostgreSQL", "SQL Server", "SQLite", "Consultas", "CRUD", "Persistencia de datos", "POO", "Arquitectura en capas", "Validaciones", "Pruebas funcionales"] },
  { id: "tools-deployment", items: ["Git", "GitHub", "Visual Studio", "SSMS", "Android Studio", "Jira", "Vercel"] },
  { id: "ayudaya-stack", items: ["C#", "ASP.NET Core MVC", "Razor", "PostgreSQL", "Git", "GitHub", "Render", "Neon"] },
  { id: "ai-assisted-development", items: ["ChatGPT", "GitHub Copilot", "Codex", "Cursor", "Gemini"] },
];

const englishTechnologyItems = {
  "Consumo de APIs": "API consumption",
  Consultas: "Queries",
  "Persistencia de datos": "Data persistence",
  POO: "OOP",
  "Arquitectura en capas": "Layered architecture",
  Validaciones: "Validations",
  "Pruebas funcionales": "Functional testing",
};

const englishTechnologyGroups = baseTechnologyItems.map((group, index) => ({
  ...group,
  items: group.items.map((item) => englishTechnologyItems[item] ?? item),
  title: ["Web and mobile development", "Languages", "Databases and fundamentals", "Tools, management and deployment", "Technologies used in AyudaYa", "AI-assisted development"][index],
}));

const spanish = {
  metadata: { title: "Carla Vallejos Ari | Software Developer", description: "Portfolio profesional de Carla Vallejos Ari, Software Developer." },
  language: { label: "Selector de idioma", spanish: "ES", english: "EN" },
  navigation: { home: "Inicio", about: "Sobre mí", projects: "Proyectos", contact: "Contacto", main: "Navegación principal", mobile: "Navegación móvil", menuOpen: "Abrir menú", menuClose: "Cerrar menú", homeLabel: "Carla Vallejos Ari, ir al inicio" },
  theme: { switchToDark: "Cambiar a modo oscuro", switchToLight: "Cambiar a modo claro" },
  footer: { portfolio: "Portfolio profesional" },
  hero: { title: "Carla Vallejos Ari", role: "Software Developer", description: "Desarrolladora de software con experiencia práctica en desarrollo web, proyectos colaborativos y aplicaciones académicas. Enfoque en JavaScript, React, bases de datos SQL y trabajo colaborativo con Git y GitHub.", projects: "Ver proyectos", contact: "Contactarme" },
  about: { eyebrow: "Perfil", title: "Sobre mí", paragraphs: ["Soy egresada de la Tecnicatura Universitaria en Programación de la UTN y estudiante de primer año de Ingeniería en Informática en la Universidad de Palermo. Actualmente trabajo como desarrolladora de software.", "Cuento con experiencia práctica en desarrollo web freelance, tutorías de React y JavaScript, proyectos colaborativos y aplicaciones académicas. También aplico prompt engineering, debugging asistido por IA, code review y planificación en mi trabajo de desarrollo."] },
  technologies: { eyebrow: "Herramientas", title: "Tecnologías", groups: baseTechnologyItems.map((group, index) => ({ ...group, title: ["Desarrollo web y mobile", "Lenguajes", "Bases de datos y fundamentos", "Herramientas, gestión y despliegue", "Aplicadas en AyudaYa", "Desarrollo asistido por IA"][index] })), learningTitle: "En aprendizaje y aplicación práctica", learningText: "Next.js y Tailwind CSS forman parte del aprendizaje actual y se están aplicando en la construcción de este portfolio." },
  projects: { eyebrow: null, title: "Proyectos", data: spanishProjects },
  experience: { eyebrow: "Recorrido", title: "Experiencia laboral", items: [{ period: "No Country · Dic. 2026 - actualidad · Simulación laboral · Part time", role: "Full Stack Developer - Startup CRM", description: "Participación en el desarrollo colaborativo de una plataforma CRM omnicanal orientada a la gestión de clientes, leads y comunicaciones mediante WhatsApp y correo electrónico. Proyecto en etapa inicial, bajo metodología Scrum y control de versiones con Git y GitHub. Stack: Java, Spring Boot, React, Vite y PostgreSQL. Participación en desarrollo en curso, sin atribuir funcionalidades o resultados no realizados." }, { period: "CoderHouse · 2025", role: "Tutora Freelance de React y JavaScript", description: "Tutorías a estudiantes, revisión de proyectos y acompañamiento en la resolución de desafíos prácticos con React y JavaScript." }, { period: "No Country · 2025", role: "Frontend Developer - Proyecto colaborativo", description: "Implementación de interfaces con HTML, CSS y JavaScript a partir de diseños provistos. Trabajo colaborativo, integración visual y uso de control de versiones." }, { period: "Independiente · 2024 · 6 meses", role: "Desarrolladora Web Freelance", description: "Desarrollo y optimización de sitios web utilizando PHP y CSS. Ajustes de interfaz, estilos, mantenimiento de páginas y colaboración en diseño UI/UX." }, { period: "Proyecto de desarrollo · 2024 · 6 meses", role: "Desarrolladora - Proyecto E-commerce de productos comestibles", description: "Participación durante seis meses en un proyecto e-commerce orientado a la comercialización de productos comestibles. Colaboración en tareas de desarrollo y evolución del sitio dentro de un proyecto de trabajo sostenido." }] },
  education: { eyebrow: "Formación", title: "Formación académica", items: [{ period: "Universidad de Palermo · 2026 - actualidad", title: "Ingeniería en Informática", description: "Estudiante de primer año." }, { period: "Universidad Tecnológica Nacional (UTN) · 2024 - diciembre de 2026", title: "Tecnicatura Universitaria en Programación", description: "Egresada." }, { period: "Formación complementaria", description: "CoderHouse: HTML/CSS, JavaScript y React (2021). Curso de Bases de Datos - MaxiPrograma (2025)." }, { period: "Idiomas", title: "Competencias lingüísticas", languages: ["Inglés — B2", "Alemán — A2", "Francés — A2"] }] },
  contact: { eyebrow: "Contacto", title: "Hablemos", description: "Estoy disponible para oportunidades como Software Developer.", locationLabel: "Ubicación", location: "Los Polvorines, Buenos Aires, Argentina", email: "it.vallejos.ari@gmail.com" },
  resume: { eyebrow: "Currículum", title: "Descargar CV", description: "Descargá mi CV para conocer mi formación, experiencia y proyectos técnicos.", button: "Descargar CV", filename: "CV_Carla_Vallejos_Ari_Software_Developer.pdf" },
};

const english = {
  metadata: { title: "Carla Vallejos Ari | Software Developer", description: "Professional portfolio of Carla Vallejos Ari, Software Developer." },
  language: { label: "Language selector", spanish: "ES", english: "EN" },
  navigation: { home: "Home", about: "About", projects: "Projects", contact: "Contact", main: "Main navigation", mobile: "Mobile navigation", menuOpen: "Open menu", menuClose: "Close menu", homeLabel: "Carla Vallejos Ari, go to home" },
  theme: { switchToDark: "Switch to dark mode", switchToLight: "Switch to light mode" },
  footer: { portfolio: "Professional portfolio" },
  hero: { title: "Carla Vallejos Ari", role: "Software Developer", description: "Software developer with practical experience in web development, collaborative projects, and academic applications. Focused on JavaScript, React, SQL databases, and collaborative work with Git and GitHub.", projects: "View projects", contact: "Contact me" },
  about: { eyebrow: "Profile", title: "About me", paragraphs: ["I graduated with a University Technician Degree in Programming from UTN and I am currently a first-year Computer Engineering student at Universidad de Palermo. I currently work as a software developer.", "I have practical experience in freelance web development, React and JavaScript tutoring, collaborative projects, and academic applications. I also apply prompt engineering, AI-assisted debugging, code review, and planning in my development work."] },
  technologies: { eyebrow: "Tools", title: "Technologies", groups: englishTechnologyGroups, learningTitle: "Learning and practical application", learningText: "Next.js and Tailwind CSS are part of my current learning process and are being applied while building this portfolio." },
  projects: { eyebrow: null, title: "Projects", data: englishProjects },
  experience: { eyebrow: "Journey", title: "Work experience", items: [{ period: "No Country · Dec. 2026 - present · Work simulation · Part-time", role: "Full Stack Developer - Startup CRM", description: "Participation in the collaborative development of an omnichannel CRM platform focused on managing customers, leads, and communications through WhatsApp and email. Early-stage project following Scrum and version control with Git and GitHub. Stack: Java, Spring Boot, React, Vite, and PostgreSQL. Ongoing development participation, without attributing uncompleted features or results." }, { period: "CoderHouse · 2025", role: "Freelance React and JavaScript Tutor", description: "Tutoring students, reviewing projects, and supporting them as they solve practical challenges with React and JavaScript." }, { period: "No Country · 2025", role: "Frontend Developer — Collaborative Project", description: "Implemented interfaces with HTML, CSS, and JavaScript based on provided designs. Collaborative work, visual integration, and version control." }, { period: "Independent · 2024 · 6 months", role: "Freelance Web Developer", description: "Developed and optimized websites using PHP and CSS. Interface adjustments, styling, page maintenance, and collaboration on UI/UX design." }, { period: "Development Project · 2024 · 6 months", role: "Developer — Grocery E-commerce Project", description: "Participated for six months in an e-commerce project focused on selling grocery products. Collaborated on development tasks and the ongoing evolution of the website." }] },
  education: { eyebrow: "Education", title: "Academic background", items: [{ period: "Universidad de Palermo · 2026 - present", title: "Computer Engineering", description: "First-year student." }, { period: "Universidad Tecnológica Nacional (UTN) · 2024 - December 2026", title: "University Technician in Programming", description: "Graduate." }, { period: "Additional training", description: "CoderHouse: HTML/CSS, JavaScript, and React (2021). Database Course — MaxiPrograma (2025)." }, { period: "Languages", title: "Language skills", languages: ["English — B2", "German — A2", "French — A2"] }] },
  contact: { eyebrow: "Contact", title: "Let’s talk", description: "I am available for opportunities as a Software Developer.", locationLabel: "Location", location: "Los Polvorines, Buenos Aires, Argentina", email: "it.vallejos.ari@gmail.com" },
  resume: { eyebrow: "Resume", title: "Download CV", description: "Download my CV to learn more about my education, experience, and technical projects.", note: "CV available in Spanish.", button: "Download CV", filename: "CV_Carla_Vallejos_Ari_Software_Developer.pdf" },
};

export const translations = { es: spanish, en: english };
