export default function DCAboutSection() {
  return (
    <section className="sec" id="about">
      <div className="reveal">
        <span className="eyebrow">About Draft Creator</span>
        <h2 className="sec-h2">Built by lawyers and engineers<br />for <em>everyone else.</em></h2>
      </div>
      <div className="about-grid">
        <div className="about-left reveal">
          <p>Draft Creator was born from a simple frustration: legal contracts in India are too slow, too expensive, and too inaccessible for most people who need them.</p>
          <p>We built an end-to-end platform that compresses what traditionally takes 7–14 days and ₹5,000–₹50,000 into a single automated workflow that completes in under 60 minutes — at a fraction of the cost.</p>
          <p>Every contract generated on Draft Creator is reviewed by licensed Indian lawyers before deployment. Our AI is trained on thousands of Indian legal documents, judgment citations, and statute references — not generic templates from US or UK law.</p>
          <p>We believe legal protection should be a fundamental right, not a privilege reserved for those who can afford expensive advocates and stamp vendors. That&apos;s why getting started is free.</p>
        </div>
        <div className="founder-cards reveal">
          <div className="founder-card">
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div className="founder-av">S</div>
              <div>
                <div className="founder-name">Sourav Mehta</div>
                <div className="founder-role">Co-Founder & CEO</div>
              </div>
            </div>
            <div className="founder-info">
              <div className="founder-tags">
                <span className="tag tag-ink">ACS, ICSI</span>
                <span className="tag tag-ink">Corporate Law</span>
                <span className="tag tag-sage">LegalTech</span>
              </div>
              <div className="founder-bio">Company Secretary and corporate lawyer with 8+ years drafting contracts for startups and SMEs. Frustrated by the inefficiency of traditional legal processes, he set out to automate what could be automated — without compromising legal validity.</div>
              <a href="#" className="founder-link" style={{ marginTop: "12px" }}>View on LinkedIn →</a>
            </div>
          </div>
          <div className="founder-card">
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div className="founder-av">N</div>
              <div>
                <div className="founder-name">Neha Sharma</div>
                <div className="founder-role">Co-Founder & CTO</div>
              </div>
            </div>
            <div className="founder-info">
              <div className="founder-tags">
                <span className="tag tag-ink">CS — IIT Delhi</span>
                <span className="tag tag-ink">AI/ML</span>
                <span className="tag tag-sage">LegalTech</span>
              </div>
              <div className="founder-bio">Former ML engineer at a Big 4 consulting firm, specialising in NLP and document understanding. Built the AI drafting engine that powers Draft Creator, trained specifically on Indian legal language, jurisdiction-specific clauses, and statute compliance checks.</div>
              <a href="#" className="founder-link" style={{ marginTop: "12px" }}>View on LinkedIn →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
