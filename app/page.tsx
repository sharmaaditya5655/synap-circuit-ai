import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import USPSection from "../components/USPSection";
import ProblemSection from "../components/ProblemSection";
import SolutionSection from "../components/SolutionSection";
import HowItWorksSection from "../components/HowItWorksSection";
import IntelligenceSection from "../components/IntelligenceSection";
import WorkflowSection from "../components/WorkflowSection";
import UseCasesSection from "../components/UseCasesSection";
import RoadmapSection from "../components/RoadmapSection";
import WaitlistSection from "../components/WaitlistSection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-white">
      <Navbar />
      <Hero />
      <USPSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <IntelligenceSection />
      <WorkflowSection />
      <UseCasesSection />
      <RoadmapSection />
      <WaitlistSection />
      <Footer />
    </main>
  );
}