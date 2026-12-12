// Everything the page says, in both languages. Edit here; the components only lay it out.
// Keep it short: a line should earn its place.

export type Lang = "en" | "es";

// Prefixes a path of this site with the base it is served under ("/" on javier.pm).
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;

export const links = {
  linkedin: "https://www.linkedin.com/in/javierpm",
  inklan: "https://inklan.com",
  minibar360: "https://minibar360.com",
  // The event the contact section books: a 30-minute call.
  call: "https://cal.com/javier-peralta/30min",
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
  // The same thing in the third person, for llms.txt and structured data.
  summary: string;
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
  // The description is a third-person sentence: it is what search and answer engines quote.
  meta: { title: string; description: string };
  // A slightly longer third-person paragraph, for llms.txt and structured data. Not shown on the page.
  about: string;
  // The freelance availability in the third person, for the same two places.
  freelance: string;
  nav: { now: string; experience: string; background: string; contact: string };
  skip: string;
  themeToggle: string;
  otherLang: { label: string; name: string; href: string };
  hero: {
    overline: string[];
    // Stated as a fact, once: it links to the contact section.
    status: string;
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
  experience: { label: string; title: string; jobs: Job[] };
  background: {
    label: string;
    title: string;
    toolbox: { label: string; items: [string, string][] };
    education: { label: string; items: { years: string; title: string; place: string }[] };
    languages: { label: string; items: [string, string][] };
    offline: { label: string; text: string };
  };
  contact: {
    label: string;
    title: [string, string];
    body: string;
    // Opens the booking page in a pop-up on this page.
    call: string;
    linkedin: string;
    // The address differs by language: hello@ and hola@ both reach the same inbox.
    email: string;
    portrait: string;
  };
}

export const copy: Record<Lang, Copy> = {
  en: {
    meta: {
      title: "Javier Peralta Muñoz — Software engineer, AI agents and architecture",
      description:
        "Javier Peralta Muñoz is a software engineer. He designs the architecture of software systems and the AI agents that implement them. Founder of inklan; available for freelance projects.",
    },
    about:
      "Javier Peralta Muñoz is a software engineer with more than ten years of experience in software architecture. He now sets up agent factories, where AI agents write the code from a written spec and automated tests and a person review it before it reaches production. He is the founder of inklan and the lead software engineer of Minibar360.",
    freelance:
      "He takes on freelance projects where the architecture or the AI agents are the hard part. Project enquiries: hello@javier.pm, or book a call at https://cal.com/javier-peralta/30min.",
    nav: { now: "Now", experience: "Experience", background: "Background", contact: "Contact" },
    skip: "Skip to content",
    themeToggle: "Switch between light and dark",
    otherLang: { label: "ES", name: "ES: versión en español", href: "/es/" },
    hero: {
      overline: ["Software engineer", "Agents and architecture"],
      status: "Taking on freelance projects",
      headline: ["I build software with AI ", "agents", "."],
      lede: "Hi! I’m Javier. I’ve spent more than ten years in software; I love thinking about the architecture of systems and designing the agents that implement them.",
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
      caption: "A simulated agent factory. Add agents and watch where the work piles up.",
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
          body: "A social app for events, plans and communities. A personal project, from concept to launch.",
          summary: "A social app for events, plans and communities, designed and built by Javier on his own.",
          facts: [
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
          body: "Hotel guests pay for the minibar from their phone. It went live about two months after the first commit.",
          summary:
            "A platform where hotel guests pay for the minibar from their phone. It went live about two months after the first commit.",
          facts: [
            ["Stack", ".NET 11 microservices, Angular"],
            ["Payments", "Stripe"],
            ["IoT", "Zigbee door sensors"],
          ],
          link: { label: "Visit minibar360.com", href: links.minibar360 },
        },
      ],
    },
    experience: {
      label: "Experience",
      title: "More than ten years building software.",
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
      title: "What I use and where I studied.",
      toolbox: {
        label: "Toolbox",
        items: [
          ["Agents", "Claude, Pi, MCP, OpenSpec"],
          ["Backend", ".NET, SQL, RabbitMQ"],
          ["Frontend", "TypeScript, Angular, Nx, Capacitor"],
          ["Platform", "Azure, Scaleway, Kubernetes, Terraform, GitOps, Argo CD"],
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
          ["Portuguese", "Intermediate"],
        ],
      },
      offline: { label: "Off the clock", text: "Yoga, guitar, cooking, travel." },
    },
    contact: {
      label: "Contact",
      title: ["Say ", "hello."],
      body: "If you want to build something whose code is the last thing you worry about — because it just works, scales and is secure — you can count on me.",
      call: "Book a call",
      linkedin: "LinkedIn",
      email: "hello@javier.pm",
      portrait: "Javier smiling on a mountain trail, giving a thumbs-up",
    },
  },

  es: {
    meta: {
      title: "Javier Peralta Muñoz — Ingeniero de software, agentes de IA y arquitectura",
      description:
        "Javier Peralta Muñoz es ingeniero de software. Diseña la arquitectura de sistemas de software y los agentes de IA que los implementan. Fundador de inklan; disponible para proyectos freelance.",
    },
    about:
      "Javier Peralta Muñoz es ingeniero de software, con más de diez años de experiencia en arquitectura de software. Ahora monta fábricas de agentes, en las que los agentes de IA escriben el código a partir de una especificación y las pruebas automáticas y una persona lo revisan antes de que llegue a producción. Es el fundador de inklan y lead software engineer de Minibar360.",
    freelance:
      "Está disponible para proyectos freelance en los que lo complicado sea la arquitectura o los agentes de IA. Contacto: hola@javier.pm, o reserva una llamada en https://cal.com/javier-peralta/30min.",
    nav: { now: "Ahora", experience: "Experiencia", background: "Formación", contact: "Contacto" },
    skip: "Saltar al contenido",
    themeToggle: "Cambiar entre claro y oscuro",
    otherLang: { label: "EN", name: "EN: English version", href: "/" },
    hero: {
      overline: ["Ingeniero de software", "Agentes y arquitectura"],
      status: "Disponible para proyectos freelance",
      headline: ["Construyo software con ", "agentes", " de IA."],
      lede: "¡Hola! Soy Javier. Llevo más de diez años en el mundo del software; me encanta pensar en la arquitectura de los sistemas y diseñar los agentes que los implementan.",
      ctaWork: "En qué estoy trabajando",
      ctaContact: "¿Hablamos?",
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
      reworked: "Devuelto",
      waiting: "Esperando revisión",
      caption: "Simulación de una fábrica de agentes. Añade agentes y mira dónde se acumula el trabajo.",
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
          body: "Una app social de eventos, planes y comunidades. Proyecto personal desde su concepción hasta el lanzamiento.",
          summary: "Una app social de eventos, planes y comunidades, diseñada y programada por Javier en solitario.",
          facts: [
            ["Plataformas", "iOS, Android, portal web"],
            ["Lanzamiento", "8 países, 7 idiomas"],
          ],
          link: { label: "Visitar inklan.com", href: links.inklan },
        },
        {
          id: "minibar360",
          name: "Minibar360",
          kicker: "Lead software engineer",
          since: "2026 –",
          eyebrow: "Externalización integral del minibar",
          tagline: ["Externalización integral", "del minibar para hoteles."],
          shots: [
            "Consola de recepción de Minibar360: las habitaciones con cargos de minibar pendientes de cobro",
            "App de instalación de Minibar360: los sensores de puerta de cada habitación, por planta",
          ],
          body: "Los huéspedes pagan el minibar desde el móvil. Lo pusimos en producción en unos dos meses, empezando de cero.",
          summary:
            "Una plataforma con la que los huéspedes de un hotel pagan el minibar desde el móvil. Se puso en producción en unos dos meses, empezando de cero.",
          facts: [
            ["Stack", "Microservicios en .NET 11, Angular"],
            ["Pagos", "Stripe"],
            ["IoT", "Sensores de puerta Zigbee"],
          ],
          link: { label: "Visitar minibar360.com", href: links.minibar360 },
        },
      ],
    },
    experience: {
      label: "Experiencia",
      title: "Más de diez años desarrollando software.",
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
      title: "Con qué trabajo y dónde estudié.",
      toolbox: {
        label: "Herramientas",
        items: [
          ["Agentes", "Claude, Pi, MCP, OpenSpec"],
          ["Backend", ".NET, SQL, RabbitMQ"],
          ["Frontend", "TypeScript, Angular, Nx, Capacitor"],
          ["Plataforma", "Azure, Scaleway, Kubernetes, Terraform, GitOps, Argo CD"],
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
          ["Portugués", "Intermedio"],
        ],
      },
      offline: { label: "En mi tiempo libre", text: "Yoga, guitarra, cocina, viajes." },
    },
    contact: {
      label: "Contacto",
      title: ["", "¿Hablamos?"],
      body: "Si quieres crear algo cuyo código sea lo que menos te preocupe —porque simplemente funciona, es escalable y seguro—, cuenta conmigo.",
      call: "Reservar una llamada",
      linkedin: "LinkedIn",
      email: "hola@javier.pm",
      portrait: "Javier sonriendo en un sendero de montaña, con el pulgar hacia arriba",
    },
  },
};
