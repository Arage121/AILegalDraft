"use client";

import { FadeIn, SlideIn, AnimatedCounter } from "./animations";

export default function DCCommitmentSection() {
  return (
    <section id="about" className="dc-section">
      <div className="dc-container">
        <div className="dc-commitment-layout">
          {/* Left text */}
          <SlideIn direction="left">
            <div>
              <h2 className="dc-section-title" style={{ textAlign: "left" }}>
                We Are Redefining
                <br />
                the Backbone of Business
              </h2>
              <p className="dc-section-subtitle" style={{ marginBottom: 24 }}>
                At Draft Creator, we believe legal compliance shouldn&apos;t be a bottleneck. Our mission is to bridge the gap between &quot;Writing&quot; and &quot;Executing.&quot;
              </p>
              <p className="dc-section-subtitle" style={{ fontSize: 15, marginBottom: 32 }}>
                By combining AI intelligence with government-authorized digital infrastructure, we empower every business to close deals at the speed of thought.
              </p>
              <a href="#" className="dc-btn dc-btn-dark">
                More About Us
              </a>
            </div>
          </SlideIn>

          {/* Right cards */}
          <SlideIn direction="right">
            <div>
              {/* Main stat card */}
              <div className="dc-co2-card">
                <div className="dc-co2-bg">AI</div>
                <div className="dc-co2-label">TEAMS USING DRAFT CREATOR</div>
                <div className="dc-co2-number">
                  <AnimatedCounter value={500} suffix="+" />
                </div>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, lineHeight: 1.6, position: "relative", zIndex: 1 }}>
                  Companies have ditched the 7-day contract cycle. Their legal teams now close agreements in under 60 minutes — every time.
                </p>
              </div>

              {/* Stat cards row */}
              <div className="dc-commitment-stats">
                <FadeIn delay={0.2}>
                  <div className="dc-commitment-stat">
                    <div className="dc-commitment-stat-header">
                      <h4>Legal Templates Available</h4>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--dc-text-muted)" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                      </svg>
                    </div>
                    <div className="dc-commitment-stat-number">
                      <AnimatedCounter value={10000} suffix="+" />
                    </div>
                    <p style={{ fontSize: 14 }}>
                      Templates optimized for Indian law across every use-case.
                    </p>
                  </div>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <div className="dc-commitment-stat">
                    <div className="dc-commitment-stat-header">
                      <h4>Time Saved Per Contract</h4>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--dc-text-muted)" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                    </div>
                    <div className="dc-commitment-stat-number">
                      <AnimatedCounter value={7} suffix=" days" />
                    </div>
                    <p style={{ fontSize: 14 }}>
                      Average time saved per agreement against the traditional process.
                    </p>
                  </div>
                </FadeIn>
              </div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
