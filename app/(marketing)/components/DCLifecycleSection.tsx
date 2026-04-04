export default function DCLifecycleSection() {
  const cards = [
    {
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
      title: "Individuals & Families",
      desc: "Tenant or landlord, buyer or seller — protect your interests with proper contracts without needing to hire a lawyer for every transaction. Get legally valid agreements in minutes, not weeks.",
    },
    {
      icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Freelancers & Agencies",
      desc: "Stop working without signed contracts. Send your service agreement via WhatsApp for every new client and get it OTP-signed before any project starts — in under 10 minutes.",
    },
    {
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      title: "Startups & SMEs",
      desc: "Close deals faster, onboard vendors securely, and protect your IP — without a full-time legal team. Integrate our API into your CRM to auto-generate contracts at deal close.",
    },
    {
      icon: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2",
      title: "Law Firms & CAs",
      desc: "Handle 10× the volume with AI-assisted first drafts. White-label the platform for your clients, manage all contracts from a single dashboard, and automate stamp duty procurement state-wise.",
    },
    {
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
      title: "Real Estate & Brokers",
      desc: "Generate rent agreements and sale deeds for every property transaction. Auto-procure the right stamp paper per state. Built for high-volume brokers and property managers.",
    },
    {
      icon: "M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z",
      title: "EdTech & HR Platforms",
      desc: "Embed contract generation into your onboarding flows. Internship letters, course agreements, and T&Cs — auto-generated and signed via API without leaving your application.",
    },
  ];

  return (
    <section className="sec sec-alt" id="who">
      <div className="reveal">
        <span className="eyebrow">Built For</span>
        <h2 className="sec-h2">Used by individuals, firms,<br />and <em>everyone in between.</em></h2>
      </div>
      <div className="who-grid">
        {cards.map((card) => (
          <div className="who-card reveal" key={card.title}>
            <div className="who-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d={card.icon}/></svg>
            </div>
            <div className="who-title">{card.title}</div>
            <div className="who-desc">{card.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
