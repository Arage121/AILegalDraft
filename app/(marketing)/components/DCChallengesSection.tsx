export default function DCChallengesSection() {
  const cases = [
    {
      icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
      title: "Rental & Housing",
      items: ["Residential lease agreements", "Commercial property leases", "Leave & licence agreements", "PG & hostel agreements", "Tenant eviction notices"],
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Business & Startups",
      items: ["Founders agreements", "Term sheets & SHA", "Vendor & supplier contracts", "IP assignment agreements", "ESOP letters"],
    },
    {
      icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Freelancers & Creators",
      items: ["Service level agreements", "NDAs & confidentiality", "Retainer contracts", "Content licensing deeds", "Project scoping docs"],
    },
    {
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
      title: "HR & Employment",
      items: ["Offer letters", "Employment agreements", "Non-compete clauses", "Appraisal letters", "Full & final settlements"],
    },
  ];

  return (
    <section className="sec">
      <div className="reveal">
        <span className="eyebrow">Use Cases</span>
        <h2 className="sec-h2">The contracts people make<br />most — <em>simplified.</em></h2>
      </div>
      <div className="uc-grid">
        {cases.map((uc) => (
          <div className="uc-card reveal" key={uc.title}>
            <div className="uc-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d={uc.icon}/></svg>
            </div>
            <div className="uc-title">{uc.title}</div>
            <ul className="uc-list">
              {uc.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
