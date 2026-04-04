export default function DCProductsSection() {
  return (
    <section className="sec sec-alt" id="features">
      <div className="reveal">
        <span className="eyebrow">Everything Included</span>
        <h2 className="sec-h2">Everything a law firm offers.<br /><em>Automated.</em></h2>
      </div>
      <div className="feat-grid">
        {/* Wide card */}
        <div className="feat-card wide reveal">
          <div>
            <div className="feat-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
            <div className="feat-title">60-Minute Full Execution</div>
            <div className="feat-desc">What traditionally takes 7–14 days with a law firm — drafting, review, signing, stamping, notarisation — now happens in under an hour. We've compressed the entire legal contract lifecycle into a single automated workflow. Every step is legally valid under Indian law.</div>
            <div className="t-tags" style={{ marginTop: "18px" }}>
              <span className="tag tag-ink">Draft in 5 min</span>
              <span className="tag tag-ink">Review in 20 min</span>
              <span className="tag tag-ink">Sign in 5 min</span>
              <span className="tag tag-sage">Stamp + Notarise in 30 min</span>
            </div>
          </div>
          <div className="live-box">
            <div className="live-lbl">Live Contract Timeline</div>
            <div className="live-item done">
              <div className="live-item-l">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>
                AI Draft Generated
              </div>
              <div className="live-item-t">03:20</div>
            </div>
            <div className="live-item done">
              <div className="live-item-l">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>
                WhatsApp Sent & Approved
              </div>
              <div className="live-item-t">22:45</div>
            </div>
            <div className="live-item">
              <div className="live-item-l">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                OTP Signing in progress…
              </div>
              <div className="live-item-t">Now</div>
            </div>
            <div className="live-item" style={{ opacity: 0.4 }}>
              <div className="live-item-l">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 14l6-6"/></svg>
                e-Stamp Procurement
              </div>
              <div className="live-item-t">—</div>
            </div>
            <div className="live-item" style={{ opacity: 0.4 }}>
              <div className="live-item-l">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745"/></svg>
                e-Notarisation
              </div>
              <div className="live-item-t">—</div>
            </div>
            <div className="live-bar"><div className="live-fill"></div></div>
          </div>
        </div>

        {/* Regular cards */}
        <div className="feat-card reveal">
          <div className="feat-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg></div>
          <div className="feat-title">100+ Legal Templates</div>
          <div className="feat-desc">Rent agreements, NDAs, freelance contracts, employment offers, shareholder agreements, vendor contracts, power of attorney — drafted by licensed lawyers, customised by AI for your specific situation, state, and parties.</div>
        </div>

        <div className="feat-card reveal">
          <div className="feat-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg></div>
          <div className="feat-title">Encrypted Contract Vault</div>
          <div className="feat-desc">All signed contracts stored in an AES-256 encrypted vault. Set expiry reminders, renewal alerts, and access-controlled sharing. Every document is versioned with a complete modification history and downloadable completion certificate.</div>
        </div>

        <div className="feat-card reveal">
          <div className="feat-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></div>
          <div className="feat-title">Renewal & Expiry Alerts</div>
          <div className="feat-desc">Never let a contract lapse unexpectedly. Automated reminders sent 30, 15, and 7 days before expiry. One-click renewal re-drafts the agreement with updated dates and sends it for re-signing immediately via WhatsApp.</div>
        </div>

        <div className="feat-card reveal">
          <div className="feat-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg></div>
          <div className="feat-title">Developer API</div>
          <div className="feat-desc">Integrate Draft Creator into your own product via REST API. Auto-generate contracts at deal close, trigger signing flows from your CRM, and receive webhook notifications for every milestone — draft, review, sign, stamp, and notarise.</div>
        </div>
      </div>
    </section>
  );
}
