import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ExperienceTree from "./components/ExperienceTree";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import SideBackgroundAnimation from "./components/SideBackgroundAnimation";
import FloatingAIAssistant from "./components/FloatingAIAssistant";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#1C1917] selection:bg-amber-200 selection:text-stone-900 overflow-x-clip">
      {/* Background Side Animation (left and right gutters with scroll reactivity) */}
      <SideBackgroundAnimation />

      {/* Floating AI Robot Assistant (bottom-right) */}
      <FloatingAIAssistant />

      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <ExperienceTree />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
