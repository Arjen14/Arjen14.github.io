import { projects, type Language } from "./projects";

export { projects, type Language };

/**
 * Edita aquí tus enlaces reales de contacto y perfiles.
 * Edit your real contact and profile links here.
 */
export const profile = {
  name: "Jean Delgado",
  brand: "Fluxik Labs",
  email: "jeanmarcosdelgado14@gmail.com",
  phone: "+58 424 549 2578",
  whatsappUrl: "https://wa.me/584245492578",
  githubUrl: "https://github.com/Arjen14",
  // Reemplaza si tu slug de LinkedIn cambia / Replace if your LinkedIn slug changes
  linkedinUrl: "https://www.linkedin.com/in/jean-delgado-dev",
  location: {
    es: "Venezuela · Remoto Global",
    en: "Venezuela · Global Remote",
  },
  role: {
    es: "Full-Stack Developer | Arquitecto SaaS Multi-tenant | Fundador de Fluxik Labs",
    en: "Full-Stack Developer | Multi-tenant SaaS Architect | Founder of Fluxik Labs",
  },
};

export interface PortfolioDictionary {
  nav: {
    projects: string;
    aiWorkflow: string;
    stack: string;
    services: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    panelTitle: string;
    panelItems: { label: string; value: string }[];
    panelFooter: string;
  };
  projectsSection: {
    title: string;
    subtitle: string;
    filters: { id: "all" | "saas" | "ecommerce" | "automation"; label: string }[];
    liveLabel: string;
    codeLabel: string;
    detailsLabel: string;
    closeLabel: string;
    architectureLabel: string;
    highlightsLabel: string;
  };
  aiSection: {
    title: string;
    subtitle: string;
    pillars: {
      id: string;
      title: string;
      description: string;
      tags: string[];
    }[];
    tracksTitle: string;
    tracks: {
      audience: string;
      title: string;
      description: string;
      bullets: string[];
      cta: string;
    }[];
  };
  stackSection: {
    title: string;
    subtitle: string;
    categories: {
      id: string;
      title: string;
      items: string[];
    }[];
  };
  servicesSection: {
    title: string;
    subtitle: string;
    services: {
      id: string;
      title: string;
      description: string;
      deliverables: string[];
    }[];
    backgroundTitle: string;
    backgroundSubtitle: string;
    backgroundItems: {
      period: string;
      title: string;
      org: string;
      summary: string;
    }[];
  };
  contactSection: {
    title: string;
    subtitle: string;
    directTitle: string;
    copyEmail: string;
    copiedEmail: string;
    availabilityNote: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      typeLabel: string;
      types: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      sentTitle: string;
      sentDescription: string;
      openMailClient: string;
      reset: string;
      errors: {
        name: string;
        email: string;
        message: string;
      };
    };
  };
  footer: {
    builtWith: string;
    rights: string;
  };
}

export const portfolioCopy: Record<Language, PortfolioDictionary> = {
  es: {
    nav: {
      projects: "Proyectos",
      aiWorkflow: "IA & Enfoque",
      stack: "Stack",
      services: "Servicios",
      contact: "Contacto",
      cta: "Contactar",
    },
    hero: {
      badge: "Disponible para proyectos remotos",
      headline: "Construyo plataformas SaaS multi-tenant, sistemas ERP/POS e integraciones con IA listas para producción.",
      subheadline:
        "Soy Jean Delgado, Full-Stack Developer y fundador de Fluxik Labs. Combino ingeniería tradicional (FastAPI, React 19, PostgreSQL RLS) con flujos de trabajo potenciados por IA y MCP para entregar software robusto a alta velocidad.",
      primaryCta: "Ver Proyectos",
      secondaryCta: "Contactar",
      panelTitle: "Perfil de Ingeniería · Fluxik Labs",
      panelItems: [
        {
          label: "Especialidad",
          value: "SaaS Multi-tenant · ERP/POS Offline-First · IA Aplicada",
        },
        {
          label: "Stack Principal",
          value: "Next.js 16, React 19, TypeScript, Python (FastAPI), PostgreSQL",
        },
        {
          label: "Flujo con IA",
          value: "Agentes de código, MCP, Gemini / OpenAI API & OCR",
        },
        {
          label: "Sistemas en Vivo",
          value: "Fluxik Dental · Fluxik ERP · Collector's Vault · AutoClick Pro",
        },
      ],
      panelFooter: "Disponible para equipos remotos (Full-Time / Contract) y clientes freelance.",
    },
    projectsSection: {
      title: "Proyectos en Producción",
      subtitle:
        "Productos reales diseñados, desarrollados y desplegados de cero a producción cubriendo frontend, backend asíncrono, IA, automatización e infraestructura.",
      filters: [
        { id: "all", label: "Todos" },
        { id: "saas", label: "SaaS & ERP" },
        { id: "ecommerce", label: "E-Commerce" },
        { id: "automation", label: "IA & Automatización" },
      ],
      liveLabel: "Visitar sitio",
      codeLabel: "GitHub",
      detailsLabel: "Ver arquitectura",
      closeLabel: "Cerrar",
      architectureLabel: "Arquitectura e Infraestructura",
      highlightsLabel: "Capacidades clave implementadas",
    },
    aiSection: {
      title: "La IA como herramienta de ingeniería y producto",
      subtitle:
        "No uso la IA como reemplazo del criterio técnico, sino como multiplicador de productividad para diseñar, construir, probar y automatizar sistemas complejos.",
      pillars: [
        {
          id: "ai-dev",
          title: "Desarrollo Asistido por IA",
          description:
            "Uso agentes de programación, generación de pruebas y revisión automatizada para iterar más rápido manteniendo arquitectura limpia, tipado estricto y control humano total sobre cada commit.",
          tags: ["Code Agents", "Pytest / E2E", "Refactoring", "Code Review"],
        },
        {
          id: "ai-product",
          title: "IA Integrada en Producto",
          description:
            "Implemento asistentes contextuales, escaneo OCR de facturas, redacción clínica SOAP y flujos multi-proveedor (Gemini / OpenAI BYOK) con validación estricta en backend.",
          tags: ["Gemini API", "OpenAI API", "OCR / Pydantic", "BYOK"],
        },
        {
          id: "ai-mcp",
          title: "Model Context Protocol & Automatización",
          description:
            "Conecto modelos de lenguaje con bases de datos, APIs REST, WhatsApp, Telegram y redes sociales mediante MCP, colas Redis/ARQ y webhooks seguros.",
          tags: ["MCP", "WhatsApp / Telegram", "Redis / ARQ", "Selenium"],
        },
      ],
      tracksTitle: "Cómo podemos trabajar juntos",
      tracks: [
        {
          audience: "Para Empresas y Equipos Remotos",
          title: "Incorporación Full-Stack / AI Engineer",
          description:
            "Me integro a equipos de producto remotos aportando experiencia real llevando plataformas SaaS complejas a producción con Python, TypeScript, React y PostgreSQL.",
          bullets: [
            "Autonomía end-to-end: desde diseño UI y APIs asíncronas hasta Docker y CI/CD.",
            "Experiencia en sistemas críticos: multi-tenancy RLS, pagos, facturación y modo offline.",
            "Velocidad de entrega potenciada con herramientas de IA sin sacrificar calidad ni seguridad.",
          ],
          cta: "Conversar sobre una vacante",
        },
        {
          audience: "Para Negocios, Clínicas y Startups",
          title: "Desarrollo Freelance y Soluciones Fluxik Labs",
          description:
            "Construyo tu MVP, plataforma SaaS a medida, ERP/POS o flujo de automatización con IA listo para operar y facturar desde el primer día.",
          bullets: [
            "Sistemas a medida o adaptación de arquitecturas probadas (ERP, CRM clínico, e-commerce).",
            "Automatización de atención por WhatsApp, bots de monitoreo y conexión con bancos/APIs.",
            "Despliegue en tu propia infraestructura (Vercel, Render, Hetzner VPS, Cloudflare).",
          ],
          cta: "Solicitar propuesta comercial",
        },
      ],
    },
    stackSection: {
      title: "Stack Tecnológico",
      subtitle:
        "Herramientas que utilizo diariamente en producción, organizadas por capa de arquitectura.",
      categories: [
        {
          id: "frontend",
          title: "Frontend & PWA",
          items: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "Zustand",
            "TanStack Query",
            "Vite",
            "PWA / IndexedDB",
          ],
        },
        {
          id: "backend",
          title: "Backend & Datos",
          items: [
            "Python",
            "FastAPI (Async)",
            "SQLAlchemy",
            "Alembic",
            "PostgreSQL (RLS)",
            "Supabase",
            "Redis / ARQ",
            "Node.js / Express",
          ],
        },
        {
          id: "ai",
          title: "IA & Automatización",
          items: [
            "Google Gemini API",
            "OpenAI API",
            "Model Context Protocol (MCP)",
            "Bots WhatsApp / Telegram",
            "Chrome Extensions (MV3)",
            "Selenium WebDriver",
            "OCR (winocr / LLM)",
          ],
        },
        {
          id: "infra",
          title: "Infraestructura & DevOps",
          items: [
            "Docker & Compose",
            "Hetzner VPS",
            "Cloudflare (DNS / Tunnel)",
            "Vercel",
            "Render",
            "Despliegues Zero-Downtime",
            "Redes e Infraestructura TI",
          ],
        },
      ],
    },
    servicesSection: {
      title: "Servicios",
      subtitle:
        "Soluciones técnicas orientadas a negocio, escalabilidad y retorno operativo real.",
      services: [
        {
          id: "saas",
          title: "Desarrollo de SaaS Multi-tenant",
          description:
            "Arquitecturas listas para escalar clientes con aislamiento estricto de datos, roles RBAC, planes comerciales y auditoría.",
          deliverables: [
            "PostgreSQL Row-Level Security (RLS)",
            "Autenticación, permisos y facturación",
            "Paneles web rápidos y responsivos",
          ],
        },
        {
          id: "erp-pos",
          title: "Sistemas ERP, POS & E-Commerce",
          description:
            "Software comercial con operación offline-first, control de inventario Kardex, contabilidad, pagos y tiendas web conectadas.",
          deliverables: [
            "PWA offline con sincronización IndexedDB",
            "Integraciones bancarias y fiscales",
            "Catálogo web y checkout en tiempo real",
          ],
        },
        {
          id: "ai-automation",
          title: "Integraciones de IA & Automatización",
          description:
            "Asistentes conectados a tus datos reales, procesamiento automático de documentos y bots para eliminar trabajo manual.",
          deliverables: [
            "Agentes con Gemini / OpenAI y MCP",
            "Bots de WhatsApp y Telegram",
            "Extracción OCR y automatización RPA",
          ],
        },
        {
          id: "cloud-devops",
          title: "Arquitectura Cloud & DevOps",
          description:
            "Diseño de despliegues seguros, optimización de servidores propios o cloud y continuidad operativa sin fricción.",
          deliverables: [
            "Contenerización con Docker en VPS",
            "Cloudflare Tunnel, proxy y caché",
            "Monitoreo, backups y Zero-Downtime",
          ],
        },
      ],
      backgroundTitle: "Formación y Trayectoria",
      backgroundSubtitle:
        "Base técnica sólida desde redes físicas y hardware hasta arquitectura cloud full-stack.",
      backgroundItems: [
        {
          period: "2025 – Actualidad",
          title: "Fundador & Full-Stack SaaS Architect",
          org: "Fluxik Labs (Remoto)",
          summary:
            "Diseño, desarrollo y despliegue en producción de la suite Fluxik Labs (Fluxik Dental, Fluxik ERP), Collector's Vault y AutoClick Pro.",
        },
        {
          period: "5+ años acumulados",
          title: "Infraestructura TI, Redes & Soporte Técnico",
          org: "Consorcio INRIDI (Ecuador) · High Tech Sistems · Hidrolara",
          summary:
            "Administración de redes LAN/Wi-Fi, routers/switches, servidores locales, estaciones de trabajo y continuidad operativa.",
        },
        {
          period: "Formación Académica",
          title: "Técnico Medio en Informática · Ing. Electrónica en Computación",
          org: "Universidad Yacambú (Estudios cursados 2010–2015)",
          summary:
            "Fundamentos de electrónica, arquitectura de computadores, redes y desarrollo de software.",
        },
      ],
    },
    contactSection: {
      title: "Hablemos de tu proyecto o equipo",
      subtitle:
        "Disponible para oportunidades remotas Full-Time / Contract y desarrollo de proyectos freelance a medida.",
      directTitle: "Canales directos",
      copyEmail: "Copiar correo",
      copiedEmail: "Correo copiado",
      availabilityNote: "Respondo normalmente en menos de 24 horas (GMT-4).",
      form: {
        nameLabel: "Nombre",
        namePlaceholder: "Tu nombre o empresa",
        emailLabel: "Correo electrónico",
        emailPlaceholder: "nombre@empresa.com",
        typeLabel: "Tipo de consulta",
        types: [
          { value: "freelance", label: "Proyecto Freelance / SaaS a medida" },
          { value: "remote", label: "Posición Remota / Contract en empresa" },
          { value: "ai", label: "Automatización con IA / MCP" },
        ],
        messageLabel: "Mensaje",
        messagePlaceholder: "Cuéntame brevemente qué necesitas construir o qué rol buscas cubrir...",
        submit: "Preparar mensaje",
        sentTitle: "Mensaje validado y listo para enviar",
        sentDescription:
          "Haz clic abajo para abrir tu cliente de correo con el mensaje prellenado hacia Jean Delgado, o escríbeme directo por WhatsApp.",
        openMailClient: "Enviar por Correo",
        reset: "Editar mensaje",
        errors: {
          name: "Ingresa tu nombre (mínimo 2 caracteres).",
          email: "Ingresa un correo electrónico válido.",
          message: "Cuéntame un poco sobre tu proyecto o vacante (mínimo 10 caracteres).",
        },
      },
    },
    footer: {
      builtWith: "Diseñado y desarrollado por Jean Delgado · Fluxik Labs",
      rights: "Todos los derechos reservados.",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      aiWorkflow: "AI Workflow",
      stack: "Stack",
      services: "Services",
      contact: "Contact",
      cta: "Contact",
    },
    hero: {
      badge: "Available for remote projects",
      headline: "I build multi-tenant SaaS platforms, ERP/POS systems, and production-ready AI automations.",
      subheadline:
        "I'm Jean Delgado, Full-Stack Developer and founder of Fluxik Labs. I pair solid software engineering (FastAPI, React 19, PostgreSQL RLS) with AI-augmented workflows and MCP to ship resilient products fast.",
      primaryCta: "View Projects",
      secondaryCta: "Contact Me",
      panelTitle: "Engineering Profile · Fluxik Labs",
      panelItems: [
        {
          label: "Core Focus",
          value: "Multi-tenant SaaS · Offline-First ERP/POS · Applied AI",
        },
        {
          label: "Primary Stack",
          value: "Next.js 16, React 19, TypeScript, Python (FastAPI), PostgreSQL",
        },
        {
          label: "AI Tooling",
          value: "Coding Agents, MCP, Gemini / OpenAI API & OCR Pipelines",
        },
        {
          label: "Live Systems",
          value: "Fluxik Dental · Fluxik ERP · Collector's Vault · AutoClick Pro",
        },
      ],
      panelFooter: "Open to global remote roles (Full-Time / Contract) and freelance builds.",
    },
    projectsSection: {
      title: "Production Projects",
      subtitle:
        "Real-world products architected, built, and shipped end-to-end across frontend, async backends, AI integrations, automation, and cloud infrastructure.",
      filters: [
        { id: "all", label: "All" },
        { id: "saas", label: "SaaS & ERP" },
        { id: "ecommerce", label: "E-Commerce" },
        { id: "automation", label: "AI & Automation" },
      ],
      liveLabel: "Live Site",
      codeLabel: "GitHub",
      detailsLabel: "Architecture",
      closeLabel: "Close",
      architectureLabel: "Architecture & Infrastructure",
      highlightsLabel: "Key Implemented Capabilities",
    },
    aiSection: {
      title: "AI as an Engineering Multiplier & Product Layer",
      subtitle:
        "I don't use AI to replace engineering judgment—I use it as a force multiplier to design, build, test, and automate complex production systems.",
      pillars: [
        {
          id: "ai-dev",
          title: "AI-Augmented Development",
          description:
            "I leverage coding agents, automated test generation, and structured reviews to move fast while enforcing clean architecture, strict typing, and human-verified commits.",
          tags: ["Code Agents", "Pytest / E2E", "Refactoring", "Code Review"],
        },
        {
          id: "ai-product",
          title: "AI Embedded in Products",
          description:
            "I build contextual assistants, invoice OCR scanners, AI-assisted SOAP clinical notes, and multi-provider LLM pipelines (Gemini / OpenAI BYOK) with strict backend validation.",
          tags: ["Gemini API", "OpenAI API", "OCR / Pydantic", "BYOK"],
        },
        {
          id: "ai-mcp",
          title: "Model Context Protocol & Automation",
          description:
            "I connect LLMs to live databases, REST APIs, WhatsApp, Telegram, and social platforms via MCP, Redis/ARQ queues, and signed webhooks.",
          tags: ["MCP", "WhatsApp / Telegram", "Redis / ARQ", "Selenium"],
        },
      ],
      tracksTitle: "How we can work together",
      tracks: [
        {
          audience: "For Companies & Remote Teams",
          title: "Full-Stack / AI Engineer Role",
          description:
            "I join remote product teams bringing hands-on experience shipping complex multi-tenant SaaS platforms with Python, TypeScript, React, and PostgreSQL.",
          bullets: [
            "End-to-end ownership: from responsive UIs and async APIs to Docker and CI/CD.",
            "Battle-tested on critical flows: PostgreSQL RLS, payments, fiscal billing, and offline PWA.",
            "AI-assisted delivery speed without compromising security, tests, or maintainability.",
          ],
          cta: "Discuss a role",
        },
        {
          audience: "For Businesses & Startups",
          title: "Freelance Builds & Fluxik Labs",
          description:
            "I build your MVP, custom SaaS platform, ERP/POS system, or AI automation pipeline ready to operate and generate revenue from day one.",
          bullets: [
            "Custom builds or tailored adaptations of proven architectures (ERP, clinical CRM, e-commerce).",
            "WhatsApp booking/support bots, live monitoring tools, and banking/API integrations.",
            "Production deployment on your cloud or VPS (Vercel, Render, Hetzner, Cloudflare).",
          ],
          cta: "Request a proposal",
        },
      ],
    },
    stackSection: {
      title: "Tech Stack",
      subtitle:
        "Technologies I ship with in production, grouped by architecture layer.",
      categories: [
        {
          id: "frontend",
          title: "Frontend & PWA",
          items: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "Zustand",
            "TanStack Query",
            "Vite",
            "PWA / IndexedDB",
          ],
        },
        {
          id: "backend",
          title: "Backend & Data",
          items: [
            "Python",
            "FastAPI (Async)",
            "SQLAlchemy",
            "Alembic",
            "PostgreSQL (RLS)",
            "Supabase",
            "Redis / ARQ",
            "Node.js / Express",
          ],
        },
        {
          id: "ai",
          title: "AI & Automation",
          items: [
            "Google Gemini API",
            "OpenAI API",
            "Model Context Protocol (MCP)",
            "WhatsApp / Telegram Bots",
            "Chrome Extensions (MV3)",
            "Selenium WebDriver",
            "OCR (winocr / LLM)",
          ],
        },
        {
          id: "infra",
          title: "Infrastructure & DevOps",
          items: [
            "Docker & Compose",
            "Hetzner VPS",
            "Cloudflare (DNS / Tunnel)",
            "Vercel",
            "Render",
            "Zero-Downtime Deploys",
            "Networking & IT Infra",
          ],
        },
      ],
    },
    servicesSection: {
      title: "Services",
      subtitle:
        "Engineering solutions focused on business outcomes, scalability, and operational reliability.",
      services: [
        {
          id: "saas",
          title: "Custom Multi-tenant SaaS",
          description:
            "Production-grade platforms built to scale customers with strict data isolation, RBAC, plan gating, and audit logs.",
          deliverables: [
            "PostgreSQL Row-Level Security (RLS)",
            "Auth, permissions & subscription tiers",
            "Fast, responsive web workspaces",
          ],
        },
        {
          id: "erp-pos",
          title: "ERP, POS & E-Commerce Systems",
          description:
            "Commercial software with offline-first resilience, Kardex inventory, double-entry accounting, payments, and connected storefronts.",
          deliverables: [
            "Offline PWA with IndexedDB sync",
            "Banking & fiscal integrations",
            "Real-time web catalog & checkout",
          ],
        },
        {
          id: "ai-automation",
          title: "AI Integrations & Automation",
          description:
            "Contextual assistants connected to live data, automated document OCR, and bots that eliminate repetitive manual work.",
          deliverables: [
            "Gemini / OpenAI & MCP agents",
            "WhatsApp & Telegram bots",
            "OCR extraction & RPA workflows",
          ],
        },
        {
          id: "cloud-devops",
          title: "Cloud Architecture & DevOps",
          description:
            "Secure deployments, VPS or cloud optimization, and reliable infrastructure designed for continuous operation.",
          deliverables: [
            "Dockerized VPS stacks",
            "Cloudflare Tunnel, proxy & caching",
            "Health checks, backups & Zero-Downtime",
          ],
        },
      ],
      backgroundTitle: "Education & Background",
      backgroundSubtitle:
        "From physical networking and hardware to full-stack cloud software architecture.",
      backgroundItems: [
        {
          period: "2025 – Present",
          title: "Founder & Full-Stack SaaS Architect",
          org: "Fluxik Labs (Remote)",
          summary:
            "Architected and shipped the Fluxik Labs suite (Fluxik Dental, Fluxik ERP), Collector's Vault, and AutoClick Pro to production.",
        },
        {
          period: "5+ years combined",
          title: "IT Infrastructure, Networking & Support",
          org: "Consorcio INRIDI (Ecuador) · High Tech Sistems · Hidrolara",
          summary:
            "Managed LAN/Wi-Fi networks, routers/switches, local servers, workstations, and operational uptime.",
        },
        {
          period: "Education",
          title: "Associate Degree in IT · Computer & Electronic Engineering",
          org: "Universidad Yacambú (University coursework, 2010–2015)",
          summary:
            "Strong foundation in electronics, computer architecture, networking, and software engineering.",
        },
      ],
    },
    contactSection: {
      title: "Let's talk about your project or team",
      subtitle:
        "Available for global remote roles (Full-Time / Contract) and custom freelance software builds.",
      directTitle: "Direct channels",
      copyEmail: "Copy email",
      copiedEmail: "Email copied",
      availabilityNote: "Typical response time under 24 hours (GMT-4).",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your name or company",
        emailLabel: "Email address",
        emailPlaceholder: "name@company.com",
        typeLabel: "Inquiry type",
        types: [
          { value: "freelance", label: "Freelance Project / Custom SaaS" },
          { value: "remote", label: "Remote Role / Contract Position" },
          { value: "ai", label: "AI Automation / MCP Integration" },
        ],
        messageLabel: "Message",
        messagePlaceholder: "Briefly describe what you need to build or the role you are hiring for...",
        submit: "Prepare message",
        sentTitle: "Message validated and ready to send",
        sentDescription:
          "Click below to open your email client pre-filled to Jean Delgado, or reach out directly via WhatsApp.",
        openMailClient: "Send via Email",
        reset: "Edit message",
        errors: {
          name: "Please enter your name (at least 2 characters).",
          email: "Please enter a valid email address.",
          message: "Please share a brief description (at least 10 characters).",
        },
      },
    },
    footer: {
      builtWith: "Designed & built by Jean Delgado · Fluxik Labs",
      rights: "All rights reserved.",
    },
  },
};
