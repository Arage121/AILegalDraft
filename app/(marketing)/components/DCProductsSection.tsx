"use client";

/* eslint-disable @next/next/no-img-element */
import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

const categories = [
  {
    title: "Property & Home",
    desc: "Residential Rent Agreements, Commercial Lease, Leave & License, Maintenance & Property Sale drafts.",
    items: ["Residential Rent Agreement", "Commercial Lease Agreement", "Leave & License Agreement"],
    featured: false,
  },
  {
    title: "Smart AI Agreement Maker",
    desc: "Enter a Company CIN and our AI fetches registered office and director details directly from MCA government records.",
    items: ["10,000+ Legal Templates", "Dynamic Clause Logic", "Auto-Fill Precision"],
    featured: true,
  },
  {
    title: "Affidavits & Personal",
    desc: "Name Change, Address Proof, Gap Certificates, Self-Declarations and Anti-Ragging Affidavits — fast.",
    items: ["Name Change Affidavit", "Address Proof Affidavit", "Anti-Ragging Affidavit"],
    featured: false,
  },
];

export default function DCProductsSection() {
  return (
    <section id="products" className="dc-section">
      <div className="dc-container">
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="dc-section-label">ALL YOUR LEGAL PAPERS DONE</div>
            <h2 className="dc-section-title">The Easiest Way to Get Your Legal Papers Done</h2>
            <p className="dc-section-subtitle" style={{ margin: "0 auto" }}>
              No more running to the court or hunting for stamp paper vendors. Handle everything from your phone.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer stagger={0.12} className="dc-grid-3">
          {categories.map((p) => (
            <StaggerItem key={p.title}>
              <div className={`dc-product-card ${p.featured ? "dc-featured" : ""}`} style={{ height: "100%" }}>
                <div className="dc-product-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                </div>
                <h3>{p.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.7 }}>{p.desc}</p>
                <ul className="dc-product-list">
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Product images row */}
        <FadeIn delay={0.3}>
          <div className="dc-product-images">
            <div className="dc-product-img">
              <img src="/marketing/draftcreator/product-drafting.png" alt="AI contract drafting interface" />
            </div>
            <div className="dc-product-img">
              <img src="/marketing/draftcreator/product-signing.png" alt="Digital signing with Aadhaar" />
            </div>
            <div className="dc-product-img">
              <img src="/marketing/draftcreator/product-stamp.png" alt="Stamp duty payment" />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
