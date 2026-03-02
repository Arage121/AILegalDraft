"use client";

import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

export default function Footer() {
  const columns = [
    {
      heading: "Product",
      links: ["AI Drafting", "AI Review", "E-Stamping", "E-Sign", "Notarization", "Agreement Vault"],
    },
    {
      heading: "Company",
      links: ["About Us", "Careers", "Blog", "Press Kit", "Contact"],
    },
    {
      heading: "Resources",
      links: ["Documentation", "API Reference", "Help Center", "Templates Library", "Webinars"],
    },
    {
      heading: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Data Processing", "Security"],
    },
  ];

  return (
    <footer
      style={{
        background: "#0F172A",
        color: "rgba(255,255,255,0.7)",
        padding: "72px 0 0",
      }}
    >
      <div className="container">
        <FadeIn>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: 48,
              marginBottom: 56,
            }}
            className="footer-grid"
          >
            {/* Brand */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 18,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    background: "var(--color-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 14,
                  }}
                >
                  DC
                </div>
                <span style={{ fontWeight: 700, fontSize: 17, color: "#fff", letterSpacing: "-0.02em" }}>
                  Draft Creator
                </span>
              </div>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.7,
                  maxWidth: 260,
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                Contracts Made Simple. AI-powered contract drafting and digital
                execution platform built for Indian businesses.
              </p>
            </div>

            {/* Link columns */}
            {columns.map((col) => (
              <div key={col.heading}>
                <h4
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: 18,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {col.heading}
                </h4>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 11,
                  }}
                >
                  {col.links.map((link) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        style={{
                          textDecoration: "none",
                          color: "rgba(255,255,255,0.4)",
                          fontSize: 14,
                          display: "inline-block",
                        }}
                        whileHover={{ color: "rgba(255,255,255,0.9)", x: 3 }}
                        transition={{ duration: 0.2 }}
                      >
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Bottom */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            padding: "24px 0",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 16,
            fontSize: 13,
            color: "rgba(255,255,255,0.25)",
          }}
        >
          <span>© 2026 Draft Creator. All rights reserved.</span>
          <span>
            ISO 27001 · SOC 2 Type II · IT Act 2000 Compliant
          </span>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
