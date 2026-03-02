"use client";

import { motion } from "framer-motion";
import { FadeIn, ScaleFade } from "./animations";

export default function HeroSection() {
  return (
    <section
      style={{
        paddingTop: 140,
        paddingBottom: 100,
        background: "var(--color-bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle background accent */}
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "var(--color-primary-lighter)",
          filter: "blur(120px)",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -100,
          left: -100,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "var(--color-primary-lighter)",
          filter: "blur(100px)",
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />

      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 60,
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Text */}
        <div style={{ maxWidth: 640 }}>
          <FadeIn delay={0.2}>
            <div className="badge" style={{ marginBottom: 24 }}>
              <span style={{ fontSize: 14 }}>✦</span>
              AI-Powered Legal Infrastructure
            </div>
          </FadeIn>

          <FadeIn delay={0.35}>
            <h1
              style={{
                fontSize: "clamp(36px, 5.5vw, 58px)",
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
                marginBottom: 24,
                color: "var(--color-text)",
                fontWeight: 800,
              }}
            >
              Draft, Stamp &amp; Notarize Agreements in{" "}
              <span style={{ color: "var(--color-primary)" }}>60&nbsp;Minutes</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.5}>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.75,
                color: "var(--color-text-secondary)",
                marginBottom: 40,
                maxWidth: 520,
              }}
            >
              AI-powered contract drafting, Aadhaar e-Sign, state-wise e-Stamping,
              and Remote Online Notarization — all in one execution-first platform
              built for Indian businesses.
            </p>
          </FadeIn>

          <FadeIn delay={0.65}>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <motion.a
                href="#"
                className="btn btn-primary btn-lg"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Sign Up for Free
              </motion.a>
              <motion.a
                href="#"
                className="btn btn-secondary btn-lg"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span style={{ fontSize: 11 }}>▶</span> Play Demo
              </motion.a>
            </div>
          </FadeIn>
        </div>

        {/* Dashboard Mockup */}
        <ScaleFade delay={0.4}>
          <motion.div
            style={{
              background: "var(--color-bg)",
              border: "1px solid var(--color-border)",
              borderRadius: 20,
              padding: 24,
              position: "relative",
              minHeight: 360,
              boxShadow: "0 24px 80px rgba(0, 0, 0, 0.06), 0 2px 8px rgba(0, 0, 0, 0.03)",
            }}
          >
            {/* Top bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 20,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF6058" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#27CA40" }} />
              <div
                style={{
                  marginLeft: "auto",
                  width: 180,
                  height: 30,
                  background: "var(--color-bg-subtle)",
                  borderRadius: 8,
                  border: "1px solid var(--color-border-light)",
                }}
              />
            </div>

            {/* Sidebar + Content */}
            <div style={{ display: "flex", gap: 20 }}>
              {/* Sidebar */}
              <div
                style={{
                  width: 170,
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
                className="hero-sidebar"
              >
                {["Dashboard", "Agreements", "Templates", "Vault", "Settings"].map(
                  (item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.08 }}
                      style={{
                        padding: "10px 14px",
                        borderRadius: 8,
                        fontSize: 13,
                        fontWeight: i === 1 ? 600 : 500,
                        color:
                          i === 1
                            ? "var(--color-primary)"
                            : "var(--color-text-muted)",
                        background:
                          i === 1
                            ? "var(--color-primary-light)"
                            : "transparent",
                      }}
                    >
                      {item}
                    </motion.div>
                  )
                )}
              </div>

              {/* Main content */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
                {/* Stat cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                  {[
                    { label: "Active Drafts", value: "24", color: "var(--color-primary)" },
                    { label: "Signed", value: "156", color: "#10B981" },
                    { label: "Stamped", value: "89", color: "#8B5CF6" },
                  ].map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.0 + i * 0.1 }}
                      style={{
                        background: "var(--color-bg-subtle)",
                        borderRadius: 12,
                        padding: 16,
                        border: "1px solid var(--color-border-light)",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 24,
                          fontWeight: 800,
                          color: s.color,
                          marginBottom: 4,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {s.value}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "var(--color-text-muted)",
                          fontWeight: 500,
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {s.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Table placeholder */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  style={{
                    background: "var(--color-bg-subtle)",
                    borderRadius: 12,
                    border: "1px solid var(--color-border-light)",
                    padding: 16,
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 14,
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "var(--color-text)",
                      }}
                    >
                      Recent Agreements
                    </div>
                    <div
                      style={{
                        width: 70,
                        height: 28,
                        background: "var(--color-primary)",
                        borderRadius: 7,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      + New
                    </div>
                  </div>
                  {[
                    { status: "Signed", bg: "#ECFDF5", color: "#059669" },
                    { status: "Pending", bg: "#FFFBEB", color: "#D97706" },
                    { status: "Draft", bg: "var(--color-primary-light)", color: "var(--color-primary)" },
                  ].map((row, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "10px 0",
                        borderTop: "1px solid var(--color-border-light)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 8,
                            background: "var(--color-primary-light)",
                          }}
                        />
                        <div>
                          <div
                            style={{
                              width: 110 + idx * 20,
                              height: 10,
                              background: "var(--color-border-light)",
                              borderRadius: 5,
                              marginBottom: 5,
                            }}
                          />
                          <div
                            style={{
                              width: 70,
                              height: 8,
                              background: "var(--color-border-light)",
                              borderRadius: 4,
                            }}
                          />
                        </div>
                      </div>
                      <div
                        style={{
                          padding: "4px 12px",
                          borderRadius: 100,
                          fontSize: 11,
                          fontWeight: 600,
                          background: row.bg,
                          color: row.color,
                        }}
                      >
                        {row.status}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </ScaleFade>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .container:has(.hero-sidebar) {
            grid-template-columns: 1fr 1.15fr !important;
          }
        }
        @media (max-width: 640px) {
          .hero-sidebar { display: none !important; }
        }
      `}</style>
    </section>
  );
}
