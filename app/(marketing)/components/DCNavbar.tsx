"use client";
import Image from "next/image";
import logo from "../assets/dclogo.jpeg"
import { useModal } from "./ModalContext";

export default function DCNavbar() {
  const { openAuth } = useModal();
  return (
    <nav id="main-nav">
      <div className="nav-inner">
        {/* Logo */}
        <a href="/" className="nav-logo">
          <Image
            src={logo}
            alt="Draft Creator"
            height={46}
            style={{ height: "46px", width: "auto", objectFit: "contain" }}
            onError={(e) => {
              const el = e.currentTarget;
              el.outerHTML = `<span style="font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:500;color:#111117;">draft <span style="color:#3B5BA5">C</span>reator</span>`;
            }}
          />
        </a>

        {/* Nav items */}
        <ul className="nav-menu">
          {/* PRODUCT */}
          <li className="nav-item">
            <a href="#features" className="nav-link">
              Product
              <svg className="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3.5l3 3 3-3"/></svg>
            </a>
            <div className="drop drop-wide" style={{ minWidth: "640px" }}>
              <div className="drop-head">What Draft Creator Does</div>
              <div className="drop-grid drop-grid-2">
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg></div>
                  <div><div className="drop-card-title">AI Drafting</div><div className="drop-card-desc">Describe your deal in plain language. Get a complete, legally structured contract in under 5 minutes — tailored to Indian law.</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div>
                  <div><div className="drop-card-title">WhatsApp & Email Review</div><div className="drop-card-desc">Share the draft with any party via WhatsApp or email. They review, comment, and approve — no app needed on their end.</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg></div>
                  <div><div className="drop-card-title">OTP e-Signing</div><div className="drop-card-desc">Aadhaar-linked OTP signatures. Legally valid under IT Act 2000, Section 5. Full cryptographic audit trail generated instantly.</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"/></svg></div>
                  <div><div className="drop-card-title">e-Stamp Procurement</div><div className="drop-card-desc">Auto stamp duty calculation + SHCIL API integration. State-specific digital stamp paper delivered to your dashboard instantly.</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div>
                  <div><div className="drop-card-title">e-Notarisation</div><div className="drop-card-desc">Video-based notarisation with empanelled notaries. Digital seal valid across all Indian courts. No physical visit required.</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg></div>
                  <div><div className="drop-card-title">Contract Vault</div><div className="drop-card-desc">AES-256 encrypted storage for every signed contract. Expiry alerts, renewal flows, version history, and access-controlled sharing.</div></div>
                </a>
              </div>
              <div className="drop-featured">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <div>
                  <div className="drop-featured-text">Full contract executed in under 60 minutes</div>
                  <div className="drop-featured-sub">Draft → Review → Sign → Stamp → Notarise · All in one workflow</div>
                </div>
                <a href="#" className="drop-featured-btn">See Demo →</a>
              </div>
            </div>
          </li>

          {/* TEMPLATES */}
          <li className="nav-item">
            <a href="#" className="nav-link">
              Templates
              <svg className="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3.5l3 3 3-3"/></svg>
            </a>
            <div className="drop drop-wide" style={{ minWidth: "600px" }}>
              <div className="drop-head">Browse by Contract Type</div>
              <div className="drop-grid drop-grid-2">
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg></div>
                  <div><div className="drop-card-title">Rental & Property</div><div className="drop-card-desc">Residential lease, commercial lease, leave & licence, PG agreements, tenant eviction notices, property sale MOU</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div>
                  <div><div className="drop-card-title">Employment & HR</div><div className="drop-card-desc">Offer letters, employment agreements, non-compete clauses, ESOP letters, appraisal letters, full & final settlement</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div>
                  <div><div className="drop-card-title">Freelance & Services</div><div className="drop-card-desc">Service agreements, retainer contracts, project scopes, content licensing, NDA, consulting agreements</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg></div>
                  <div><div className="drop-card-title">Business & Startups</div><div className="drop-card-desc">Founders agreement, SHA, term sheets, vendor contracts, IP assignment, partnership deeds, MOU</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/></svg></div>
                  <div><div className="drop-card-title">Legal & Personal</div><div className="drop-card-desc">Power of attorney, affidavits, gift deeds, indemnity bonds, loan agreements, will drafting guidance</div></div>
                </a>
                <a href="#" className="drop-card">
                  <div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg></div>
                  <div><div className="drop-card-title">View All 100+ Templates</div><div className="drop-card-desc">Browse the full library by state, document type, or use case. All reviewed by licensed Indian lawyers.</div></div>
                </a>
              </div>
            </div>
          </li>

          {/* SOLUTIONS */}
          <li className="nav-item">
            <a href="#who" className="nav-link">
              Solutions
              <svg className="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3.5l3 3 3-3"/></svg>
            </a>
            <div className="drop" style={{ minWidth: "520px" }}>
              <div className="drop-head">Built For Every User</div>
              <div className="drop-grid drop-grid-2" style={{ gap: "6px" }}>
                <a href="#" className="drop-card"><div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg></div><div><div className="drop-card-title">Individuals & Families</div><div className="drop-card-desc">Rent agreements, property deals, personal loans — protect your interests without a lawyer on speed dial.</div></div></a>
                <a href="#" className="drop-card"><div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div><div><div className="drop-card-title">Freelancers & Agencies</div><div className="drop-card-desc">Send a signed service agreement before every project starts. WhatsApp flow means clients sign the same day.</div></div></a>
                <a href="#" className="drop-card"><div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg></div><div><div className="drop-card-title">Startups & SMEs</div><div className="drop-card-desc">Close deals faster, onboard vendors securely, protect IP — without a full-time legal team. API available.</div></div></a>
                <a href="#" className="drop-card"><div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2"/></svg></div><div><div className="drop-card-title">Law Firms & CAs</div><div className="drop-card-desc">10× more volume with AI-assisted drafts. White-label the platform, manage all client contracts from one dashboard.</div></div></a>
                <a href="#" className="drop-card"><div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg></div><div><div className="drop-card-title">Real Estate & Brokers</div><div className="drop-card-desc">Generate rent agreements and sale deeds for every transaction. Auto-procure the right stamp paper per state.</div></div></a>
                <a href="#" className="drop-card"><div className="drop-card-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg></div><div><div className="drop-card-title">EdTech & HR Platforms</div><div className="drop-card-desc">Embed contract generation into onboarding flows. Internship letters, course agreements via API — no leaving your app.</div></div></a>
              </div>
            </div>
          </li>

          {/* LEGAL VALIDITY */}
          <li className="nav-item">
            <a href="#compliance" className="nav-link">
              Legal Validity
              <svg className="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3.5l3 3 3-3"/></svg>
            </a>
            <div className="drop" style={{ minWidth: "480px" }}>
              <div className="drop-head">Legally Bulletproof Under Indian Law</div>
              <div className="drop-list">
                {[
                  { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", title: "IT Act 2000 — Section 5", sub: "Electronic signatures legally equivalent to physical signatures" },
                  { icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4", title: "Indian Evidence Act — Section 65B", sub: "Electronic records admissible as court evidence" },
                  { icon: "M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z", title: "Indian Stamp Act — e-SHCIL", sub: "Digital stamp paper legally equivalent to physical stamp paper" },
                  { icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", title: "Registration Act — Section 17", sub: "e-Notarisation valid across all Indian courts and jurisdictions" },
                  { icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", title: "Indian Contract Act 1872", sub: "All AI-generated contracts comply with enforceability requirements" },
                ].map((item) => (
                  <a href="#" className="drop-link" key={item.title}>
                    <div className="drop-link-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d={item.icon}/></svg></div>
                    <div><div className="drop-link-text">{item.title}</div><div className="drop-link-sub">{item.sub}</div></div>
                  </a>
                ))}
              </div>
              <div className="drop-featured" style={{ marginTop: "14px" }}>
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                <div><div className="drop-featured-text">Reviewed by licensed Indian lawyers</div><div className="drop-featured-sub">Every template is verified for compliance before going live</div></div>
                <a href="#" className="drop-featured-btn">Read FAQ →</a>
              </div>
            </div>
          </li>

          {/* RESOURCES */}
          <li className="nav-item">
            <a href="#" className="nav-link">
              Resources
              <svg className="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3.5l3 3 3-3"/></svg>
            </a>
            <div className="drop" style={{ minWidth: "540px" }}>
              <div className="drop-head">Learn & Get Help</div>
              <div className="drop-resources">
                <div>
                  <div className="drop-res-col-title">Legal Guides</div>
                  <div className="drop-article">
                    {["Is an OTP-signed contract valid in India?", "State-wise e-Stamp duty guide 2025", "When is notarisation mandatory in India?", "Rent agreement checklist — what must it include?", "NDA essentials for Indian startups"].map((title, i) => (
                      <a href="#" className="drop-article-item" key={i}>
                        <div className="drop-article-num">0{i + 1}</div>
                        <div><div className="drop-article-title">{title}</div></div>
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="drop-res-col-title">Help & Docs</div>
                  <div className="drop-list" style={{ gap: "2px" }}>
                    <a href="#" className="drop-link"><div className="drop-link-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div><div><div className="drop-link-text">Help Centre & FAQ</div><div className="drop-link-sub">Answers to common contract and platform questions</div></div></a>
                    <a href="#" className="drop-link"><div className="drop-link-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg></div><div><div className="drop-link-text">API Documentation</div><div className="drop-link-sub">Integrate Draft Creator into your own product</div></div></a>
                    <a href="#" className="drop-link"><div className="drop-link-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M15 10l4.553-2.069A1 1 0 0121 8.82V15.18a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg></div><div><div className="drop-link-text">Video Walkthroughs</div><div className="drop-link-sub">See the full 60-minute contract flow in action</div></div></a>
                    <a href="#" className="drop-link"><div className="drop-link-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/></svg></div><div><div className="drop-link-text">Chat Support on WhatsApp</div><div className="drop-link-sub">We respond within 2 hours on business days</div></div></a>
                  </div>
                </div>
              </div>
            </div>
          </li>

          {/* ABOUT */}
          <li className="nav-item">
            <a href="#" className="nav-link">
              About
              <svg className="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3.5l3 3 3-3"/></svg>
            </a>
            <div className="drop" style={{ minWidth: "440px" }}>
              <div className="drop-head">Our Mission</div>
              <div style={{ padding: "4px 0 16px" }}>
                <p style={{ fontSize: "13.5px", fontWeight: 300, lineHeight: 1.75, color: "var(--ink-70)", marginBottom: "16px" }}>We built Draft Creator because legal contracts should not be a privilege. Every person, every freelancer, every small business in India deserves access to fast, affordable, legally valid agreements — without depending on expensive lawyers or outdated processes.</p>
              </div>
              <div className="drop-list">
                <a href="#" className="drop-link"><div className="drop-link-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg></div><div><div className="drop-link-text">Our Story</div><div className="drop-link-sub">How we started and why we're building this</div></div></a>
                <a href="#" className="drop-link"><div className="drop-link-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div><div><div className="drop-link-text">Careers</div><div className="drop-link-sub">We're hiring — join us in making law accessible</div></div></a>
                <a href="#" className="drop-link"><div className="drop-link-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/></svg></div><div><div className="drop-link-text">Press & Media</div><div className="drop-link-sub">Coverage, press kit, and media enquiries</div></div></a>
                <a href="#" className="drop-link"><div className="drop-link-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div><div><div className="drop-link-text">Contact Us</div><div className="drop-link-sub">hello@draftcreator.in · WhatsApp support available</div></div></a>
              </div>
            </div>
          </li>
        </ul>

        <div className="nav-cta">
          <button className="btn-ghost-sm" onClick={() => openAuth("signin")}>Sign In</button>
          <button className="btn-primary-sm" onClick={() => openAuth("signup")}>Start Free Draft →</button>
        </div>
      </div>
    </nav>
  );
}
