import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Jean Delgado | Full-Stack Developer & Arquitecto SaaS Multi-tenant · Fluxik Labs",
  description:
    "Portafolio profesional de Jean Delgado, fundador de Fluxik Labs. Desarrollo de plataformas SaaS multi-tenant, sistemas ERP/POS offline-first, automatizaciones con IA (Gemini, OpenAI, MCP) y arquitecturas cloud listas para producción.",
  keywords: [
    "Jean Delgado",
    "Fluxik Labs",
    "Full-Stack Developer",
    "SaaS Multi-tenant",
    "Next.js",
    "React 19",
    "Python",
    "FastAPI",
    "PostgreSQL RLS",
    "AI Automation",
    "MCP",
    "SmileManager",
    "Fluxik",
    "Collector's Vault",
  ],
  authors: [{ name: "Jean Delgado", url: "https://github.com/Arjen14" }],
  openGraph: {
    title: "Jean Delgado · Full-Stack Developer & SaaS Architect (Fluxik Labs)",
    description:
      "Plataformas SaaS multi-tenant, sistemas ERP/POS offline-first, integraciones de IA (Gemini/OpenAI/MCP) y despliegues cloud en producción.",
    type: "website",
    locale: "es_VE",
    alternateLocale: ["en_US"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`dark ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[var(--accent-muted)] selection:text-[var(--accent-hover)]">
        {children}
      </body>
    </html>
  );
}
