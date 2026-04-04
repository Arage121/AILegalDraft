import "./draftcreator.css";
import { ModalProvider } from "./components/ModalContext";
import ModalShell from "./components/ModalShell";
import DCNavbar from "./components/DCNavbar";
import DCHero from "./components/DCHero";
import DCTrustStrip from "./components/DCTrustStrip";
import DCHowWeWorkSection from "./components/DCHowWeWorkSection";
import DCProductsSection from "./components/DCProductsSection";
import DCChallengesSection from "./components/DCChallengesSection";
import DCLifecycleSection from "./components/DCLifecycleSection";
import DCCommitmentSection from "./components/DCCommitmentSection";
import DCTestimonialsSection from "./components/DCTestimonialsSection";
import DCFAQSection from "./components/DCFAQSection";
import DCAboutSection from "./components/DCAboutSection";
import DCCTA from "./components/DCCTA";
import DCFooter from "./components/DCFooter";

export const metadata = {
  title: "Draft Creator | AI Contract Drafting & Digital Execution Platform",
  description:
    "Draft Creator is India's first AI-powered Execution-First legal platform. Move from blank page to notarized agreement in under 60 minutes. MCA integration, Aadhaar e-Sign, Stamp Duty & Video-KYC Notarization — all in one place.",
};

export default function Home() {
  return (
    <ModalProvider>
      {/* 
          ModalShell handles LandingInteractivity + Modals (lazy-loaded).
          DCNavbar, DCHero, and DCCTA are context-aware client components.
          All other sections (TrustStrip, HowWeWork, etc.) are pure Server Components (SSR).
      */}
      <ModalShell />
      <DCNavbar />
      <DCHero />
      
      <DCTrustStrip />
      <DCHowWeWorkSection />
      <DCProductsSection />
      <DCChallengesSection />
      <DCLifecycleSection />
      <DCCommitmentSection />
      <DCTestimonialsSection />
      <DCFAQSection />
      <DCAboutSection />
      
      <DCCTA />
      <DCFooter />
    </ModalProvider>
  );
}
