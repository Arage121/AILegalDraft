"use client";
import { useModal } from "./ModalContext";

export default function DCHero() {
  const { openAuth } = useModal();
  return (
    <section className="hero">
      <div className="hero-grid"></div>
      <div className="hero-glow"></div>

      {/* Floating doc cards */}
      <div className="f-card fc1">
        <div className="fc-label">NDA · AI Drafting</div>
        <div className="fc-title">Non-Disclosure Agreement</div>
        <div className="fc-lines">
          <div className="fc-line"></div><div className="fc-line"></div><div className="fc-line s"></div>
        </div>
        <div className="fc-status"><div className="fc-dot" style={{ background: "var(--navy)" }}></div><span style={{ fontSize: "11px", fontWeight: 500, color: "#1B2D5B" }}>AI drafting clause 3…</span></div>
      </div>

      <div className="f-card fc2">
        <div className="fc-label">Rent Agreement · Review</div>
        <div className="fc-title">Sent via WhatsApp</div>
        <div className="fc-lines">
          <div className="fc-line"></div><div className="fc-line s"></div>
        </div>
        <div className="fc-status"><div className="fc-dot" style={{ background: "var(--sage)" }}></div><span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)" }}>Awaiting 2nd party</span></div>
      </div>

      <div className="f-card fc3">
        <div className="fc-label">Vendor Contract · Complete</div>
        <div className="fc-title">e-Notarised & Sealed</div>
        <div className="fc-lines">
          <div className="fc-line"></div><div className="fc-line"></div>
        </div>
        <div className="fc-status"><div className="fc-dot" style={{ background: "var(--sage)" }}></div><span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)" }}>Cert ID: DC-2025-07842 ✓</span></div>
      </div>

      <div className="hero-eyebrow">
        <div className="eyebrow-dot"></div>
        <span className="eyebrow-text">India&apos;s First End-to-End AI Contract Platform · Zero Cost to Start</span>
      </div>

      <h1 className="hero-h1">
        Contracts drafted,<br />signed & <span className="acc">notarised</span><br />in 60 minutes.
      </h1>

      <p className="hero-sub">
        Describe your agreement in plain language. Draft Creator&apos;s AI handles drafting, WhatsApp review, OTP signing, e-stamp procurement, and notarisation — start to finish, in one platform.
      </p>

      <div className="hero-cta">
        <button className="btn-hp" onClick={() => openAuth("signup")}>Create Your First Draft →</button>
        <a href="#how-it-works" className="btn-hg">See How It Works</a>
      </div>

      <div className="hero-note">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
        No credit card required &nbsp;·&nbsp; IT Act 2000 compliant &nbsp;·&nbsp; Works pan-India &nbsp;·&nbsp; Reviewed by licensed lawyers
      </div>

      {/* Browser mockup */}
      <div className="mockup-wrap">
        <div className="browser">
          <div className="b-bar">
            <div className="b-dots"><span className="bd1"></span><span className="bd2"></span><span className="bd3"></span></div>
            <div className="b-url">app.draftcreator.in/drafts/new</div>
          </div>
          <div className="b-body">
            <div className="b-side">
              <div className="b-side-lbl">My Contracts</div>
              <div className="b-row on">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                Rent Agreement <span className="b-pill pai">AI</span>
              </div>
              <div className="b-row">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                Freelance NDA <span className="b-pill prev">Review</span>
              </div>
              <div className="b-row">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                Vendor Agreement <span className="b-pill pok">Done ✓</span>
              </div>
            </div>
            <div className="b-main">
              <div className="b-doc-title">Residential Lease Agreement — Mumbai</div>
              <div className="b-prog">
                <div className="b-step done"></div>
                <div className="b-step done"></div>
                <div className="b-step act"></div>
                <div className="b-step"></div>
                <div className="b-step"></div>
              </div>
              <div className="b-ai-badge"><span></span>AI drafting Clause 4 — Rent & Deposit Terms…</div>
              <div className="b-lines">
                <div className="b-line w100"></div>
                <div className="b-line w92"></div>
                <div className="b-line w85"></div>
                <div className="b-line w100"></div>
                <div className="b-line w70"></div>
                <div className="b-line w55"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
