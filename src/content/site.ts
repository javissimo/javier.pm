// Everything the page says, in both languages. Edit here; the components only lay it out.
// Keep it short: a line should earn its place.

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
  body: string;
  facts: [string, string][];
  link: { label: string; href: string };
  // Alternative text for the screens shown, in the order Showcase.astro places them.
  shots: string[];
}

interface Job {
  years: string;
  company: string;
  place: string;
  role: string;
  text?: string;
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
    items: { station: "spec" | "plan" | "build" | "verify"; title: string; text: string }[];
  };
  experience: { label: string; title: string; jobs: Job[] };
  background: {
    label: string;
    title: string;
    toolbox: { label: string; items: [string, string][] };
    education: { label: string; items: { years: string; title: string; place: string }[] };
    languages: { label: string; items: [string, string][] };
    offline: { label: string; text: string };
  };
  contact: { label: string; title: [string, string]; body: string; linkedin: string; github: string };
}

export const copy: Record<Lang, Copy> = {
  en: {
    meta: {
      title: "Javier Peralta Muñoz — Software engineer, AI agents and architecture",
      description:
        "Software engineer. Scalable .NET, Azure and Angular architectures, and the AI agent factories that build them.",
    },
    nav: { now: "Now", factory: "Factory", experience: "Experience", background: "Background", contact: "Contact" },
    skip: "Skip to content",
    themeToggle: "Switch between light and dark",
    otherLang: { label: "ES", name: "Versión en español", href: "/es/" },
    hero: {
      overline: ["Software engineer", "Agents and architecture"],
      headline: ["Architecture for the ", "agent", " era."],
      lede: "I’m Javier. I design enterprise software in .NET and Angular, and the agent factories that build it.",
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
      caption: "An agent factory, simulated. Add agents and watch where the work piles up.",
    },
    now: {
      label: "Now",
      title: "Two live products.",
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
          body: "A social app for events, plans and communities. Designed and built end to end, on my own.",
          facts: [
            ["Team", "1 person"],
            ["Platforms", "iOS, Android, web portal"],
            ["Launch", "8 countries, 7 languages"],
          ],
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
          body: "Hotel guests pay for the minibar from their phone. From an empty repository to production in about two months.",
          facts: [
            ["Stack", ".NET 11 microservices, Angular"],
            ["Payments", "Stripe"],
            ["IoT", "Zigbee door sensors"],
          ],
          link: { label: "Visit minibar360.com", href: links.minibar360 },
        },
      ],
    },
    factory: {
      label: "Factory",
      title: "An agent factory is mostly architecture.",
      items: [
        { station: "spec", title: "Specs are the interface", text: "Every change starts as a written proposal." },
        { station: "plan", title: "Cost and failure, by design", text: "Which model, what budget, what if it fails." },
        { station: "build", title: "One rulebook, every tool", text: "Claude Code, Copilot, Codex, Cursor, Gemini." },
        { station: "verify", title: "Gates before speed", text: "Tests and a person decide what ships." },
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
        },
        {
          years: "2022 – 2026",
          company: "VavaCars",
          place: "Remote",
          role: "Lead development engineer",
          text: "Nx monorepo, shared component library, hybrid apps, .NET microservices on Kubernetes.",
        },
        {
          years: "2021 – 2022",
          company: "atwork.",
          place: "Madrid, remote",
          role: "Full-stack developer",
          text: ".NET 6 with DDD and CQRS, an Angular design system, CI/CD with Terraform.",
        },
        {
          years: "2021",
          company: "Daimler Group Services Madrid",
          place: "Madrid",
          role: "Senior software engineer",
          text: "Web apps for the eXtollo big data platform, in .NET Core and Vue.",
        },
        {
          years: "2017 – 2021",
          company: "Visma Labs",
          place: "Madrid",
          role: "Software engineer",
          text: "From QA automation to .NET Core microservices and Angular micro-frontends.",
        },
        {
          years: "2016 – 2017",
          company: "EY",
          place: "Madrid",
          role: "Business consultant",
          text: ".NET and SQL Server.",
        },
      ],
    },
    background: {
      label: "Background",
      title: "Tools and training.",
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
          { years: "2019 – 2021", title: "MSc in Artificial Intelligence", place: "UNIR" },
          {
            years: "2010 – 2016",
            title: "Bachelor in Telecommunication Technologies",
            place: "Universidad Carlos III de Madrid · Erasmus+ at KIT, Karlsruhe",
          },
        ],
      },
      languages: {
        label: "Languages",
        items: [
          ["Spanish", "Native"],
          ["English", "Professional"],
          ["German", "Working knowledge"],
        ],
      },
      offline: { label: "Off the clock", text: "Piano, guitar, cooking, travel." },
    },
    contact: {
      label: "Contact",
      title: ["Say ", "hello."],
      body: "LinkedIn is the quickest way to reach me.",
      linkedin: "Message me on LinkedIn",
      github: "GitHub",
    },
  },

  es: {
    meta: {
      title: "Javier Peralta Muñoz — Ingeniero de software, agentes de IA y arquitectura",
      description:
        "Ingeniero de software. Arquitecturas escalables en .NET, Azure y Angular, y las fábricas de agentes de IA que las construyen.",
    },
    nav: { now: "Ahora", factory: "Fábrica", experience: "Experiencia", background: "Formación", contact: "Contacto" },
    skip: "Saltar al contenido",
    themeToggle: "Cambiar entre claro y oscuro",
    otherLang: { label: "EN", name: "English version", href: "/" },
    hero: {
      overline: ["Ingeniero de software", "Agentes y arquitectura"],
      headline: ["Arquitectura para la era de los ", "agentes", "."],
      lede: "Soy Javier. Diseño software empresarial en .NET y Angular, y las fábricas de agentes que lo construyen.",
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
      caption: "Una fábrica de agentes, simulada. Añade agentes y mira dónde se acumula el trabajo.",
    },
    now: {
      label: "Ahora",
      title: "Dos productos en marcha.",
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
          body: "Una app social de eventos, planes y comunidades. Diseñada y construida de punta a punta, por mi cuenta.",
          facts: [
            ["Equipo", "1 persona"],
            ["Plataformas", "iOS, Android, portal web"],
            ["Lanzamiento", "8 países, 7 idiomas"],
          ],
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
          body: "Los huéspedes pagan el minibar desde el móvil. De un repositorio vacío a producción en unos dos meses.",
          facts: [
            ["Stack", "Microservicios en .NET 11, Angular"],
            ["Pagos", "Stripe"],
            ["IoT", "Sensores de puerta Zigbee"],
          ],
          link: { label: "Visitar minibar360.com", href: links.minibar360 },
        },
      ],
    },
    factory: {
      label: "Fábrica",
      title: "Una fábrica de agentes es, sobre todo, arquitectura.",
      items: [
        {
          station: "spec",
          title: "La especificación es la interfaz",
          text: "Cada cambio empieza como una propuesta escrita.",
        },
        { station: "plan", title: "Coste y fallo, por diseño", text: "Qué modelo, qué presupuesto, qué pasa si falla." },
        {
          station: "build",
          title: "Un reglamento, todas las herramientas",
          text: "Claude Code, Copilot, Codex, Cursor, Gemini.",
        },
        {
          station: "verify",
          title: "Controles antes que velocidad",
          text: "Las pruebas y una persona deciden qué se entrega.",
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
        },
        {
          years: "2022 – 2026",
          company: "VavaCars",
          place: "En remoto",
          role: "Lead development engineer",
          text: "Monorepo con Nx, librería de componentes compartida, apps híbridas, microservicios .NET en Kubernetes.",
        },
        {
          years: "2021 – 2022",
          company: "atwork.",
          place: "Madrid, en remoto",
          role: "Desarrollador full stack",
          text: ".NET 6 con DDD y CQRS, un sistema de diseño en Angular, CI/CD con Terraform.",
        },
        {
          years: "2021",
          company: "Daimler Group Services Madrid",
          place: "Madrid",
          role: "Ingeniero de software sénior",
          text: "Apps web para la plataforma de big data eXtollo, en .NET Core y Vue.",
        },
        {
          years: "2017 – 2021",
          company: "Visma Labs",
          place: "Madrid",
          role: "Ingeniero de software",
          text: "De automatizar pruebas a microservicios en .NET Core y micro-frontends en Angular.",
        },
        {
          years: "2016 – 2017",
          company: "EY",
          place: "Madrid",
          role: "Consultor de negocio",
          text: ".NET y SQL Server.",
        },
      ],
    },
    background: {
      label: "Formación",
      title: "Herramientas y formación.",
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
          { years: "2019 – 2021", title: "Máster en Inteligencia Artificial", place: "UNIR" },
          {
            years: "2010 – 2016",
            title: "Grado en Ingeniería en Tecnologías de Telecomunicación",
            place: "Universidad Carlos III de Madrid · Erasmus+ en el KIT, Karlsruhe",
          },
        ],
      },
      languages: {
        label: "Idiomas",
        items: [
          ["Español", "Nativo"],
          ["Inglés", "Profesional"],
          ["Alemán", "Intermedio"],
        ],
      },
      offline: { label: "Fuera de horas", text: "Piano, guitarra, cocina, viajes." },
    },
    contact: {
      label: "Contacto",
      title: ["Di ", "hola."],
      body: "LinkedIn es la forma más rápida de dar conmigo.",
      linkedin: "Escríbeme por LinkedIn",
      github: "GitHub",
    },
  },
};
