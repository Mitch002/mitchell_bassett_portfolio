import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExpertisePillars from "@/components/ExpertisePillars";
import ProjectsSection from "@/components/ProjectsSection";
import ExperiencePreview from "@/components/ExperiencePreview";
import SelectedWork from "@/components/SelectedWork";
import HowIThink from "@/components/HowIThink";
import StackGrid from "@/components/StackGrid";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <ExpertisePillars />
        <ProjectsSection />
        <SelectedWork />
        <ExperiencePreview />
        <HowIThink />
        <StackGrid />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
