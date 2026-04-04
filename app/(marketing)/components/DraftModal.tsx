"use client";
import { useState } from "react";

interface DraftModalProps {
  open: boolean;
  onClose: () => void;
}

const contractTypes = [
  { icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6", label: "Rent Agreement", desc: "Residential or commercial lease" },
  { icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", label: "Freelance NDA", desc: "Non-disclosure & service agreement" },
  { icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", label: "Employment Letter", desc: "Offer letter or employment agreement" },
  { icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", label: "Vendor Contract", desc: "Supplier or B2B service agreement" },
  { icon: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2", label: "Founders Agreement", desc: "SHA, Co-founder or partnership deed" },
  { icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z", label: "Power of Attorney", desc: "General or specific PoA document" },
];

export default function DraftModal({ open, onClose }: DraftModalProps) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div id="draft-overlay" className={open ? "open" : ""} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div id="draft-modal-box">
        <button className="modal-x" onClick={onClose} aria-label="Close">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
        <div className="draft-modal-head">
          <span className="draft-modal-eyebrow">New Draft</span>
          <div className="draft-modal-title">What type of contract?</div>
          <div className="draft-modal-sub">Select a type or describe your situation — our AI will handle the rest.</div>
        </div>
        <div className="draft-type-grid">
          {contractTypes.map((ct, i) => (
            <button
              key={ct.label}
              className={`draft-type-btn${selected === i ? " selected" : ""}`}
              onClick={() => setSelected(i)}
            >
              <div className="draft-type-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d={ct.icon}/></svg>
              </div>
              <span className="draft-type-label">{ct.label}</span>
              <span className="draft-type-desc">{ct.desc}</span>
            </button>
          ))}
        </div>
        <div className="draft-desc-field">
          <label>Or describe your situation in plain language</label>
          <textarea placeholder="e.g. I need a rent agreement for my 2BHK flat in Pune. Monthly rent is ₹25,000. Tenant is moving in on 1st Feb for 11 months. Security deposit is 2 months rent..." />
        </div>
        <button className="btn-submit" style={{ marginTop: 0 }}>
          Generate Draft with AI →
        </button>
      </div>
    </div>
  );
}
