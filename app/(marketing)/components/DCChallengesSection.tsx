"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

const painPoints = [
  {
    title: "Manual Data Entry",
    desc: "Spending hours double-checking CINs and director addresses. One error can void an entire agreement.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
    featured: false,
  },
  {
    title: "The Stamp Paper Chase",
    desc: "Sending couriers across town to find authorized vendors. A physical chase in a digital world.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 4v5h-3"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    featured: false,
  },
  {
    title: "Compliance Bottleneck",
    desc: "Complex state-wise stamp duties and evolving regulations make it almost impossible to stay current.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    featured: true,
  },
  {
    title: "The Notary Hunt",
    desc: "Searching for available Notaries during business hours blocks your deal from crossing the finish line.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
    featured: false,
  },
];

export default function DCChallengesSection() {
  return (
    <section id="challenges" className="dc-section">
      <div className="dc-container">
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 className="dc-section-title">
              The Problems We
              <br />
              Were Born to Solve
            </h2>
            <p className="dc-section-subtitle" style={{ margin: "0 auto" }}>
              In the fast-paced world of Indian business, you can launch a startup in minutes—but getting a contract signed takes weeks.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer stagger={0.1} className="dc-grid-4">
          {painPoints.map((c) => (
            <StaggerItem key={c.title}>
              <div className={`dc-card ${c.featured ? "dc-card-blue" : ""}`} style={{ height: "100%" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <div className="dc-card-divider" />
                  <div className="dc-card-icon-wrap">{c.icon}</div>
                </div>
                <h3 style={{ fontSize: 20, marginBottom: 12 }}>{c.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
