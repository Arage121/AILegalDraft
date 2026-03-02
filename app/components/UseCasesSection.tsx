"use client";

import { FadeIn, StaggerContainer, StaggerItem, HoverCard } from "./animations";

export default function UseCasesSection() {
  const categories = [
    {
      icon: "🏠",
      title: "Property & Home",
      items: [
        "Rent & Lease Agreements",
        "Sale Deed & Conveyance",
        "Power of Attorney",
        "Leave & License",
        "Property Gift Deed",
      ],
    },
    {
      icon: "📋",
      title: "Affidavits & Personal",
      items: [
        "Name Change Affidavit",
        "Address Proof Affidavit",
        "Income Declaration",
        "Identity Verification",
        "Court Submission Affidavit",
      ],
    },
    {
      icon: "💼",
      title: "Work & Money",
      items: [
        "Employment Contracts",
        "NDA & Confidentiality",
        "Freelance Agreements",
        "Loan Agreements",
        "Invoice & Payment Terms",
      ],
    },
    {
      icon: "⚖️",
      title: "Family & Legal Rights",
      items: [
        "Will & Testament",
        "Partnership Deed",
        "Divorce Settlement",
        "Child Custody Agreement",
        "Succession Certificate",
      ],
    },
  ];

  return (
    <section className="section" id="use-cases">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <FadeIn>
            <div className="section-label">Use Cases</div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="section-title" style={{ maxWidth: 560, margin: "0 auto 16px" }}>
              The Easiest Way to Get Your Legal Papers&nbsp;Done
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Whether you&#39;re a business, startup, or individual — Draft Creator covers
              every agreement category relevant to Indian law.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer
          stagger={0.1}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          {categories.map((cat) => (
            <StaggerItem key={cat.title}>
              <HoverCard className="card" style={{ height: "100%", padding: "32px 28px" }}>
                <div className="icon-box">{cat.icon}</div>
                <h3
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    marginBottom: 18,
                    color: "var(--color-text)",
                  }}
                >
                  {cat.title}
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 11,
                  }}
                >
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        fontSize: 14,
                        color: "var(--color-text-secondary)",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        lineHeight: 1.5,
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "var(--color-primary)",
                          flexShrink: 0,
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
