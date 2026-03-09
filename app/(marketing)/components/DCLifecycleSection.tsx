"use client";

import React from "react";
import { FadeIn } from "./animations";

const steps = [
  {
    step: 1,
    title: "AI Creation",
    desc: "Draft contracts using real-time MCA data. Auto-fill CIN, director details, and addresses from government records.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
  },
  {
    step: 2,
    title: "Smart Review",
    desc: "AI-powered risk detection and redlining. Compares drafts against your standard playbook and scores every clause.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
  },
  {
    step: 3,
    title: "Digital Sign",
    desc: "Secure Aadhaar e-Signatures for legally binding execution. Fully compliant with the IT Act 2000.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 15v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4M17 9l-5 5-5-5M12 12.8V2.5"/>
      </svg>
    ),
  },
  {
    step: 4,
    title: "Instant Stamp",
    desc: "Automated state-wise stamp duty payment. Real-time rates for Maharashtra, Delhi, Karnataka, and more.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2"/><path d="M12 12h.01"/><path d="M17 12h.01"/><path d="M7 12h.01"/>
      </svg>
    ),
  },
  {
    step: 5,
    title: "Notarization",
    desc: "Remote Online Notarization via Video-KYC. No more hunting for Notaries during business hours.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    step: 6,
    title: "Secure Vault",
    desc: "256-bit AES encrypted document repository with full audit trails, renewal alerts, and searchable repository.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
  },
];

export default function DCLifecycleSection() {
  const [offset, setOffset] = React.useState(0);
  const [visibleCount, setVisibleCount] = React.useState(4);

  React.useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxOffset = Math.max(0, steps.length - visibleCount);

  return (
    <section className="dc-section" style={{ background: "linear-gradient(180deg, rgba(219,234,254,0.18) 0%, var(--dc-bg) 100%)" }}>
      <div className="dc-container">
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 className="dc-section-title">
              The 60-Minute Contract Lifecycle:
              <br />
              From Creation to Notarization
            </h2>
            <p className="dc-section-subtitle" style={{ margin: "0 auto" }}>
              Stop jumping between tools. Draft Creator integrates the entire value chain under one roof.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="dc-carousel-wrap">
            <div
              className="dc-carousel-track"
              style={{ transform: `translateX(-${offset * (100 / visibleCount)}%)` }}
            >
              {steps.map((s) => (
                <div key={s.step} className="dc-carousel-card">
                  <div className="dc-card-icon-wrap" style={{ margin: "0 auto 20px" }}>
                    {s.icon}
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>
                    {s.step}. {s.title}
                  </h3>
                  <p style={{ fontSize: 14, color: "var(--dc-text-secondary)", lineHeight: 1.6 }}>
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="dc-carousel-nav">
            <button
              className="dc-carousel-btn"
              onClick={() => setOffset(Math.max(0, offset - 1))}
              disabled={offset === 0}
              aria-label="Previous"
            >
              ‹
            </button>
            <button
              className="dc-carousel-btn"
              onClick={() => setOffset(Math.min(maxOffset, offset + 1))}
              disabled={offset >= maxOffset}
              aria-label="Next"
            >
              ›
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
