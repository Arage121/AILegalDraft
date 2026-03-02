"use client";

import { FadeIn, SlideIn } from "./animations";

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <FadeIn>
            <div className="section-label">About Us</div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="section-title" style={{ maxWidth: 600, margin: "0 auto 16px" }}>
              We Are Redefining the Backbone of&nbsp;Business
            </h2>
          </FadeIn>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 48,
            maxWidth: 960,
            margin: "0 auto",
          }}
        >
          {/* Mission */}
          <FadeIn delay={0.15}>
            <div
              style={{
                background: "var(--color-bg-subtle)",
                borderRadius: 18,
                padding: "44px 40px",
                border: "1px solid var(--color-border-light)",
              }}
            >
              <div className="badge" style={{ marginBottom: 20 }}>
                🎯 Our Mission
              </div>
              <p
                style={{
                  fontSize: 19,
                  lineHeight: 1.85,
                  color: "var(--color-text-secondary)",
                  fontWeight: 400,
                }}
              >
                To make legal contract execution as fast, secure, and accessible as
                sending an email. We believe that every business in India — from a
                solo founder to a Fortune 500 — deserves a contract infrastructure
                that works at the speed of commerce, not at the speed of bureaucracy.
              </p>
            </div>
          </FadeIn>

          {/* Two-column details */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: 32,
            }}
            className="about-details"
          >
            <SlideIn direction="left" delay={0.1}>
              <div
                style={{
                  background: "var(--color-bg)",
                  borderRadius: 16,
                  padding: "36px 32px",
                  border: "1px solid var(--color-border-light)",
                }}
              >
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    marginBottom: 16,
                    color: "var(--color-text)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Why We Started
                </h3>
                <p
                  style={{
                    fontSize: 16,
                    lineHeight: 1.8,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  We watched businesses lose deals, miss deadlines, and waste
                  thousands of hours every year on a problem that shouldn&#39;t exist:
                  getting a contract signed and legally executed. The Physical Loop —
                  print, stamp, sign, courier, notarize — was designed for an era
                  before digital identity and instant payments. We built Draft
                  Creator to break that loop permanently.
                </p>
              </div>
            </SlideIn>

            <SlideIn direction="right" delay={0.15}>
              <div
                style={{
                  background: "var(--color-bg)",
                  borderRadius: 16,
                  padding: "36px 32px",
                  border: "1px solid var(--color-border-light)",
                }}
              >
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    marginBottom: 16,
                    color: "var(--color-text)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Legal Meets Technology
                </h3>
                <p
                  style={{
                    fontSize: 16,
                    lineHeight: 1.8,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  Our team combines practicing lawyers with deep expertise in Indian
                  contract law, AI engineers who understand NLP at scale, and product
                  builders who&#39;ve shipped enterprise SaaS. Every template, every
                  clause suggestion, every compliance check is built by people who
                  understand both sides — the law and the code.
                </p>
              </div>
            </SlideIn>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .about-details { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
