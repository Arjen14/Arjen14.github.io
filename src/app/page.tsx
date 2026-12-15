"use client";

import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AiWorkflowSection } from "@/components/AiWorkflowSection";
import { StackSection } from "@/components/StackSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Hero />
            <ProjectsSection />
            <AiWorkflowSection />
            <StackSection />
            <ServicesSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
