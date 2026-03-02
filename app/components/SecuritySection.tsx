"use client";

import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

export default function SecuritySection() {
  const badges = [
    {
      icon: "🛡️",
      title: "ISO 27001",
      subtitle: "Certified",
      desc: "International standard for information security management systems.",
    },
    {
      icon: "✅",
      title: "SOC 2 Type II",
      subtitle: "Compliant",
      desc: "Third-party audited controls for security, availability, and confidentiality.",
    },
    {
      icon: "⚖️",
      title: "IT Act 2000",
      subtitle: "Compliant",
      desc: "Fully compliant with India's Information Technology Act and e-Sign regulations.",
    },
    {
      icon: "🔐",
      title: "256-bit AES",
      subtitle: "Encryption",
      desc: "Bank-grade encryption for all documents at rest and in transit.",
    },
  ];

  return (
    <section
      id="security"
      style={{
        padding: "120px 0",
        background: "var(--color-primary)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background accent shapes */}
      <div
        style={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.03)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -80,
          left: -80,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.03)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <FadeIn>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.5)",
                marginBottom: 16,
              }}
            >
              Security & Compliance
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 800,
                color: "#fff",
                marginBottom: 18,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              Enterprise-Grade Security at Every&nbsp;Layer
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p
              style={{
                fontSize: 17,
                color: "rgba(255,255,255,0.65)",
                maxWidth: 540,
                margin: "0 auto",
                lineHeight: 1.75,
              }}
            >
              Your contracts contain your most sensitive business data. We protect
              them with the same standards used by global financial institutions.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer
          stagger={0.12}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {badges.map((b) => (
            <StaggerItem key={b.title}>
              <motion.div
                whileHover={{ y: -4, background: "rgba(255,255,255,0.14)" }}
                transition={{ duration: 0.3 }}
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 16,
                  padding: "32px 28px",
                  textAlign: "center",
                  cursor: "default",
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 18 }}>{b.icon}</div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#fff",
                    marginBottom: 4,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {b.title}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: 14,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {b.subtitle}
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.65,
                  }}
                >
                  {b.desc}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
