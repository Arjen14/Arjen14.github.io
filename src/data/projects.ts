export type Language = "es" | "en";

export type ProjectCategory = "all" | "saas" | "ecommerce" | "automation";

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  featured?: boolean;
  title: LocalizedText;
  subtitle: LocalizedText;
  status: LocalizedText;
  description: LocalizedText;
  architectureNote: LocalizedText;
  highlights: {
    es: string[];
    en: string[];
  };
  tags: string[];
  liveUrl?: string;
  secondaryUrl?: string;
  secondaryLabel?: LocalizedText;
  repoUrl?: string;
  image?: string;
  secondaryImage?: string;
  logo?: string;
  reachLogo?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "smile-manager",
    category: "saas",
    featured: true,
    title: {
      es: "Fluxik Dental (antes SmileManager)",
      en: "Fluxik Dental (formerly SmileManager)",
    },
    subtitle: {
      es: "Suite Fluxik Labs · SaaS Clínico Multi-tenant (16 Módulos)",
      en: "Fluxik Labs Suite · Multi-tenant Clinical SaaS (16 Modules)",
    },
    status: {
      es: "En producción",
      en: "In production",
    },
    description: {
      es: "Plataforma SaaS en la nube de Fluxik Labs para clínicas odontológicas con interfaz tipo escritorio multi-ventana, historia clínica inteligente, bot de reservas 24/7 y facturación bimoneda.",
      en: "Cloud SaaS platform by Fluxik Labs for dental clinics featuring a multi-window desktop UI, smart clinical records, 24/7 booking bot, and dual-currency billing.",
    },
    architectureNote: {
      es: "Aislamiento multi-tenant en PostgreSQL, modo offline resiliente en IndexedDB/PWA, extensión Chrome MV3 para WhatsApp Web y agente fiscal local en Python.",
      en: "Multi-tenant PostgreSQL isolation, resilient offline-first IndexedDB/PWA mode, Chrome MV3 extension for WhatsApp Web, and local Python fiscal agent.",
    },
    highlights: {
      es: [
        "Interfaz multitarea por ventanas (1x1 a 2x2 + barra de tareas) con odontograma 3 en 1 (General, Endodoncia, Periodoncia).",
        "Evoluciones clínicas SOAP y escáner OCR de facturas asistidos por IA (Google Gemini / OpenAI).",
        "Agendamiento 24/7 por WhatsApp, extensión puente Chrome MV3 (smilemanager-wa-extension) y enlace público de citas.",
        "Facturación bimoneda USD/VES con tasa BCV, cumplimiento SENIAT, contabilidad de partida doble y agente fiscal local.",
      ],
      en: [
        "Multi-window desktop workspace (1x1 to 2x2 + taskbar) with a 3-in-1 Odontogram (General, Endodontics, Periodontics).",
        "AI-assisted SOAP clinical notes and dental invoice OCR scanner powered by Google Gemini / OpenAI.",
        "24/7 WhatsApp booking bot, Chrome MV3 bridge extension (smilemanager-wa-extension), and public booking portal.",
        "Dual-currency USD/VES billing with BCV rate sync, SENIAT fiscal compliance, double-entry accounting, and local fiscal agent.",
      ],
    },
    tags: [
      "React 19",
      "Vite",
      "FastAPI",
      "PostgreSQL RLS",
      "Gemini / OpenAI",
      "Chrome MV3",
      "PWA Offline",
    ],
    liveUrl: "https://smile-manager.com",
    repoUrl: "https://github.com/Arjen14/Smilemanager",
    image: "/projects/smile-manager-desktop.png",
    secondaryImage: "/projects/smile-manager-odontogram.png",
  },
  {
    id: "fluxik",
    category: "saas",
    featured: true,
    title: {
      es: "Fluxik & Fluxik Reach",
      en: "Fluxik & Fluxik Reach",
    },
    subtitle: {
      es: "ERP / POS Offline-First + Automatización Social con IA & MCP",
      en: "Offline-First ERP / POS + AI & MCP Social Automation",
    },
    status: {
      es: "Ecosistema en producción",
      en: "Production ecosystem",
    },
    description: {
      es: "Sistema operativo comercial multi-tenant (ERP, POS PWA offline-first, KDS, contabilidad y e-commerce) junto a Fluxik Reach, SaaS de contenido y publicación automatizada con IA y MCP.",
      en: "Multi-tenant commercial OS (ERP, offline-first PWA POS, KDS, accounting & e-commerce) paired with Fluxik Reach, an AI & MCP social automation SaaS.",
    },
    architectureNote: {
      es: "PostgreSQL FORCE ROW LEVEL SECURITY, colas asíncronas Redis/ARQ, webhooks HMAC-SHA256, asistente contextual Paolita IA (BYOK) y despliegue aislado en Hetzner VPS + Cloudflare Tunnel.",
      en: "PostgreSQL FORCE ROW LEVEL SECURITY, Redis/ARQ async queues, HMAC-SHA256 webhooks, Paolita AI contextual assistant (BYOK), and isolated Hetzner VPS + Cloudflare Tunnel deployment.",
    },
    highlights: {
      es: [
        "POS PWA offline-first (Service Workers + IndexedDB + bóveda PBKDF2), contabilidad de partida doble y libros fiscales SENIAT.",
        "Integraciones bancarias directas (P2C, C2P, Débito Inmediato, Pinpad, Biopago BDV), KDS gastronómico y manufactura/FEFO.",
        "API pública de E-Commerce con webhooks HMAC-SHA256 y asistente interno Paolita IA (Gemini / OpenAI BYOK).",
        "Fluxik Reach: automatización integral para Instagram y Facebook usando Gemini API y Model Context Protocol (MCP).",
      ],
      en: [
        "Offline-first PWA POS (Service Workers + IndexedDB + PBKDF2 vault), double-entry accounting, and SENIAT fiscal reporting.",
        "Direct banking APIs (P2C, C2P, Instant Debit, Pinpad, Biopago), restaurant KDS, and FEFO/MRP inventory management.",
        "Public E-Commerce API with HMAC-SHA256 webhooks and built-in Paolita AI assistant (Gemini / OpenAI BYOK).",
        "Fluxik Reach: end-to-end Instagram & Facebook content automation powered by Gemini API and Model Context Protocol (MCP).",
      ],
    },
    tags: [
      "React 19",
      "TypeScript",
      "FastAPI Async",
      "PostgreSQL RLS",
      "Redis / ARQ",
      "MCP",
      "Docker / Hetzner",
    ],
    liveUrl: "https://fluxik.vercel.app",
    secondaryUrl: "https://reach.fluxik.app",
    secondaryLabel: {
      es: "Ver Fluxik Reach",
      en: "View Fluxik Reach",
    },
    repoUrl: "https://github.com/Arjen14/fluxik",
    logo: "/projects/fluxik-logo-dark.svg",
    reachLogo: "/projects/fluxik-reach-logo.jpg",
  },
  {
    id: "collectors-vault",
    category: "ecommerce",
    featured: true,
    title: {
      es: "Collector's Vault / Tu Barajita Detallada",
      en: "Collector's Vault / Tu Barajita Detallada",
    },
    subtitle: {
      es: "E-Commerce & Inventario Especializado para Coleccionables",
      en: "Collectibles E-Commerce & Specialized Inventory Platform",
    },
    status: {
      es: "En producción",
      en: "In production",
    },
    description: {
      es: "Plataforma multiusuario para tiendas de coleccionables, cromos, TCG y figuras seriadas con cotizador inteligente con IA, Kardex y tiendas públicas por usuario.",
      en: "Multi-user platform for collectible shops, trading cards, TCG, and figures featuring AI-assisted pricing, Kardex inventory, and custom public storefronts.",
    },
    architectureNote: {
      es: "Frontend en Next.js App Router sobre Vercel + Cloudflare, backend FastAPI en Render, PostgreSQL en Supabase y caché en Upstash Redis.",
      en: "Next.js App Router frontend on Vercel + Cloudflare, FastAPI backend on Render, Supabase PostgreSQL, and Upstash Redis caching.",
    },
    highlights: {
      es: [
        "Módulo de IA con Gemini para asistencia de catálogo, clasificación y cotización inteligente.",
        "Árbol infinito de subcategorías, rarezas independientes, ofertas acumulables y control de inventario Kardex.",
        "Motor bimonetario y multidivisa con conversión automática BCV, USDT y tasas personalizadas.",
        "Tiendas públicas por vendedor (/shop/[slug]) y endpoint de monitoreo /api/health.",
      ],
      en: [
        "Gemini-powered AI module for catalog assistance, classification, and smart pricing.",
        "Infinite subcategory tree, independent rarity tiers, stackable promotions, and Kardex inventory tracking.",
        "Multi-currency engine with automatic BCV, USDT, and custom exchange-rate conversion.",
        "Public seller storefronts (/shop/[slug]) and automated /api/health monitoring.",
      ],
    },
    tags: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Supabase",
      "Upstash Redis",
      "Gemini AI",
    ],
    liveUrl: "https://www.tubarajitadetallada.com",
    repoUrl: "https://github.com/Arjen14/collectors-vault",
    image: "/projects/collectors-vault-og.png",
  },
  {
    id: "automation-suite",
    category: "automation",
    title: {
      es: "Automatización, Bots & Herramientas Desktop",
      en: "Automation, Bots & Desktop Tooling",
    },
    subtitle: {
      es: "OCR Nativo, Monitoreo P2P, Bridges WhatsApp & Addons",
      en: "Native OCR, P2P Monitoring, WhatsApp Bridges & Addons",
    },
    status: {
      es: "Suite activa / Open Source",
      en: "Active suite / Open Source",
    },
    description: {
      es: "Conjunto de herramientas de automatización operativa, monitoreo financiero en tiempo real, servicios de mensajería y utilidades desktop de bajo consumo.",
      en: "Suite of operational automation tools, real-time financial monitoring, messaging services, and lightweight desktop utilities.",
    },
    architectureNote: {
      es: "Python (winocr, Flask, APScheduler, Selenium), Node.js (Express, whatsapp-web.js), empaquetado de ejecutables .exe y addons en Lua.",
      en: "Python (winocr, Flask, APScheduler, Selenium), Node.js (Express, whatsapp-web.js), standalone .exe packaging, and Lua addons.",
    },
    highlights: {
      es: [
        "WoW Chat Translator (.exe): overlay transparente con OCR nativo de Windows (winocr) y detección por píxeles con 0 tokens por defecto + Gemini Flash opcional.",
        "ArjenP2PBot: bot de Telegram en Python (Flask + APScheduler) para monitoreo en vivo y alertas de tasas Binance P2P.",
        "WhatsApp Native Service & Fiscal Agent: servicio Express + whatsapp-web.js y agente local en Python para impresión/timbrado fiscal.",
        "Scripts de automatización RPA con Selenium WebDriver y desarrollo de addons en Lua publicados en CurseForge.",
      ],
      en: [
        "WoW Chat Translator (.exe): transparent desktop overlay using native Windows OCR (winocr) and pixel-change detection (0 tokens default + optional Gemini Flash).",
        "ArjenP2PBot: Python Telegram bot (Flask + APScheduler) for live Binance P2P exchange-rate monitoring and alerts.",
        "WhatsApp Native Service & Fiscal Agent: Express + whatsapp-web.js bridge and local Python desktop agent for fiscal printing.",
        "Selenium WebDriver RPA scripts and Lua addons published on CurseForge.",
      ],
    },
    tags: [
      "Python",
      "winocr",
      "Flask",
      "Node.js",
      "whatsapp-web.js",
      "Selenium",
      "Lua",
    ],
    repoUrl: "https://github.com/Arjen14",
  },
];
