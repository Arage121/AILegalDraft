"use client";

import { FadeIn, StaggerContainer, StaggerItem, HoverCard } from "./animations";

export default function ProblemSection() {
  const painPoints = [
    {
      icon: "📝",
      title: "Manual Data Entry",
      text: "Hours wasted re-typing company details, party information, and clause variations into every single agreement.",
      stat: "12+ hrs",
      statLabel: "wasted per deal",
    },
    {
      icon: "🏛️",
      title: "Stamp Paper Chase",
      text: "Physical stamp paper procurement across states, vendor dependencies, and denomination mismatches delaying execution.",
      stat: "3-5 days",
      statLabel: "average delay",
    },
    {
      icon: "⏳",
      title: "Notary & Courier Delays",
      text: "Week-long waits for notary appointments, courier delivery, and physical signature coordination across parties.",
      stat: "7+ days",
      statLabel: "to close",
    },
  ];

  return (
    <section className="section" id="problems">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <FadeIn>
            <div className="section-label">The Problem</div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="section-title" style={{ maxWidth: 640, margin: "0 auto 16px" }}>
              Contracts in India Are Still Stuck in the Physical&nbsp;Loop
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              While every other business process has gone digital, contract execution
              still depends on stamp vendors, notary visits, and courier services.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer
          stagger={0.12}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {painPoints.map((p) => (
            <StaggerItem key={p.title}>
              <HoverCard className="card" style={{ height: "100%", padding: "36px 32px" }}>
                <div className="icon-box">{p.icon}</div>
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    marginBottom: 12,
                    color: "var(--color-text)",
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ fontSize: 15, color: "var(--color-text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>
                  {p.text}
                </p>
                <div
                  style={{
                    borderTop: "1px solid var(--color-border-light)",
                    paddingTop: 16,
                    display: "flex",
                    alignItems: "baseline",
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: 24, fontWeight: 800, color: "#EF4444", letterSpacing: "-0.02em" }}>
                    {p.stat}
                  </span>
                  <span style={{ fontSize: 13, color: "var(--color-text-muted)", fontWeight: 500 }}>
                    {p.statLabel}
                  </span>
                </div>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
