export default function DCCommitmentSection() {
  const badges = [
    {
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      title: "IT Act 2000 — S.5",
      desc: "Electronic signatures legally equivalent to physical signatures in India",
    },
    {
      icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
      title: "Indian Evidence Act — S.65B",
      desc: "Electronic records admissible as court evidence",
    },
    {
      icon: "M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z",
      title: "Indian Stamp Act — e-SHCIL",
      desc: "Digital stamp paper legally equivalent to physical stamp paper",
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Registration Act — Section 17",
      desc: "e-Notarisation valid across all Indian courts and jurisdictions",
    },
  ];

  return (
    <section className="sec" id="compliance">
      <div className="comp-inner">
        <div className="reveal">
          <span className="eyebrow">Legal Validity</span>
          <h2 className="sec-h2">Not just digital —<br /><em>legally bulletproof.</em></h2>
          <p className="sec-body">Every contract generated and executed on Draft Creator is valid under Indian law. We've built our workflows to comply with every relevant statute, so you never have to second-guess whether your document will hold up in court.</p>
        </div>
        <div className="comp-badges reveal">
          {badges.map((badge) => (
            <div className="comp-badge" key={badge.title}>
              <div className="comp-badge-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d={badge.icon}/></svg>
              </div>
              <div className="comp-badge-title">{badge.title}</div>
              <div className="comp-badge-desc">{badge.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
