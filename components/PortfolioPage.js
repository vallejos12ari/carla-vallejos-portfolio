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
import { translations } from "@/data/translations";

export default function PortfolioPage({ locale }) {
  const content = translations[locale] ?? translations.es;

  return (
    <>
      <Header locale={locale} content={content} />
      <main>
        <section id="inicio" className="hero-shell relative isolate flex flex-col justify-center" aria-label={content.navigation.home}>
          <HeroSection content={content.hero} />
        </section>
        <div className="page-container portfolio-sections">
          <AboutSection content={content.about} />
          <TechnologiesSection content={content.technologies} />
          <ProjectsSection content={content.projects} />
          <ExperienceSection content={content.experience} />
          <EducationSection content={content.education} />
          <ContactSection content={content.contact} />
          <ResumeSection content={content.resume} />
        </div>
      </main>
      <Footer content={content.footer} />
    </>
  );
}
