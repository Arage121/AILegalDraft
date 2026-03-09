"use client";

/* eslint-disable @next/next/no-img-element */
import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

const steps = [
  {
    step: "01",
    title: "AI Contract Drafting",
    tagline: '"We draft it for you."',
    desc: "Enter a Company CIN and our AI fetches the registered office, director details, and auto-fills every field from MCA government records — eliminating manual data entry errors.",
    features: ["Real-time MCA Integration", "Dynamic Clause Logic", "10,000+ Templates"],
    image: "/marketing/draftcreator/step-drafting.png",
  },
  {
    step: "02",
    title: "AI Review & Risk Scoring",
    tagline: '"We find the hidden risks."',
    desc: "Upload any third-party PDF. Our AI scans every clause, detects deviations from your standard playbook, and gives an instant Health Check with smart counter-clause suggestions.",
    features: ["Deviation Detection", "Risk Scoring", "Smart Suggestions"],
    image: "/marketing/draftcreator/step-review.png",
  },
  {
    step: "03",
    title: "Sign, Stamp & Notarize",
    tagline: '"We close the deal digitally."',
    desc: "Secure Aadhaar e-Signatures, automated state-wise stamp duty payment, and Remote Online Notarization via Video-KYC. Your full legal last-mile — 100% digital.",
    features: ["Aadhaar e-Signatures", "Auto Stamp Duty", "Video-KYC Notarization"],
    image: "/marketing/draftcreator/step-execute.png",
  },
];

export default function DCHowWeWorkSection() {
  return (
    <section className="dc-section">
      <div className="dc-container">
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 className="dc-section-title">How It Works</h2>
            <p className="dc-section-subtitle" style={{ margin: "0 auto" }}>
              Three simple steps from blank page to fully executed, notarized agreement.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer stagger={0.15} className="dc-grid-3">
          {steps.map((s) => (
            <StaggerItem key={s.step}>
              <div className="dc-step-card" style={{ height: "100%" }}>
                <div className="dc-step-img">
                  <div className="dc-step-badge">STEP {s.step}</div>
                  <img src={s.image} alt={s.title} />
                </div>
                <div className="dc-step-content">
                  <h3>{s.title}</h3>
                  <div className="dc-step-tagline">{s.tagline}</div>
                  <p style={{ fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
                  <ul className="dc-step-features">
                    {s.features.map((f) => (
                      <li key={f}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
