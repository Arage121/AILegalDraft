import "./draftcreator.css";
import DCNavbar from "./components/DCNavbar";
import DCHero from "./components/DCHero";
import DCChallengesSection from "./components/DCChallengesSection";
import DCLifecycleSection from "./components/DCLifecycleSection";
import DCPartnersSection from "./components/DCPartnersSection";
import DCProductsSection from "./components/DCProductsSection";
import DCHowWeWorkSection from "./components/DCHowWeWorkSection";
import DCCommitmentSection from "./components/DCCommitmentSection";
import DCTestimonialsSection from "./components/DCTestimonialsSection";
import DCFAQSection from "./components/DCFAQSection";
import DCCTA from "./components/DCCTA";
import DCFooter from "./components/DCFooter";

export const metadata = {
  title: "Draft Creator | AI Contract Drafting & Digital Execution Platform",
  description:
    "Draft Creator is India's first AI-powered Execution-First legal platform. Move from blank page to notarized agreement in under 60 minutes. MCA integration, Aadhaar e-Sign, Stamp Duty & Video-KYC Notarization — all in one place.",
};

export default function Home() {
  return (
    <div className="dc-page">
      <DCNavbar />
      <DCHero />
      <DCChallengesSection />
      <DCLifecycleSection />
      <DCPartnersSection />
      <DCProductsSection />
      <DCHowWeWorkSection />
      <DCCommitmentSection />
      <DCTestimonialsSection />
      <DCFAQSection />
      <DCCTA />
      <DCFooter />
    </div>
  );
}
