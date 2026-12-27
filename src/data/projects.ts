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
      es: "Sistema operativo clínico en la nube para odontólogos con interfaz multi-ventana, modo Live con voz e IA, bot de reservas 24/7 y facturación bimoneda.",
      en: "Cloud clinical OS for dental clinics featuring a multi-window desktop UI, AI-powered Live mode, 24/7 booking bot, and dual-currency billing.",
    },
    architectureNote: {
      es: "PostgreSQL multi-tenant con índices compuestos/pg_trgm, Redis/ARQ + WebSockets Pub/Sub, cookies HttpOnly, RBAC en servidor, HSTS/CSP, backups diarios cifrados y despliegue blue/green Zero-Downtime.",
      en: "Multi-tenant PostgreSQL with composite/pg_trgm indexes, Redis/ARQ + Pub/Sub WebSockets, HttpOnly cookies, server-side RBAC, HSTS/CSP, encrypted daily backups, and blue/green zero-downtime deploys.",
    },
    highlights: {
      es: [
        "Interfaz multitarea por ventanas (1x1 a 2x2) con odontograma 3 en 1 (General, Endodoncia, Periodoncia) y modo Live TV con micrófono remoto por QR y zoom de radiografías.",
        "Evoluciones clínicas SOAP, guardrails deterministas de IA y escáner OCR de facturas (Google Gemini / OpenAI).",
        "Bot de reservas 24/7 por WhatsApp, extensión puente Chrome MV3 (smilemanager-wa-extension) y agente fiscal local en Python.",
        "Facturación bimoneda USD/VES (tasa BCV / SENIAT), modo offline-first PWA (IndexedDB) y hardening AppSec con sesiones revocables.",
      ],
      en: [
        "Multi-window desktop workspace (1x1 to 2x2) with a 3-in-1 Odontogram (General, Endodontics, Periodontics) and Live TV mode featuring QR remote mic and X-ray tooth zoom.",
        "AI-assisted SOAP clinical notes, deterministic AI guardrails, and dental invoice OCR scanner (Google Gemini / OpenAI).",
        "24/7 WhatsApp booking bot, Chrome MV3 bridge extension (smilemanager-wa-extension), and local Python fiscal agent.",
        "Dual-currency USD/VES billing (BCV / SENIAT), offline-first PWA (IndexedDB), and AppSec hardening with revocable sessions.",
      ],
    },
    tags: [
      "React 19",
      "FastAPI",
      "PostgreSQL",
      "Redis / ARQ",
      "Gemini / OpenAI",
      "WebSockets",
      "PWA Offline",
    ],
    liveUrl: "https://smile-manager.com",
    repoUrl: "https://github.com/Arjen14/Smilemanager",
    image: "/projects/smile-manager-desktop.png",
    secondaryImage: "/projects/smile-manager-odontogram.webp",
  },
  {
    id: "fluxik",
    category: "saas",
    featured: true,
    title: {
      es: "Fluxik ERP & POS",
      en: "Fluxik ERP & POS",
    },
    subtitle: {
      es: "Suite Fluxik Labs · ERP, POS Offline-First & E-Commerce",
      en: "Fluxik Labs Suite · Offline-First ERP, POS & E-Commerce",
    },
    status: {
      es: "En producción",
      en: "In production",
    },
    description: {
      es: "Sistema operativo comercial multi-tenant que unifica POS PWA offline-first, inventario multialmacén, gastronomía/KDS, contabilidad de partida doble y tienda web.",
      en: "Multi-tenant commercial OS unifying offline-first PWA POS, multi-warehouse inventory, restaurant KDS, double-entry accounting, and web storefront.",
    },
    architectureNote: {
      es: "PostgreSQL FORCE ROW LEVEL SECURITY, colas Redis/ARQ, revocación de sesión por token_version, protección CSRF/CORS/HSTS, rate limiting global y asistente Paolita IA (BYOK) con guardrails.",
      en: "PostgreSQL FORCE ROW LEVEL SECURITY, Redis/ARQ queues, token_version session revocation, CSRF/CORS/HSTS protection, global rate limiting, and Paolita AI assistant (BYOK) with guardrails.",
    },
    highlights: {
      es: [
        "POS PWA offline-first (Service Workers + IndexedDB + bóveda PBKDF2), contabilidad de partida doble y libros fiscales SENIAT.",
        "Integraciones bancarias directas (P2C, C2P, Débito Inmediato, Pinpad, Biopago BDV), KDS gastronómico y manufactura/FEFO.",
        "API pública de E-Commerce con webhooks HMAC-SHA256, imágenes responsivas AVIF/WebP y asistente contextual Paolita IA.",
      ],
      en: [
        "Offline-first PWA POS (Service Workers + IndexedDB + PBKDF2 vault), double-entry accounting, and SENIAT fiscal reporting.",
        "Direct banking APIs (P2C, C2P, Instant Debit, Pinpad, Biopago), restaurant KDS, and FEFO/MRP inventory management.",
        "Public E-Commerce API with HMAC-SHA256 webhooks, responsive AVIF/WebP media, and built-in Paolita AI assistant.",
      ],
    },
    tags: [
      "React 19",
      "TypeScript",
      "FastAPI Async",
      "PostgreSQL RLS",
      "Redis / ARQ",
      "Gemini / OpenAI",
      "Docker",
    ],
    liveUrl: "https://fluxik.vercel.app",
    repoUrl: "https://github.com/Arjen14/fluxik",
    logo: "/projects/fluxik-logo-dark.svg",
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
      es: "Next.js App Router sobre Vercel + Cloudflare, backend FastAPI en Render, Supabase PostgreSQL con índices optimizados, caché de catálogo en Upstash Redis, protección CSRF/magic-bytes y Meta Pixel + CAPI server-side.",
      en: "Next.js App Router on Vercel + Cloudflare, FastAPI backend on Render, Supabase PostgreSQL with tuned indexes, Upstash Redis catalog caching, CSRF/magic-bytes hardening, and Meta Pixel + server-side CAPI.",
    },
    highlights: {
      es: [
        "Módulo de IA con Gemini y guardrails de prompts para asistencia de catálogo, clasificación (incl. Adrenalyn XL) y cotización.",
        "Árbol infinito de subcategorías, rarezas independientes, ofertas acumulables y control de inventario Kardex.",
        "Motor multidivisa (BCV / USDT / tasas custom), imágenes AVIF, cola de tareas asíncronas y tiendas públicas (/shop/[slug]).",
      ],
      en: [
        "Gemini-powered AI module with prompt guardrails for catalog assistance, set classification (incl. Adrenalyn XL), and smart pricing.",
        "Infinite subcategory tree, independent rarity tiers, stackable promotions, and Kardex inventory tracking.",
        "Multi-currency engine (BCV / USDT / custom rates), AVIF media, async task queue, and public storefronts (/shop/[slug]).",
      ],
    },
    tags: [
      "Next.js App Router",
      "TypeScript",
      "FastAPI",
      "Supabase",
      "Upstash Redis",
      "Gemini AI",
      "Meta CAPI",
    ],
    liveUrl: "https://www.tubarajitadetallada.com",
    repoUrl: "https://github.com/Arjen14/collectors-vault",
    image: "/projects/collectors-vault-og.png",
  },
  {
    id: "autoclick-pro",
    category: "automation",
    featured: true,
    title: {
      es: "AutoClick Pro",
      en: "AutoClick Pro",
    },
    subtitle: {
      es: "Automatización Desktop Win32 · Visión/OCR · Servidor MCP",
      en: "Win32 Desktop Automation · Vision/OCR · MCP Server",
    },
    status: {
      es: "v1.0.22 · Activo",
      en: "v1.0.22 · Active",
    },
    description: {
      es: "Suite profesional de automatización para Windows con control de entrada Win32, OCR, visión por computadora, alertas por Telegram, servidor MCP integrado y backend cloud.",
      en: "Professional Windows automation suite featuring Win32 input control, OCR, computer vision, Telegram alerts, a built-in MCP server, and a cloud backend.",
    },
    architectureNote: {
      es: "Cliente Python empaquetado con PyInstaller + Inno Setup (.exe) y actualizador de parches en caliente; backend Dockerizado detrás de Cloudflare Worker proxy; servidor MCP con validación estricta anti path-traversal y suite pytest.",
      en: "Python desktop app packaged with PyInstaller + Inno Setup (.exe) and hot-patch auto-updater; Dockerized backend behind a Cloudflare Worker proxy; MCP server with strict path-traversal guards and pytest suite.",
    },
    highlights: {
      es: [
        "Motor de reglas visuales con captura de pantalla, detección OCR, visión por computadora y macros Win32 de baja latencia.",
        "Servidor MCP integrado para crear, leer y actualizar proyectos de automatización directamente desde agentes de IA.",
        "Sincronización cloud vía Cloudflare Worker proxy, alertas en vivo por Telegram y distribución con parches incrementales.",
      ],
      en: [
        "Visual rules engine combining screen capture, OCR, computer vision, and low-latency Win32 input automation.",
        "Built-in MCP server allowing AI agents to create, read, and update automation projects safely.",
        "Cloud sync behind a Cloudflare Worker proxy, live Telegram alerts, and incremental hot-patch delivery.",
      ],
    },
    tags: [
      "Python",
      "Win32 API",
      "OCR / Vision",
      "MCP Server",
      "Cloudflare Workers",
      "Docker",
      "Pytest",
    ],
    logo: "/projects/autoclick-pro-icon.png",
  },
  {
    id: "automation-suite",
    category: "automation",
    title: {
      es: "Bots, OCR Nativo & Herramientas Open Source",
      en: "Bots, Native OCR & Open Source Tooling",
    },
    subtitle: {
      es: "Monitoreo P2P, Traducción 0-Tokens, Bridges WhatsApp & Lua",
      en: "P2P Monitoring, 0-Token OCR, WhatsApp Bridges & Lua",
    },
    status: {
      es: "Suite activa / Open Source",
      en: "Active suite / Open Source",
    },
    description: {
      es: "Colección de utilidades de monitoreo en tiempo real, traducción desktop ultraligera, puentes de mensajería y scripts de automatización operativa.",
      en: "Collection of real-time monitoring utilities, lightweight desktop translation tools, messaging bridges, and operational automation scripts.",
    },
    architectureNote: {
      es: "Python (winocr, Flask, APScheduler, Selenium), Node.js (Express, whatsapp-web.js), empaquetado de ejecutables .exe y addons en Lua publicados en CurseForge.",
      en: "Python (winocr, Flask, APScheduler, Selenium), Node.js (Express, whatsapp-web.js), standalone .exe packaging, and Lua addons published on CurseForge.",
    },
    highlights: {
      es: [
        "WoW Chat Translator (.exe): overlay transparente con OCR nativo de Windows (winocr) y detección por píxeles (0 tokens por defecto + Gemini Flash opcional).",
        "ArjenP2PBot: bot de Telegram en Python (Flask + APScheduler) para monitoreo en vivo y alertas de tasas Binance P2P.",
        "WhatsApp Native Service & Fiscal Agent: servicio Express + whatsapp-web.js, agente fiscal local en Python y automatizaciones Selenium.",
      ],
      en: [
        "WoW Chat Translator (.exe): transparent desktop overlay using native Windows OCR (winocr) and pixel-change detection (0 tokens default + optional Gemini Flash).",
        "ArjenP2PBot: Python Telegram bot (Flask + APScheduler) for live Binance P2P exchange-rate monitoring and alerts.",
        "WhatsApp Native Service & Fiscal Agent: Express + whatsapp-web.js bridge, local Python fiscal agent, and Selenium automations.",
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
