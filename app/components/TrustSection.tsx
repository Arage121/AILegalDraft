"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FadeIn } from "./animations";

export default function TrustSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const companies = [
    "TechCorp",
    "LegalFirst",
    "FinSecure",
    "BuildRight",
    "DataVault",
    "CloudSign",
    "PaySure",
    "DocuVerse",
  ];

  // Double the array for infinite scroll effect
  const allCompanies = [...companies, ...companies];

  return (
    <section
      ref={ref}
      style={{
        padding: "56px 0",
        background: "var(--color-bg-subtle)",
        borderTop: "1px solid var(--color-border-light)",
        borderBottom: "1px solid var(--color-border-light)",
        overflow: "hidden",
      }}
    >
      <div className="container" style={{ textAlign: "center" }}>
        <FadeIn>
          <p
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "var(--color-text-muted)",
              marginBottom: 8,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Trusted by Forward-Thinking Legal &amp; HR Teams
          </p>
          <p
            style={{
              fontSize: 15,
              color: "var(--color-text-muted)",
              marginBottom: 36,
              maxWidth: 500,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Join 500+ companies that have ditched the 7-day contract cycle for the
            60-minute Draft Creator workflow.
          </p>
        </FadeIn>
      </div>

      {/* Infinite marquee */}
      <div style={{ overflow: "hidden", position: "relative" }}>
        {/* Fade edges */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 100,
            background: "linear-gradient(to right, var(--color-bg-subtle), transparent)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: 100,
            background: "linear-gradient(to left, var(--color-bg-subtle), transparent)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        <motion.div
          className="marquee-track"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ gap: 48 }}
        >
          {allCompanies.map((name, i) => (
            <div
              key={`${name}-${i}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                opacity: 0.4,
                flexShrink: 0,
                padding: "0 8px",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "var(--color-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                  fontWeight: 800,
                  color: "var(--color-text-muted)",
                }}
              >
                {name[0]}
              </div>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--color-text)",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                }}
              >
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
