"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Features", href: "#features" },
    { label: "Use Cases", href: "#use-cases" },
    { label: "Security", href: "#security" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="glass-nav"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        borderBottom: scrolled
          ? "1px solid var(--color-border-light)"
          : "1px solid transparent",
        transition: "border-color 0.3s, box-shadow 0.3s",
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.04)" : "none",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            color: "var(--color-text)",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 9,
              background: "var(--color-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 800,
              fontSize: 15,
              letterSpacing: "-0.02em",
            }}
          >
            DC
          </div>
          <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.03em" }}>
            Draft Creator
          </span>
        </a>

        {/* Desktop Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 36,
          }}
          className="nav-desktop"
        >
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
              style={{
                textDecoration: "none",
                color: "var(--color-text-secondary)",
                fontSize: 14,
                fontWeight: 500,
                transition: "color 0.2s",
                position: "relative",
              }}
              whileHover={{ color: "var(--color-primary)" }}
            >
              {l.label}
            </motion.a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div
          style={{ display: "flex", alignItems: "center", gap: 20 }}
          className="nav-desktop"
        >
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{
              textDecoration: "none",
              color: "var(--color-text-secondary)",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            Login
          </motion.a>
          <motion.a
            href="#"
            className="btn btn-primary"
            style={{ padding: "10px 24px", fontSize: 14 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Sign Up for Free
          </motion.a>
        </div>

        {/* Hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            flexDirection: "column",
            gap: 5,
            padding: 4,
          }}
        >
          <motion.span
            animate={{
              rotate: mobileOpen ? 45 : 0,
              y: mobileOpen ? 7 : 0,
            }}
            style={{
              width: 22,
              height: 2,
              background: "var(--color-text)",
              borderRadius: 2,
              display: "block",
            }}
          />
          <motion.span
            animate={{ opacity: mobileOpen ? 0 : 1 }}
            style={{
              width: 22,
              height: 2,
              background: "var(--color-text)",
              borderRadius: 2,
              display: "block",
            }}
          />
          <motion.span
            animate={{
              rotate: mobileOpen ? -45 : 0,
              y: mobileOpen ? -7 : 0,
            }}
            style={{
              width: 22,
              height: 2,
              background: "var(--color-text)",
              borderRadius: 2,
              display: "block",
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              overflow: "hidden",
              background: "rgba(255,255,255,0.98)",
              borderTop: "1px solid var(--color-border-light)",
            }}
          >
            <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    textDecoration: "none",
                    color: "var(--color-text-secondary)",
                    fontSize: 15,
                    fontWeight: 500,
                    padding: "10px 0",
                  }}
                >
                  {l.label}
                </motion.a>
              ))}
              <div style={{ height: 1, background: "var(--color-border-light)", margin: "8px 0" }} />
              <a href="#" style={{ textDecoration: "none", color: "var(--color-text-secondary)", fontSize: 15, fontWeight: 500, padding: "10px 0" }}>
                Login
              </a>
              <a href="#" className="btn btn-primary" style={{ textAlign: "center", marginTop: 8 }}>
                Sign Up for Free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}
