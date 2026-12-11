// Everything the page says, in both languages. Edit here; the components only lay it out.

export type Lang = "en" | "es";

// Prefixes a path of this site with the base it is served under ("/" on javier.pm).
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;

export const links = {
  linkedin: "https://www.linkedin.com/in/javierpm",
  github: "https://github.com/javissimo",
  inklan: "https://inklan.com",
  minibar360: "https://minibar360.com",
};

interface Station {
  name: string;
  sub: string;
}

export interface Project {
  id: "inklan" | "minibar360";
  name: string;
  kicker: string;
  since: string;
  // The product's own overline and headline, as on its website.
  eyebrow: string;
  tagline: string[];
  body: string[];
  facts: [string, string][];
  hood?: { label: string; text: string };
  link: { label: string; href: string };
  // Alternative text for the screens shown, in the order Showcase.astro places them.
  shots: string[];
}

interface Job {
  years: string;
  company: string;
  place: string;
  role: string;
  text: string;
  stack: string[];
}

interface Copy {
  meta: { title: string; description: string };
  nav: { now: string; factory: string; experience: string; background: string; contact: string };
  skip: string;
  themeToggle: string;
  otherLang: { label: string; name: string; href: string };
  hero: {
    overline: string[];
    // The headline is split so the middle word can be set in italic.
    headline: [string, string, string];
    lede: string;
    aside: string;
    ctaWork: string;
    ctaContact: string;
  };
  figure: {
    alt: string;
    stations: Record<"spec" | "plan" | "build" | "verify" | "review" | "ship", Station>;
    rework: string;
    agents: string;
    shipped: string;
    reworked: string;
    waiting: string;
    caption: string;
  };
  now: { label: string; title: string; projects: Project[] };
  // Each principle is tagged with the station of the hero figure it is about.
  factory: {
    label: string;
    title: string;
    intro: string;
    items: { station: "spec" | "plan" | "build" | "verify"; title: string; text: string }[];
  };
  experience: { label: string; title: string; jobs: Job[] };
  background: {
    label: string;
    title: string;
    toolbox: { label: string; items: [string, string][] };
    education: { label: string; items: { years: string; title: string; place: string; note?: string }[] };
    languages: { label: string; items: [string, string][] };
    offline: { label: string; text: string };
  };
  contact: { label: string; title: [string, string]; body: string; linkedin: string; github: string };
  footer: { privacy: string; built: string };
}

export const copy: Record<Lang, Copy> = {
  en: {
    meta: {
      title: "Javier Peralta Muñoz — Software engineer, AI agents and architecture",
      description:
        "Software engineer in southern Spain. Scalable .NET, Azure and Angular architectures, and the AI agent factories that build them.",
    },
    nav: { now: "Now", factory: "Factory", experience: "Experience", background: "Background", contact: "Contact" },
    skip: "Skip to content",
    themeToggle: "Switch between light and dark",
    otherLang: { label: "ES", name: "Versión en español", href: "/es/" },
    hero: {
      overline: ["Software engineer", "Agents and architecture", "Southern Spain"],
      headline: ["Architecture for the ", "agent", " era."],
      lede: "I’m Javier. For more than ten years I have designed the architecture of enterprise software, from the .NET services at the back to the Angular apps at the front. Now I also design the agent factories that build it: specs in, reviewed software out.",
      aside:
        "Agents can write the code. The architecture, the gates and the costs are still a person’s job.",
      ctaWork: "What I’m building",
      ctaContact: "Say hello",
    },
    figure: {
      alt: "Diagram of an agent factory: a spec is planned, built by agents, verified by tests, reviewed by a person and shipped. Work that fails verification goes back to the agents.",
      stations: {
        spec: { name: "Spec", sub: "proposal" },
        plan: { name: "Plan", sub: "design" },
        build: { name: "Build", sub: "agents" },
        verify: { name: "Verify", sub: "tests" },
        review: { name: "Review", sub: "a person" },
        ship: { name: "Ship", sub: "production" },
      },
      rework: "rework",
      agents: "Agents",
      shipped: "Shipped",
      reworked: "Reworked",
      waiting: "Waiting on review",
      caption:
        "An agent factory, simulated. Specs are planned, built by agents, verified by tests and reviewed by a person. Add agents and watch where the work piles up: a line is only as fast as its gates.",
    },
    now: {
      label: "Now",
      title: "Two products you can use today.",
      projects: [
        {
          id: "inklan",
          name: "inklan",
          kicker: "Founder",
          since: "2026 –",
          eyebrow: "Plans · People · Places",
          tagline: ["Less scrolling.", "More going out."],
          shots: [
            "inklan app: a plan for an evening of rooftop jazz, with who is hosting and who is going",
            "inklan app: a map of the events around Barcelona",
            "inklan app: the group chat of a plan",
          ],
          body: [
            "A social app for discovering events, making plans and joining communities, live on iOS and Android, with a portal where organizations sell tickets.",
            "I designed and built it end to end: the product, the apps, the backend, the infrastructure and the support inbox.",
          ],
          facts: [
            ["Team", "1 person"],
            ["Products", "iOS app, Android app, web portal"],
            ["Launch", "8 countries, 7 languages"],
            ["Funding", "Self-funded, 0 investors"],
            ["Privacy", "Encrypted chats, no ads, no trackers"],
          ],
          hood: {
            label: "Under the hood",
            text: ".NET microservices on Kubernetes, PostgreSQL and RabbitMQ behind them, Angular and Capacitor in front, Terraform and GitOps underneath. Hosted in Europe.",
          },
          link: { label: "Visit inklan.com", href: links.inklan },
        },
        {
          id: "minibar360",
          name: "Minibar360",
          kicker: "Lead software engineer",
          since: "2026 –",
          eyebrow: "Full-service minibar outsourcing",
          tagline: ["Full-service minibar", "outsourcing for hotels."],
          shots: [
            "Minibar360 reception console: the rooms with minibar charges still to collect",
            "Minibar360 installer app: the door sensors of each room, by floor",
          ],
          body: [
            "Hotel guests pay for the minibar from their phone. Reception, the people who restock the rooms and the installers of the door sensors work from the same platform.",
            "I built it from scratch as principal developer and took it to production in about two months.",
          ],
          facts: [
            ["Backend", ".NET 11 microservices"],
            ["Frontend", "Angular"],
            ["Payments", "Stripe"],
            ["IoT", "A hub for Zigbee door sensors"],
            ["Platform", "Kubernetes with GitOps on Scaleway"],
          ],
          link: { label: "Visit minibar360.com", href: links.minibar360 },
        },
      ],
    },
    factory: {
      label: "Factory",
      title: "An agent factory is mostly architecture.",
      intro:
        "A factory is what you get when agents stop being a chat window and become a production line: written specs go in, agents plan and build, and tests and a person decide what ships. It is how I build inklan and Minibar360.",
      items: [
        {
          station: "spec",
          title: "Specs are the interface",
          text: "Every change starts as a written proposal that agents and people can both read and argue with. inklan alone has close to 300 of them archived, against 76 living specs.",
        },
        {
          station: "plan",
          title: "Cost and failure are design inputs",
          text: "Which model does which task, what it may spend, and what happens when it refuses or times out are decided in the architecture, and recorded.",
        },
        {
          station: "build",
          title: "One rulebook, every tool",
          text: "Standards, skills and agent roles live in one place and are shared by Claude Code, Copilot, Codex, Cursor and Gemini. The line does not depend on one vendor.",
        },
        {
          station: "verify",
          title: "Gates before speed",
          text: "Adding agents is the easy part. Automated tests and a human review sit between an agent and production, and designing those gates is the real work.",
        },
      ],
    },
    experience: {
      label: "Experience",
      title: "Ten years building other people’s software.",
      jobs: [
        {
          years: "2026 –",
          company: "Oliver James",
          place: "Remote",
          role: "Software engineer, freelance",
          text: "A freelance engineering contract, alongside my own products.",
          stack: [],
        },
        {
          years: "2022 – 2026",
          company: "VavaCars",
          place: "Remote",
          role: "Lead development engineer, previously senior software engineer",
          text: "Four years, from senior to lead. Brought several enterprise applications into an Nx monorepo, delivered hybrid mobile and web applications from scratch to production, created the component library used across the whole ecosystem, and designed and ran microservices on Kubernetes.",
          stack: [".NET", "Azure", "Nx", "Kubernetes"],
        },
        {
          years: "2021 – 2022",
          company: "atwork.",
          place: "Madrid, remote",
          role: "Full-stack developer",
          text: "Designed the CI/CD strategy and the infrastructure, and shaped a .NET 6 backend with DDD and CQRS, a feature-based Angular frontend, and our own component library and design system.",
          stack: [".NET 6", "Angular", "Terraform", "Azure DevOps", "SpecFlow", "SonarQube"],
        },
        {
          years: "2021",
          company: "Daimler Group Services Madrid",
          place: "Madrid",
          role: "Senior software engineer",
          text: "Web applications for eXtollo, Daimler’s big data platform.",
          stack: [".NET Core", "Vue.js", "SAFe"],
        },
        {
          years: "2017 – 2021",
          company: "Visma Labs",
          place: "Madrid",
          role: "Software engineer, previously QA engineer",
          text: "Started in QA, automating tests, then moved into development: microservices deployed through YAML pipelines, and an early micro-frontends architecture.",
          stack: [".NET Core", "Angular", "Azure DevOps", "Selenium", "JMeter", "SpecFlow"],
        },
        {
          years: "2016 – 2017",
          company: "EY",
          place: "Madrid",
          role: "Business consultant",
          text: "Software development in .NET and database modelling in SQL Server.",
          stack: ["C#", "Visual Basic", "SQL Server"],
        },
      ],
    },
    background: {
      label: "Background",
      title: "What I work with, and where it comes from.",
      toolbox: {
        label: "Toolbox",
        items: [
          ["Agents", "Claude Code, Copilot, Codex, OpenSpec, MCP"],
          ["Backend", "C#, .NET, PostgreSQL, RabbitMQ"],
          ["Frontend", "TypeScript, Angular, Nx, Capacitor"],
          ["Platform", "Azure, Kubernetes, Terraform, GitOps"],
        ],
      },
      education: {
        label: "Education",
        items: [
          {
            years: "2019 – 2021",
            title: "MSc in Artificial Intelligence",
            place: "UNIR, Universidad Internacional de La Rioja",
          },
          {
            years: "2010 – 2016",
            title: "Bachelor in Telecommunication Technologies",
            place: "Universidad Carlos III de Madrid",
            note: "Erasmus+ year in electrical engineering and information technology at the Karlsruhe Institute of Technology.",
          },
        ],
      },
      languages: {
        label: "Languages",
        items: [
          ["Spanish", "Native"],
          ["English", "Professional · Cambridge CAE"],
          ["German", "Working knowledge"],
        ],
      },
      offline: {
        label: "Off the clock",
        text: "Piano and guitar, cooking, books, and travelling whenever a release allows it.",
      },
    },
    contact: {
      label: "Contact",
      title: ["Say ", "hello."],
      body: "I work well on my own, but it is always better together. LinkedIn is the quickest way to reach me.",
      linkedin: "Message me on LinkedIn",
      github: "GitHub",
    },
    footer: {
      privacy: "No cookies, no analytics, nothing loaded from anyone else.",
      built: "Set in Fraunces and IBM Plex Mono. Built with Astro in southern Spain.",
    },
  },

  es: {
    meta: {
      title: "Javier Peralta Muñoz — Ingeniero de software, agentes de IA y arquitectura",
      description:
        "Ingeniero de software en el sur de España. Arquitecturas escalables en .NET, Azure y Angular, y las fábricas de agentes de IA que las construyen.",
    },
    nav: { now: "Ahora", factory: "Fábrica", experience: "Experiencia", background: "Formación", contact: "Contacto" },
    skip: "Saltar al contenido",
    themeToggle: "Cambiar entre claro y oscuro",
    otherLang: { label: "EN", name: "English version", href: "/" },
    hero: {
      overline: ["Ingeniero de software", "Agentes y arquitectura", "Sur de España"],
      headline: ["Arquitectura para la era de los ", "agentes", "."],
      lede: "Soy Javier. Llevo más de diez años diseñando la arquitectura de software empresarial, desde los servicios en .NET del backend hasta las apps en Angular del frontend. Ahora también diseño las fábricas de agentes que lo construyen: entran especificaciones, sale software revisado.",
      aside:
        "Los agentes pueden escribir el código. La arquitectura, los controles y los costes siguen siendo cosa de una persona.",
      ctaWork: "En qué estoy trabajando",
      ctaContact: "Di hola",
    },
    figure: {
      alt: "Diagrama de una fábrica de agentes: una especificación se planifica, la construyen agentes, la verifican pruebas, la revisa una persona y se entrega. Lo que no pasa la verificación vuelve a los agentes.",
      stations: {
        spec: { name: "Spec", sub: "propuesta" },
        plan: { name: "Plan", sub: "diseño" },
        build: { name: "Construir", sub: "agentes" },
        verify: { name: "Verificar", sub: "pruebas" },
        review: { name: "Revisar", sub: "una persona" },
        ship: { name: "Entregar", sub: "producción" },
      },
      rework: "rehacer",
      agents: "Agentes",
      shipped: "Entregado",
      reworked: "Rehecho",
      waiting: "Esperando revisión",
      caption:
        "Una fábrica de agentes, simulada. Las especificaciones se planifican, las construyen agentes, las verifican pruebas y las revisa una persona. Añade agentes y mira dónde se acumula el trabajo: una línea va tan rápido como sus controles.",
    },
    now: {
      label: "Ahora",
      title: "Dos productos que ya se pueden usar.",
      projects: [
        {
          id: "inklan",
          name: "inklan",
          kicker: "Fundador",
          since: "2026 –",
          eyebrow: "Planes · Gente · Lugares",
          tagline: ["Menos pantalla.", "Más calle."],
          shots: [
            "App de inklan: un plan para una noche de jazz en una azotea, con quién lo organiza y quién va",
            "App de inklan: un mapa de los eventos cerca de Barcelona",
            "App de inklan: el chat de grupo de un plan",
          ],
          body: [
            "Una app social para descubrir eventos, hacer planes y unirse a comunidades, disponible en iOS y Android, con un portal donde las organizaciones venden entradas.",
            "La he diseñado y construido de punta a punta: el producto, las apps, el backend, la infraestructura y el buzón de soporte.",
          ],
          facts: [
            ["Equipo", "1 persona"],
            ["Productos", "App de iOS, app de Android, portal web"],
            ["Lanzamiento", "8 países, 7 idiomas"],
            ["Financiación", "Propia, 0 inversores"],
            ["Privacidad", "Chats cifrados, sin anuncios, sin rastreadores"],
          ],
          hood: {
            label: "Por dentro",
            text: "Microservicios en .NET sobre Kubernetes, con PostgreSQL y RabbitMQ detrás, Angular y Capacitor delante, y Terraform y GitOps por debajo. Alojado en Europa.",
          },
          link: { label: "Visitar inklan.com", href: links.inklan },
        },
        {
          id: "minibar360",
          name: "Minibar360",
          kicker: "Ingeniero de software principal",
          since: "2026 –",
          eyebrow: "Externalización integral del minibar",
          tagline: ["Externalización integral", "del minibar para hoteles."],
          shots: [
            "Consola de recepción de Minibar360: las habitaciones con cargos de minibar pendientes de cobro",
            "App de instalación de Minibar360: los sensores de puerta de cada habitación, por planta",
          ],
          body: [
            "Los huéspedes del hotel pagan el minibar desde el móvil. Recepción, quienes reponen las habitaciones y quienes instalan los sensores de puerta trabajan en la misma plataforma.",
            "Lo construí desde cero como desarrollador principal y lo llevé a producción en unos dos meses.",
          ],
          facts: [
            ["Backend", "Microservicios en .NET 11"],
            ["Frontend", "Angular"],
            ["Pagos", "Stripe"],
            ["IoT", "Un hub para sensores de puerta Zigbee"],
            ["Plataforma", "Kubernetes con GitOps en Scaleway"],
          ],
          link: { label: "Visitar minibar360.com", href: links.minibar360 },
        },
      ],
    },
    factory: {
      label: "Fábrica",
      title: "Una fábrica de agentes es, sobre todo, arquitectura.",
      intro:
        "Una fábrica es lo que sale cuando los agentes dejan de ser una ventana de chat y pasan a ser una línea de producción: entran especificaciones escritas, los agentes planifican y construyen, y las pruebas y una persona deciden qué se entrega. Así construyo inklan y Minibar360.",
      items: [
        {
          station: "spec",
          title: "La especificación es la interfaz",
          text: "Cada cambio empieza como una propuesta escrita que agentes y personas pueden leer y discutir. Solo inklan tiene cerca de 300 archivadas, sobre 76 especificaciones vivas.",
        },
        {
          station: "plan",
          title: "El coste y el fallo se diseñan",
          text: "Qué modelo hace qué tarea, cuánto puede gastar y qué pasa cuando se niega o no responde se decide en la arquitectura, y queda registrado.",
        },
        {
          station: "build",
          title: "Un reglamento, todas las herramientas",
          text: "Los estándares, las skills y los roles de los agentes viven en un solo sitio y los comparten Claude Code, Copilot, Codex, Cursor y Gemini. La línea no depende de un proveedor.",
        },
        {
          station: "verify",
          title: "Controles antes que velocidad",
          text: "Añadir agentes es lo fácil. Entre un agente y producción hay pruebas automáticas y una revisión humana, y diseñar esos controles es el trabajo de verdad.",
        },
      ],
    },
    experience: {
      label: "Experiencia",
      title: "Diez años haciendo el software de otros.",
      jobs: [
        {
          years: "2026 –",
          company: "Oliver James",
          place: "En remoto",
          role: "Ingeniero de software, freelance",
          text: "Un contrato de ingeniería como freelance, en paralelo a mis propios productos.",
          stack: [],
        },
        {
          years: "2022 – 2026",
          company: "VavaCars",
          place: "En remoto",
          role: "Lead development engineer, antes ingeniero de software sénior",
          text: "Cuatro años, de sénior a lead. Llevé varias aplicaciones empresariales a un monorepo con Nx, entregué aplicaciones web y móviles híbridas desde cero hasta producción, creé la librería de componentes que usa todo el ecosistema, y diseñé y operé microservicios en Kubernetes.",
          stack: [".NET", "Azure", "Nx", "Kubernetes"],
        },
        {
          years: "2021 – 2022",
          company: "atwork.",
          place: "Madrid, en remoto",
          role: "Desarrollador full stack",
          text: "Diseñé la estrategia de CI/CD y la infraestructura, y di forma a un backend en .NET 6 con DDD y CQRS, a un frontend en Angular organizado por funcionalidades, y a nuestra propia librería de componentes y sistema de diseño.",
          stack: [".NET 6", "Angular", "Terraform", "Azure DevOps", "SpecFlow", "SonarQube"],
        },
        {
          years: "2021",
          company: "Daimler Group Services Madrid",
          place: "Madrid",
          role: "Ingeniero de software sénior",
          text: "Aplicaciones web para eXtollo, la plataforma de big data de Daimler.",
          stack: [".NET Core", "Vue.js", "SAFe"],
        },
        {
          years: "2017 – 2021",
          company: "Visma Labs",
          place: "Madrid",
          role: "Ingeniero de software, antes ingeniero de QA",
          text: "Empecé en QA, automatizando pruebas, y pasé a desarrollo: microservicios desplegados con pipelines en YAML y una de las primeras arquitecturas de micro-frontends.",
          stack: [".NET Core", "Angular", "Azure DevOps", "Selenium", "JMeter", "SpecFlow"],
        },
        {
          years: "2016 – 2017",
          company: "EY",
          place: "Madrid",
          role: "Consultor de negocio",
          text: "Desarrollo de software en .NET y modelado de bases de datos en SQL Server.",
          stack: ["C#", "Visual Basic", "SQL Server"],
        },
      ],
    },
    background: {
      label: "Formación",
      title: "Con qué trabajo, y de dónde viene.",
      toolbox: {
        label: "Herramientas",
        items: [
          ["Agentes", "Claude Code, Copilot, Codex, OpenSpec, MCP"],
          ["Backend", "C#, .NET, PostgreSQL, RabbitMQ"],
          ["Frontend", "TypeScript, Angular, Nx, Capacitor"],
          ["Plataforma", "Azure, Kubernetes, Terraform, GitOps"],
        ],
      },
      education: {
        label: "Estudios",
        items: [
          {
            years: "2019 – 2021",
            title: "Máster Universitario en Inteligencia Artificial",
            place: "UNIR, Universidad Internacional de La Rioja",
          },
          {
            years: "2010 – 2016",
            title: "Grado en Ingeniería en Tecnologías de Telecomunicación",
            place: "Universidad Carlos III de Madrid",
            note: "Año de Erasmus+ en ingeniería eléctrica y tecnologías de la información en el Karlsruhe Institute of Technology.",
          },
        ],
      },
      languages: {
        label: "Idiomas",
        items: [
          ["Español", "Nativo"],
          ["Inglés", "Profesional · Cambridge CAE"],
          ["Alemán", "Nivel intermedio"],
        ],
      },
      offline: {
        label: "Fuera de horas",
        text: "Piano y guitarra, cocinar, leer, y viajar siempre que un lanzamiento lo permite.",
      },
    },
    contact: {
      label: "Contacto",
      title: ["Di ", "hola."],
      body: "Sé trabajar por mi cuenta, pero siempre es mejor juntos. LinkedIn es la forma más rápida de dar conmigo.",
      linkedin: "Escríbeme por LinkedIn",
      github: "GitHub",
    },
    footer: {
      privacy: "Sin cookies, sin analítica, sin nada cargado desde otros sitios.",
      built: "Compuesto en Fraunces e IBM Plex Mono. Hecho con Astro en el sur de España.",
    },
  },
};
