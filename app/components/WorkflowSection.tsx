"use client";

import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

export default function WorkflowSection() {
  const steps = [
    {
      num: "01",
      icon: "🤖",
      title: "AI Creation",
      desc: "MCA data integration auto-fills company details. Choose from 10,000+ templates.",
    },
    {
      num: "02",
      icon: "🔍",
      title: "Smart Review",
      desc: "AI-powered risk detection, deviation scoring, and smart counter-clause suggestions.",
    },
    {
      num: "03",
      icon: "✍️",
      title: "Digital Sign",
      desc: "Aadhaar-based e-Sign compliant with IT Act 2000. Legally binding and instant.",
    },
    {
      num: "04",
      icon: "🏷️",
      title: "Instant Stamp",
      desc: "State-wise e-Stamping with real-time duty calculation and digital payment.",
    },
    {
      num: "05",
      icon: "🎥",
      title: "Remote Notarization",
      desc: "Video-KYC enabled Remote Online Notarization. No physical visits required.",
    },
  ];

  return (
    <section
      className="section"
      id="workflow"
      style={{ background: "var(--color-bg-subtle)" }}
    >
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <FadeIn>
            <div className="section-label">How It Works</div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="section-title" style={{ maxWidth: 720, margin: "0 auto 16px" }}>
              The 60-Minute Contract Lifecycle
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Five seamless steps that replace weeks of manual work with a single
              digital workflow.
            </p>
          </FadeIn>
        </div>

        {/* Timeline */}
        <StaggerContainer
          stagger={0.15}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 0,
            position: "relative",
          }}
        >
          {steps.map((s, i) => (
            <StaggerItem
              key={s.num}
              style={{
                textAlign: "center",
                padding: "0 16px",
                position: "relative",
              }}
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  className="workflow-connector"
                  style={{
                    position: "absolute",
                    top: 40,
                    left: "50%",
                    width: "100%",
                    height: 2,
                    background: "var(--color-border)",
                    zIndex: 0,
                  }}
                />
              )}

              {/* Step circle with hover */}
              <motion.div
                whileHover={{ scale: 1.1, boxShadow: "0 8px 30px rgba(47, 79, 162, 0.15)" }}
                transition={{ duration: 0.3 }}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 20,
                  background: "#fff",
                  border: "2px solid var(--color-primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  margin: "0 auto 18px",
                  position: "relative",
                  zIndex: 1,
                  boxShadow: "0 4px 16px rgba(47, 79, 162, 0.08)",
                  cursor: "default",
                }}
              >
                {s.icon}
              </motion.div>

              {/* Step number */}
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--color-primary)",
                  marginBottom: 8,
                  letterSpacing: "0.08em",
                }}
              >
                STEP {s.num}
              </div>

              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  marginBottom: 8,
                  color: "var(--color-text)",
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.65,
                }}
              >
                {s.desc}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .workflow-connector { display: none !important; }
        }
      `}</style>
    </section>
  );
}
