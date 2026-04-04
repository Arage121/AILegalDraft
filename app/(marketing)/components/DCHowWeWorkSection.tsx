export default function DCHowWeWorkSection() {
  const steps = [
    {
      num: "1",
      title: "Chat-Based AI Drafting",
      desc: "Describe your contract in plain English or Hindi. Tell the AI the parties, purpose, duration, and key terms. In under 5 minutes, a legally-structured, jurisdiction-aware contract is drafted for you — with proper recitals, operative clauses, representations, and governing law. No legal jargon required from your end.",
      tags: [
        { label: "GPT-4 Powered", cls: "tag-ink" },
        { label: "Indian Law Context", cls: "tag-ink" },
        { label: "100+ Templates", cls: "tag-ink" },
        { label: "Hindi Support", cls: "tag-sage" },
      ],
    },
    {
      num: "2",
      title: "Review via Email or WhatsApp",
      desc: "Share the draft with any party via WhatsApp message or email — no app download required on their end. They open a mobile-friendly review link, read the document, leave inline comments, request changes, or approve with a single tap. All revisions are tracked with a clean diff view so you can see exactly what changed and when.",
      tags: [
        { label: "WhatsApp Business API", cls: "tag-ink" },
        { label: "Inline Commenting", cls: "tag-ink" },
        { label: "Real-time Diff", cls: "tag-sage" },
        { label: "No App Required", cls: "tag-ink" },
      ],
    },
    {
      num: "3",
      title: "OTP-Based e-Signing",
      desc: "Once all parties agree, each person signs using a one-time password sent to their Aadhaar-linked mobile number. No physical DSC token or digital certificate required. The signing creates a tamper-proof PDF with cryptographic hash, timestamp, device ID, and IP address — a complete legal audit trail valid under Section 5 of the IT Act 2000.",
      tags: [
        { label: "Aadhaar OTP", cls: "tag-ink" },
        { label: "IT Act S.5", cls: "tag-ink" },
        { label: "Timestamped Audit", cls: "tag-sage" },
        { label: "Multi-Party", cls: "tag-ink" },
      ],
    },
    {
      num: "4",
      title: "e-Stamp Paper Procurement",
      desc: "Our system automatically calculates the correct stamp duty for your contract type and state — Maharashtra, Delhi, Karnataka, Tamil Nadu or any of 28 states. e-Stamp paper is procured through the SHCIL API, delivered to your dashboard, and pre-filled with party names and contract details. No stamp vendor visit, no court queues, no couriers.",
      tags: [
        { label: "SHCIL API", cls: "tag-ink" },
        { label: "All 28 States", cls: "tag-ink" },
        { label: "Auto Duty Calc", cls: "tag-sage" },
        { label: "Pass-through Cost", cls: "tag-ink" },
      ],
    },
    {
      num: "5",
      title: "e-Notarisation",
      desc: "For documents requiring notarisation — power of attorney, affidavits, certain property documents — our empanelled notaries conduct a short video session, verify both parties, and apply a digital notary seal. The notarised document carries a registration number valid across all Indian courts. Everything is done remotely — no physical visit to a notary office ever.",
      tags: [
        { label: "Video Notarisation", cls: "tag-ink" },
        { label: "Registration Act Valid", cls: "tag-ink" },
        { label: "Pan-India Courts", cls: "tag-sage" },
        { label: "Remote Only", cls: "tag-ink" },
      ],
    },
  ];

  return (
    <section className="sec" id="how-it-works">
      <div className="hiw-top reveal">
        <div>
          <span className="eyebrow">The 5-Step Process</span>
          <h2 className="sec-h2">From blank page to<br />sealed contract — <em>today.</em></h2>
          <p className="sec-body">Five automated steps replace weeks of back-and-forth with lawyers, couriers, and government offices. Everything happens in one dashboard.</p>
        </div>
        <div className="hiw-stats">
          <div className="stat-block"><div className="stat-num">&lt; 60 min</div><div className="stat-lbl">Average end-to-end contract completion</div></div>
          <div className="stat-block"><div className="stat-num">₹ 0</div><div className="stat-lbl">Platform fee to get started</div></div>
          <div className="stat-block"><div className="stat-num">100%</div><div className="stat-lbl">Legally enforceable under Indian law</div></div>
        </div>
      </div>

      <div className="timeline">
        {steps.map((step, i) => (
          <div className="t-row" key={i} style={{ transitionDelay: `${0.05 + i * 0.07}s` }}>
            <div className="t-num">{step.num}</div>
            <div className="t-content">
              <div className="t-title">{step.title}</div>
              <div className="t-desc">{step.desc}</div>
              <div className="t-tags">
                {step.tags.map((tag) => (
                  <span key={tag.label} className={`tag ${tag.cls}`}>{tag.label}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
