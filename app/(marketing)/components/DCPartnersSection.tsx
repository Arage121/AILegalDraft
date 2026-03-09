"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

const clients = [
  { name: "Razorpay", subtitle: "FINTECH" },
  { name: "Zepto", subtitle: "QUICK COMM" },
  { name: "upGrad", subtitle: "EDTECH" },
  { name: "Legalwiz", subtitle: "LEGAL OPS" },
  { name: "Nykaa", subtitle: "E-COMMERCE" },
];

export default function DCPartnersSection() {
  return (
    <section className="dc-section" style={{ paddingTop: 60 }}>
      <div className="dc-container">
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="dc-section-label">TRUSTED BY FORWARD-THINKING TEAMS</div>
            <h2 className="dc-section-title">Trusted by Industry Leaders</h2>
            <p className="dc-section-subtitle" style={{ margin: "0 auto" }}>
              Join 500+ companies that have ditched the 7-day contract cycle for the 60-minute Draft Creator workflow.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer stagger={0.08} className="dc-partners-grid">
          {clients.map((c) => (
            <StaggerItem key={c.name}>
              <div className="dc-partner-logo">
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <span style={{
                    fontWeight: 800,
                    fontSize: 18,
                    letterSpacing: "-0.02em",
                    color: "#374151",
                    display: "block",
                  }}>
                    {c.name}
                  </span>
                  <span style={{
                    fontSize: 10,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase" as const,
                    color: "#94A3B8",
                    display: "block",
                  }}>
                    {c.subtitle}
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
