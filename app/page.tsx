import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import TrustSection from "./components/TrustSection";
import ProblemSection from "./components/ProblemSection";
import WorkflowSection from "./components/WorkflowSection";
import UseCasesSection from "./components/UseCasesSection";
import FeatureModules from "./components/FeatureModules";
import SecuritySection from "./components/SecuritySection";
import AboutSection from "./components/AboutSection";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <ProblemSection />
        <WorkflowSection />
        <UseCasesSection />
        <FeatureModules />
        <SecuritySection />
        <AboutSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
