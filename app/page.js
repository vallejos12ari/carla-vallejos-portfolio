import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ResumeSection from "@/components/sections/ResumeSection";
import TechnologiesSection from "@/components/sections/TechnologiesSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="inicio" className="page-container flex min-h-screen flex-col justify-center py-28" aria-label="Inicio">
          <HeroSection />
        </section>
        <div className="page-container">
          <AboutSection />
          <TechnologiesSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
          <ResumeSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
