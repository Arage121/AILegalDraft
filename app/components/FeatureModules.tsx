"use client";

import { motion } from "framer-motion";
import { FadeIn, SlideIn, ScaleFade } from "./animations";

export default function FeatureModules() {
  const modules = [
    {
      label: "AI Drafting",
      title: "Smart AI Agreement Maker with MCA Data Integration",
      points: [
        { icon: "🔗", text: "CIN auto-fetch from MCA portal — no manual company data entry" },
        { icon: "📄", text: "10,000+ legally vetted templates across 30+ agreement types" },
        { icon: "⚙️", text: "Dynamic clause logic that adapts to deal type, jurisdiction & risk" },
        { icon: "🎯", text: "Auto-fill precision — party details, dates, and terms in one click" },
      ],
      mockup: "draft",
    },
    {
      label: "AI Review",
      title: "AI Agreement Reviewer",
      points: [
        { icon: "📊", text: "Clause-level deviation detection from your standard playbook" },
        { icon: "⚠️", text: "Automated risk scoring with severity classification" },
        { icon: "💡", text: "Smart counter-clause suggestions based on precedent analysis" },
        { icon: "📈", text: "Side-by-side comparison with original vs. suggested language" },
      ],
      mockup: "review",
    },
    {
      label: "E-Stamping",
      title: "Instant Stamp Duty Calculator & E-Stamping",
      points: [
        { icon: "🗺️", text: "State-wise stamp duty accuracy for all 28 states and 8 UTs" },
        { icon: "💳", text: "Digital payment integration — no physical stamp vendors needed" },
        { icon: "✅", text: "Legally valid e-Stamp certificates with unique identification" },
        { icon: "🔄", text: "Real-time rate updates as state governments revise duty structures" },
      ],
      mockup: "stamp",
    },
    {
      label: "Vault",
      title: "The Agreement Vault",
      points: [
        { icon: "🔒", text: "AES-256 encryption for every document at rest and in transit" },
        { icon: "📋", text: "Full audit trail — who accessed, modified, or signed and when" },
        { icon: "🔔", text: "Smart renewal alerts before agreements expire or need re-signing" },
        { icon: "🏷️", text: "Tag-based organization with advanced full-text search" },
      ],
      mockup: "vault",
    },
  ];

  const renderMockup = (type: string) => {
    const baseStyle: React.CSSProperties = {
      background: "var(--color-bg)",
      border: "1px solid var(--color-border)",
      borderRadius: 18,
      padding: 24,
      minHeight: 300,
      display: "flex",
      flexDirection: "column",
      gap: 12,
      boxShadow: "0 16px 48px rgba(0, 0, 0, 0.05), 0 2px 6px rgba(0, 0, 0, 0.02)",
    };

    if (type === "draft") {
      return (
        <div style={baseStyle}>
          <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            {["Details", "Clauses", "Preview"].map((tab, i) => (
              <div
                key={tab}
                style={{
                  padding: "7px 18px",
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 600,
                  background: i === 0 ? "var(--color-primary)" : "var(--color-bg-subtle)",
                  color: i === 0 ? "#fff" : "var(--color-text-muted)",
                  border: i === 0 ? "none" : "1px solid var(--color-border-light)",
                }}
              >
                {tab}
              </div>
            ))}
          </div>
          {[1, 2, 3].map((r) => (
            <div key={r} style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 90, fontSize: 12, fontWeight: 500, color: "var(--color-text-muted)" }}>
                {r === 1 ? "Company" : r === 2 ? "Party Name" : "Agreement"}
              </div>
              <div style={{ flex: 1, height: 38, background: "var(--color-bg-subtle)", borderRadius: 9, border: "1px solid var(--color-border-light)" }} />
            </div>
          ))}
          <div style={{ marginTop: "auto", display: "flex", gap: 10, paddingTop: 8 }}>
            <div style={{ padding: "9px 22px", borderRadius: 8, background: "var(--color-primary)", color: "#fff", fontSize: 12, fontWeight: 600 }}>
              Generate Draft
            </div>
            <div style={{ padding: "9px 22px", borderRadius: 8, background: "var(--color-bg-subtle)", color: "var(--color-text-secondary)", fontSize: 12, fontWeight: 600, border: "1px solid var(--color-border-light)" }}>
              Preview
            </div>
          </div>
        </div>
      );
    }

    if (type === "review") {
      return (
        <div style={baseStyle}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)" }}>Risk Analysis</div>
            <div style={{ padding: "5px 14px", borderRadius: 100, background: "#FFFBEB", fontSize: 12, fontWeight: 600, color: "#D97706" }}>
              Medium Risk
            </div>
          </div>
          {[
            { label: "Indemnity Clause", pct: 75 },
            { label: "Non-Compete Duration", pct: 45 },
            { label: "Liability Cap", pct: 90 },
          ].map((clause) => (
            <div
              key={clause.label}
              style={{
                background: "var(--color-bg-subtle)",
                borderRadius: 10,
                padding: "14px 16px",
                border: "1px solid var(--color-border-light)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 13, color: "var(--color-text-secondary)", fontWeight: 500 }}>{clause.label}</span>
              <div style={{ width: 80, height: 6, borderRadius: 3, background: "var(--color-border-light)", overflow: "hidden" }}>
                <div style={{ width: `${clause.pct}%`, height: "100%", background: clause.pct > 70 ? "#EF4444" : clause.pct > 40 ? "#F59E0B" : "#10B981", borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (type === "stamp") {
      return (
        <div style={baseStyle}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)", marginBottom: 8 }}>Stamp Duty Calculator</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "State", val: "Maharashtra" },
              { label: "Type", val: "Lease Deed" },
              { label: "Value", val: "₹ 15,00,000" },
              { label: "Duty", val: "₹ 75,000" },
            ].map((f) => (
              <div key={f.label} style={{ background: "var(--color-bg-subtle)", borderRadius: 10, padding: "14px", border: "1px solid var(--color-border-light)" }}>
                <div style={{ fontSize: 10, color: "var(--color-text-muted)", marginBottom: 5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{f.label}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)" }}>{f.val}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "auto", padding: "11px 22px", borderRadius: 10, background: "var(--color-primary)", color: "#fff", fontSize: 13, fontWeight: 600, textAlign: "center" }}>
            Generate e-Stamp Certificate
          </div>
        </div>
      );
    }

    // vault
    return (
      <div style={baseStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)" }}>Document Vault</div>
          <div className="badge" style={{ fontSize: 11 }}>🔒 Encrypted</div>
        </div>
        {["Service Agreement — Acme Corp", "NDA — Series B Partners", "Employment — Senior Dev"].map((doc, i) => (
          <div
            key={doc}
            style={{
              background: "var(--color-bg-subtle)",
              borderRadius: 10,
              padding: 16,
              border: "1px solid var(--color-border-light)",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--color-primary-light)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
              📄
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>{doc}</div>
              <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 2 }}>
                {i === 0 ? "⏰ Expires in 30 days" : i === 1 ? "✅ Active" : "📝 Pending review"}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section className="section" id="features" style={{ background: "var(--color-bg-subtle)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <FadeIn>
            <div className="section-label">Platform Features</div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="section-title" style={{ maxWidth: 560, margin: "0 auto 16px" }}>
              Everything You Need to Close Contracts&nbsp;Faster
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Four powerful modules working together as one seamless execution engine.
            </p>
          </FadeIn>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 100 }}>
          {modules.map((mod, i) => (
            <div
              key={mod.title}
              className="feature-row"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: 56,
                alignItems: "center",
              }}
            >
              <SlideIn
                direction={i % 2 === 0 ? "left" : "right"}
                delay={0.1}
                style={{ order: i % 2 === 0 ? 1 : 2 }}
              >
                <div className="section-label">{mod.label}</div>
                <h3
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    marginBottom: 24,
                    color: "var(--color-text)",
                    lineHeight: 1.2,
                    letterSpacing: "-0.025em",
                  }}
                >
                  {mod.title}
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {mod.points.map((p, idx) => (
                    <motion.div
                      key={p.text}
                      initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ delay: 0.2 + idx * 0.1, duration: 0.5 }}
                      style={{
                        display: "flex",
                        gap: 14,
                        alignItems: "flex-start",
                      }}
                    >
                      <span style={{ fontSize: 20, flexShrink: 0, marginTop: 1 }}>{p.icon}</span>
                      <span style={{ fontSize: 15, color: "var(--color-text-secondary)", lineHeight: 1.65 }}>
                        {p.text}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </SlideIn>

              <SlideIn
                direction={i % 2 === 0 ? "right" : "left"}
                delay={0.2}
                style={{ order: i % 2 === 0 ? 2 : 1 }}
              >
                {renderMockup(mod.mockup)}
              </SlideIn>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .feature-row { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
