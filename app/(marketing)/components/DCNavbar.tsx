"use client";

import React from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Features", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#" },
  { label: "Contact", href: "#contact" },
];

export default function DCNavbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className="dc-navbar"
      style={{
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.06)" : "none",
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="dc-navbar-inner">
        <a href="#hero" className="dc-logo">
          Draft<span>Creator</span>
        </a>

        <ul className="dc-nav-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="dc-nav-actions">
          <a href="#" className="dc-btn dc-btn-outline" style={{ fontSize: 13, padding: "10px 24px" }}>
            Login
          </a>
          <a href="#" className="dc-btn dc-btn-blue" style={{ fontSize: 13, padding: "10px 24px" }}>
            Sign Up Free
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
