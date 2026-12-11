// Everything the page says, in both languages. Edit here; the components only lay it out.

export type Lang = "en" | "es";

export const links = {
  linkedin: "https://www.linkedin.com/in/javierpm",
  github: "https://github.com/javissimo",
  inklan: "https://inklan.com",
};

// The hero figure: 16 symbols of a 16-QAM constellation, four per quadrant.
// Row order is top to bottom (Q = +3, +1, -1, -3); column order is left to right (I = -3, -1, +1, +3).
export const constellation = [
  ["TypeScript", "Angular", "C#", ".NET"],
  ["Capacitor", "Tailwind", "PostgreSQL", "RabbitMQ"],
  ["DDD", "CQRS", "Kubernetes", "Terraform"],
  ["Testing", "Scrum", "Azure", "CI/CD"],
];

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
  nav: { now: string; experience: string; approach: string; background: string; contact: string };
  skip: string;
  themeToggle: string;
  otherLang: { label: string; name: string; href: string };
  hero: {
    overline: string[];
    // The headline is split so the middle word can be set in italic.
    headline: [string, string, string];
    lede: string[];
    ctaWork: string;
    ctaContact: string;
  };
  figure: {
    quadrants: { tl: string; tr: string; bl: string; br: string };
    listLabel: string;
    snr: string;
    errors: string;
    caption: string;
  };
  now: {
    label: string;
    kicker: string;
    title: [string, string];
    body: string[];
    facts: [string, string][];
    hood: { label: string; text: string };
    link: string;
  };
  experience: { label: string; title: string; jobs: Job[] };
  approach: { label: string; title: string; items: { title: string; text: string }[] };
  background: {
    label: string;
    title: string;
    education: { label: string; items: { years: string; title: string; place: string; note?: string }[] };
    languages: { label: string; items: [string, string][] };
    offline: { label: string; text: string };
  };
  contact: { label: string; title: [string, string]; body: string; linkedin: string; github: string };
  footer: { gray: string; privacy: string; built: string };
}

export const copy: Record<Lang, Copy> = {
  en: {
    meta: {
      title: "Javier Peralta Muñoz — Software engineer",
      description:
        "Software engineer in southern Spain. Ten years building cloud software with teams; now designing, building and running inklan on my own.",
    },
    nav: { now: "Now", experience: "Experience", approach: "Approach", background: "Background", contact: "Contact" },
    skip: "Skip to content",
    themeToggle: "Switch between light and dark",
    otherLang: { label: "ES", name: "Versión en español", href: "/es/" },
    hero: {
      overline: ["Software engineer", "Southern Spain", "Remote"],
      headline: ["Pulling ", "signal", " out of noise."],
      lede: [
        "I’m Javier. I trained as a telecommunication engineer, spent a decade building cloud software with teams in Madrid, and now design, build and run inklan on my own.",
        "The job was the same every time: find the part that matters, and make it hold.",
      ],
      ctaWork: "What I’m building",
      ctaContact: "Get in touch",
    },
    figure: {
      quadrants: { tl: "Frontend", tr: "Backend", bl: "Practice", br: "Platform" },
      listLabel: "What I work with",
      snr: "SNR",
      errors: "Symbol errors",
      caption:
        "What I work with, plotted as a 16-QAM constellation: the modulation I implemented on an FPGA for my thesis. Each cloud is one symbol, received through noise. Raise the SNR and they resolve.",
    },
    now: {
      label: "Now",
      kicker: "Founder and only engineer",
      title: ["inklan", "Less scrolling. More going out."],
      body: [
        "inklan shows you what’s on near you, who is going, and gives you a chat to make the plan happen. It is for people who want a wider circle, and for the venues, clubs and associations that bring them together.",
        "I am the whole team: the idea, the design, the iOS and Android apps, the portal for organizations, the servers and the support inbox.",
      ],
      facts: [
        ["Team", "1 person"],
        ["Products", "iOS app, Android app, web portal"],
        ["Launch", "8 countries, 7 languages"],
        ["Funding", "Self-funded, 0 investors"],
        ["Privacy", "Encrypted chats, no ads, no trackers"],
        ["Open data", "100+ public event calendars in one place"],
      ],
      hood: {
        label: "Under the hood",
        text: ".NET microservices on Kubernetes, PostgreSQL and RabbitMQ behind them, Angular and Capacitor in front, Terraform and GitOps underneath. Hosted in Europe.",
      },
      link: "Visit inklan.com",
    },
    experience: {
      label: "Experience",
      title: "Ten years of other people’s production systems.",
      jobs: [
        {
          years: "2021 –",
          company: "atwork",
          place: "Madrid · remote",
          role: "Full-stack engineer",
          text: "Built a multitenant product across every layer: a .NET backend following DDD and CQRS, an Angular frontend with NgRx and our own component library, and infrastructure as code deployed through Azure pipelines.",
          stack: [".NET", "Angular", "NgRx", "Cypress", "Azure", "Terraform"],
        },
        {
          years: "2021",
          company: "Daimler Group Services Madrid",
          place: "Madrid",
          role: "Senior software engineer",
          text: "Owned the architecture and development of a web application inside eXtollo, Daimler’s big data platform.",
          stack: ["C#", ".NET Core", "Vue.js", "SQL", "SAFe"],
        },
        {
          years: "2017 – 2021",
          company: "Visma Labs",
          place: "Madrid",
          role: "Software engineer and Scrum Master",
          text: "Joined as a QA engineer automating tests for HR software, moved into development, and ended up running the team’s Scrum as well as writing its code.",
          stack: ["C#", ".NET Core", "Angular", "Selenium", "SpecFlow", "Azure DevOps"],
        },
        {
          years: "2016 – 2017",
          company: "EY",
          place: "Madrid",
          role: "Technology consultant",
          text: "First job out of university: enterprise software on the Microsoft stack.",
          stack: ["C#", ".NET", "SQL Server"],
        },
        {
          years: "2014 – 2015",
          company: "Karlsruhe Institute of Technology",
          place: "Karlsruhe, Germany",
          role: "Research software support",
          text: "Supported in-house simulation codes at the Institute for Neutron Physics and Reactor Technology while writing my thesis.",
          stack: ["C++", "Fortran", "CMake"],
        },
      ],
    },
    approach: {
      label: "Approach",
      title: "How I like to work.",
      items: [
        {
          title: "Common-sense architecture",
          text: "Design for the load and the team you actually have, and leave it easy to change when either grows.",
        },
        {
          title: "Automate the toil",
          text: "Pipelines, tests and infrastructure as code. People should spend their time on the decisions a machine can’t make.",
        },
        {
          title: "End to end",
          text: "I would rather understand the whole path, from a tap on a phone to a row in a database, than own a single layer of it.",
        },
        {
          title: "Better together",
          text: "Seniority shows in how much the people around you grow. I look for teams that don’t compete with themselves.",
        },
      ],
    },
    background: {
      label: "Background",
      title: "Where it comes from.",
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
            title: "BSc in Telecommunication Engineering",
            place: "Universidad Carlos III de Madrid · bilingual degree, English and Spanish",
            note: "Erasmus year at the Karlsruhe Institute of Technology. Thesis: Efficient Implementation of a 16-QAM Transceiver System in a FPGA Platform.",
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
      body: "LinkedIn is the quickest way to reach me. The code I can show lives on GitHub.",
      linkedin: "Message me on LinkedIn",
      github: "GitHub",
    },
    footer: {
      gray: "Sections are numbered in Gray code, like the symbols above: each differs from the last by one bit.",
      privacy: "No cookies, no analytics, nothing loaded from anyone else.",
      built: "Set in Fraunces and IBM Plex Mono. Built with Astro in southern Spain.",
    },
  },

  es: {
    meta: {
      title: "Javier Peralta Muñoz — Ingeniero de software",
      description:
        "Ingeniero de software en el sur de España. Diez años construyendo software en la nube en equipo; ahora diseño, desarrollo y opero inklan por mi cuenta.",
    },
    nav: { now: "Ahora", experience: "Experiencia", approach: "Enfoque", background: "Formación", contact: "Contacto" },
    skip: "Saltar al contenido",
    themeToggle: "Cambiar entre claro y oscuro",
    otherLang: { label: "EN", name: "English version", href: "/" },
    hero: {
      overline: ["Ingeniero de software", "Sur de España", "En remoto"],
      headline: ["Sacar la ", "señal", " del ruido."],
      lede: [
        "Soy Javier. Me formé como ingeniero de telecomunicación, pasé una década construyendo software en la nube con equipos en Madrid, y ahora diseño, desarrollo y opero inklan por mi cuenta.",
        "El trabajo ha sido siempre el mismo: encontrar lo que importa y hacer que aguante.",
      ],
      ctaWork: "En qué estoy trabajando",
      ctaContact: "Escríbeme",
    },
    figure: {
      quadrants: { tl: "Frontend", tr: "Backend", bl: "Práctica", br: "Plataforma" },
      listLabel: "Con qué trabajo",
      snr: "SNR",
      errors: "Errores de símbolo",
      caption:
        "Con qué trabajo, dibujado como una constelación 16-QAM: la modulación que implementé en una FPGA en mi proyecto de fin de carrera. Cada nube es un símbolo recibido con ruido. Sube la SNR y se definen.",
    },
    now: {
      label: "Ahora",
      kicker: "Fundador y único ingeniero",
      title: ["inklan", "Menos pantalla. Más calle."],
      body: [
        "inklan te enseña qué hay cerca de ti, quién va, y te da un chat para que el plan salga. Es para quien quiere ampliar su círculo, y para las salas, clubes y asociaciones que juntan a la gente.",
        "El equipo soy yo: la idea, el diseño, las apps de iOS y Android, el portal para organizaciones, los servidores y el buzón de soporte.",
      ],
      facts: [
        ["Equipo", "1 persona"],
        ["Productos", "App de iOS, app de Android, portal web"],
        ["Lanzamiento", "8 países, 7 idiomas"],
        ["Financiación", "Propia, 0 inversores"],
        ["Privacidad", "Chats cifrados, sin anuncios, sin rastreadores"],
        ["Datos abiertos", "Más de 100 agendas públicas en un solo sitio"],
      ],
      hood: {
        label: "Por dentro",
        text: "Microservicios en .NET sobre Kubernetes, con PostgreSQL y RabbitMQ detrás, Angular y Capacitor delante, y Terraform y GitOps por debajo. Alojado en Europa.",
      },
      link: "Visitar inklan.com",
    },
    experience: {
      label: "Experiencia",
      title: "Diez años con sistemas de otros en producción.",
      jobs: [
        {
          years: "2021 –",
          company: "atwork",
          place: "Madrid · en remoto",
          role: "Ingeniero full stack",
          text: "Desarrollé un producto multitenant en todas sus capas: un backend en .NET con DDD y CQRS, un frontend en Angular con NgRx y nuestra propia librería de componentes, e infraestructura como código desplegada con pipelines de Azure.",
          stack: [".NET", "Angular", "NgRx", "Cypress", "Azure", "Terraform"],
        },
        {
          years: "2021",
          company: "Daimler Group Services Madrid",
          place: "Madrid",
          role: "Ingeniero de software sénior",
          text: "Responsable de la arquitectura y el desarrollo de una aplicación web dentro de eXtollo, la plataforma de big data de Daimler.",
          stack: ["C#", ".NET Core", "Vue.js", "SQL", "SAFe"],
        },
        {
          years: "2017 – 2021",
          company: "Visma Labs",
          place: "Madrid",
          role: "Ingeniero de software y Scrum Master",
          text: "Entré como ingeniero de QA automatizando pruebas de software de recursos humanos, pasé a desarrollo y acabé llevando el Scrum del equipo además de escribir su código.",
          stack: ["C#", ".NET Core", "Angular", "Selenium", "SpecFlow", "Azure DevOps"],
        },
        {
          years: "2016 – 2017",
          company: "EY",
          place: "Madrid",
          role: "Consultor tecnológico",
          text: "Mi primer trabajo al salir de la universidad: software empresarial sobre tecnología Microsoft.",
          stack: ["C#", ".NET", "SQL Server"],
        },
        {
          years: "2014 – 2015",
          company: "Karlsruhe Institute of Technology",
          place: "Karlsruhe, Alemania",
          role: "Soporte de software de investigación",
          text: "Di soporte a los códigos de simulación del Instituto de Física de Neutrones y Tecnología de Reactores mientras escribía mi proyecto de fin de carrera.",
          stack: ["C++", "Fortran", "CMake"],
        },
      ],
    },
    approach: {
      label: "Enfoque",
      title: "Cómo me gusta trabajar.",
      items: [
        {
          title: "Arquitectura con sentido común",
          text: "Diseñar para la carga y el equipo que hay de verdad, y dejarlo fácil de cambiar cuando crezcan.",
        },
        {
          title: "Automatizar lo repetitivo",
          text: "Pipelines, pruebas e infraestructura como código. Las personas, a las decisiones que una máquina no puede tomar.",
        },
        {
          title: "De punta a punta",
          text: "Prefiero entender el camino completo, desde un toque en el móvil hasta una fila en la base de datos, que ser dueño de una sola capa.",
        },
        {
          title: "Mejor juntos",
          text: "La experiencia se nota en cuánto crece la gente que tienes alrededor. Busco equipos que no compiten consigo mismos.",
        },
      ],
    },
    background: {
      label: "Formación",
      title: "De dónde viene todo.",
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
            title: "Grado en Ingeniería de Telecomunicación",
            place: "Universidad Carlos III de Madrid · grado bilingüe, inglés y español",
            note: "Año de Erasmus en el Karlsruhe Institute of Technology. Proyecto: Efficient Implementation of a 16-QAM Transceiver System in a FPGA Platform.",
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
      body: "LinkedIn es la forma más rápida de dar conmigo. El código que puedo enseñar está en GitHub.",
      linkedin: "Escríbeme por LinkedIn",
      github: "GitHub",
    },
    footer: {
      gray: "Las secciones van numeradas en código Gray, como los símbolos de arriba: cada una difiere de la anterior en un solo bit.",
      privacy: "Sin cookies, sin analítica, sin nada cargado desde otros sitios.",
      built: "Compuesto en Fraunces e IBM Plex Mono. Hecho con Astro en el sur de España.",
    },
  },
};
