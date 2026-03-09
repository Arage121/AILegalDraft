"use client";

export default function DCFooter() {
  return (
    <footer className="dc-footer">
      <div className="dc-container">
        <div className="dc-footer-grid">
          {/* Brand */}
          <div>
            <a href="#hero" className="dc-logo" style={{ display: "inline-block", marginBottom: 16 }}>
              Draft<span>Creator</span>
            </a>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, maxWidth: 280 }}>
              The world&apos;s first Execution-First AI platform for Indian contract drafting and digital legal execution.
            </p>
            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
              <a href="mailto:hello@draftcreator.in" style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
                hello@draftcreator.in
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4>Platform</h4>
            <ul className="dc-footer-links">
              <li><a href="#">AI Contract Drafting</a></li>
              <li><a href="#">Agreement Reviewer</a></li>
              <li><a href="#">Stamp Duty Calculator</a></li>
              <li><a href="#">e-Sign with Aadhaar</a></li>
              <li><a href="#">Notarization (RON)</a></li>
              <li><a href="#">Agreement Vault</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4>Company</h4>
            <ul className="dc-footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4>Legal</h4>
            <ul className="dc-footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Cookie Policy</a></li>
              <li><a href="#">Refund Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="dc-footer-bottom">
          <span>© 2026 Draft Creator. All rights reserved. Fully compliant under the laws of India.</span>
          <span style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <span>ISO 27001 Certified</span>
            <span>IT Act 2000 Compliant</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
