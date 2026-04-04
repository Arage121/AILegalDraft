"use client";
import { useModal } from "./ModalContext";

export default function DCCTA() {
  const { openAuth } = useModal();
  return (
    <section className="cta-sec">
      <div className="cta-inner">
        <h2 className="cta-h2">Your next contract,<br /><em>done in 60 minutes.</em></h2>
        <p className="cta-sub">Start free. No credit card. No lawyer required.<br />India&apos;s most complete contract platform, available now.</p>
        <div className="cta-btns">
          <button className="btn-cta-dark" onClick={() => openAuth("signup")}>Create Your First Draft →</button>
          <button className="btn-cta-out" onClick={() => openAuth("signin")}>Sign In</button>
        </div>
        <div className="cta-note">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
          IT Act 2000 compliant · Aadhaar OTP signing · SHCIL e-Stamp · Pan-India courts
        </div>
      </div>
    </section>
  );
}
