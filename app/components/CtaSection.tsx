"use client";

import { motion } from "framer-motion";
import { FadeIn } from "./animations";

export default function CtaSection() {
  return (
    <section
      style={{
        padding: "120px 0",
        background: "var(--color-bg-subtle)",
        borderTop: "1px solid var(--color-border-light)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Soft background accent */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "var(--color-primary-lighter)",
          filter: "blur(120px)",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />

      <div
        className="container"
        style={{ textAlign: "center", maxWidth: 680, position: "relative", zIndex: 1 }}
      >
        <FadeIn>
          <div className="section-label">Get Started</div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "var(--color-text)",
              marginBottom: 18,
            }}
          >
            Ready to Experience the 60-Minute&nbsp;Workflow?
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p
            style={{
              fontSize: 18,
              color: "var(--color-text-secondary)",
              lineHeight: 1.75,
              marginBottom: 40,
              maxWidth: 500,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Don&#39;t let your next big opportunity sit in a pending folder. Start
            drafting, stamping, and notarizing today.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <motion.a
              href="#"
              className="btn btn-primary btn-lg"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Your First Draft Now
            </motion.a>
            <motion.a
              href="#"
              className="btn btn-secondary btn-lg"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Book a Personalized Demo
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
