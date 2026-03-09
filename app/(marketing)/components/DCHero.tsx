"use client";

/* eslint-disable @next/next/no-img-element */
import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

export default function DCHero() {
  return (
    <section id="hero" className="dc-hero">
      <div className="dc-container">
        {/* Hero Card */}
        <FadeIn>
          <div className="dc-hero-card">
            {/* Document icon */}
            <div className="dc-hero-icon">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
                <rect x="8" y="4" width="28" height="36" rx="4" fill="#2563EB" fillOpacity="0.12"/>
                <path d="M14 16h20M14 22h20M14 28h14" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round"/>
                <circle cx="36" cy="36" r="8" fill="#2563EB"/>
                <path d="M33 36l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            <div className="dc-hero-tags">
              <span className="dc-tag">AI-Powered</span>
              <span className="dc-tag">Execution-First</span>
              <span className="dc-tag">Govt. Compliant</span>
            </div>

            <h1>
              AI Contract Drafting &{" "}
              <span className="dc-blue">Digital Execution</span> Platform
            </h1>

            <p className="dc-hero-desc">
              Why wait days for a contract? Move from a blank page to a notarized agreement in under <strong>60 minutes</strong>.
            </p>

            <p className="dc-hero-login">
              Already have an account?{" "}
              <a href="#">Login</a>
            </p>

            <div className="dc-hero-ctas">
              <a href="#" className="dc-btn dc-btn-blue" style={{ padding: "14px 32px", fontSize: 15 }}>
                Sign Up for Free
              </a>
              <a href="#" className="dc-btn dc-btn-outline" style={{ padding: "14px 32px", fontSize: 15 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
                </svg>
                Play Demo
              </a>
            </div>

            {/* Decorative document images at bottom corners */}
            <div className="dc-hero-img-left">
              <img src="/marketing/draftcreator/contract-left.png" alt="Digital contract signing" />
            </div>
            <div className="dc-hero-img-right">
              <img src="/marketing/draftcreator/contract-right.png" alt="Stamp duty certificate" />
            </div>
          </div>
        </FadeIn>

        {/* Stats bar */}
        <StaggerContainer stagger={0.12} className="dc-stats-bar">
          <StaggerItem>
            <div className="dc-stat-card" style={{ position: "relative" }}>
              <div className="dc-stat-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                </svg>
              </div>
              <div className="dc-stat-text">
                <h3>60 min</h3>
                <div className="dc-stat-label">Contract Lifecycle</div>
                <p>Blank page to notarized agreement, in under one hour.</p>
              </div>
              <div className="dc-stat-img-wrap">
                <img src="/marketing/draftcreator/stat-contract.png" alt="Contract" />
              </div>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="dc-stat-card" style={{ position: "relative" }}>
              <div className="dc-stat-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </div>
              <div className="dc-stat-text">
                <h3>10k+</h3>
                <div className="dc-stat-label">Legal Templates</div>
                <p>Optimized templates for every Indian law use-case.</p>
              </div>
              <div className="dc-stat-img-wrap">
                <img src="/marketing/draftcreator/stat-templates.png" alt="Templates" />
              </div>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="dc-stat-card" style={{ position: "relative" }}>
              <div className="dc-stat-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <div className="dc-stat-text">
                <h3>500+</h3>
                <div className="dc-stat-label">Companies Trust Us</div>
                <p>Ditched the 7-day contract cycle for the 60-min workflow.</p>
              </div>
              <div className="dc-stat-img-wrap">
                <img src="/marketing/draftcreator/stat-teams.png" alt="Teams" />
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
