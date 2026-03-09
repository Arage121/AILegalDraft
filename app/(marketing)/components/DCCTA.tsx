"use client";

import { FadeIn } from "./animations";

export default function DCCTA() {
  return (
    <section id="contact" className="dc-cta-section">
      <div className="dc-container" style={{ maxWidth: "none", padding: 0 }}>
        <FadeIn>
          <h2>
            Ready to Experience the{" "}
            <span className="dc-blue">60-Minute Workflow?</span>
          </h2>
          <p style={{ fontSize: 17, color: "var(--dc-text-secondary)", maxWidth: 560, margin: "0 auto 40px" }}>
            Don&apos;t let your next big opportunity sit in a &quot;pending&quot; folder. First 2 drafts are on us.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="dc-btn dc-btn-blue" style={{ padding: "14px 36px", fontSize: 15 }}>
              Start Your First Draft Now
            </a>
            <a href="#" className="dc-btn dc-btn-outline" style={{ padding: "14px 36px", fontSize: 15 }}>
              Book a Personalized Demo
            </a>
          </div>
          <div className="dc-cta-compliance">
            <span>ISO 27001 Certified</span>
            <span>SOC2 Type II Compliant</span>
            <span>IT Act 2000 Compliant</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
