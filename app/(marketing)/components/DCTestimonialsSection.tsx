export default function DCTestimonialsSection() {
  const testimonials = [
    {
      av: "P",
      name: "Priya Sharma",
      role: "Landlord, Pune",
      quote: "I used to spend ₹3,000–₹5,000 on a lawyer every time I needed a rent agreement. With Draft Creator, I got a fully stamped and e-signed agreement for my new tenant in 45 minutes, at a fraction of the cost. The whole WhatsApp review flow is genius.",
    },
    {
      av: "R",
      name: "Rohan Mehta",
      role: "Founder, SaaS Startup · Bengaluru",
      quote: "We signed our first vendor contract and co-founder agreement using Draft Creator before we even had an office. The AI got the SHA clause structure right without us telling it much. Our investors were actually impressed with the documentation quality.",
    },
    {
      av: "A",
      name: "Ananya Krishnan",
      role: "Freelance UX Designer · Remote",
      quote: "Every client gets a signed NDA and service agreement before I start work. Before, I'd just wing it or use random Word templates. Now I send a WhatsApp link and it's done in minutes. I've stopped getting scope-creep arguments.",
    },
    {
      av: "V",
      name: "Vikram Joshi",
      role: "CA & Legal Consultant · Mumbai",
      quote: "I white-label Draft Creator for my smaller clients. The AI drafts are surprisingly accurate for standard agreements — rent, vendor, employment. I just review and sign off. It's tripled the number of engagements I can handle without hiring associates.",
    },
    {
      av: "M",
      name: "Meera Nair",
      role: "Real Estate Broker · Kochi",
      quote: "Generating separate rent agreements for each property used to take a full day with my old process. Now I do 15–20 per day. The auto stamp duty calculation for Kerala is accurate. SHCIL integration actually works. I'm genuinely shocked.",
    },
    {
      av: "S",
      name: "Siddharth Rao",
      role: "HR Director · EdTech Platform · Hyderabad",
      quote: "We integrated the API into our onboarding flow. When a new instructor joins, their contract is auto-generated, sent on WhatsApp, and OTP-signed — all before their first session. We went from 4-day onboarding to 2 hours. No legal team involvement.",
    },
  ];

  return (
    <section className="sec">
      <div className="reveal">
        <span className="eyebrow">What People Say</span>
        <h2 className="sec-h2">Trusted by thousands<br />across <em>India.</em></h2>
      </div>
      <div className="testi-grid">
        {testimonials.map((t) => (
          <div className="testi-card reveal" key={t.name}>
            <div className="testi-stars">
              {[1,2,3,4,5].map((s) => <span key={s}>★</span>)}
            </div>
            <div className="testi-quote">&ldquo;{t.quote}&rdquo;</div>
            <div className="testi-author">
              <div className="testi-av">{t.av}</div>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
