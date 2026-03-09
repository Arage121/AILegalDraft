"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

const testimonials = [
  {
    label: "Closed 3x Faster",
    quote:
      "Before Draft Creator, getting an NDA signed took us 5–7 days. Now my team drafts, reviews, and gets it counter-signed in under an hour. The MCA auto-fill alone saves us 2 hours per enterprise deal.",
    author: "Priya Kapoor",
    role: "Head of Legal, Series B Startup, Bengaluru",
  },
  {
    label: "Game-Changer for HR",
    quote:
      "We onboard 50+ contractors a month. Draft Creator's freelancer agreement templates and Aadhaar e-Sign cut our HR team's paperwork time by 80%. The renewal alerts ensure we never miss an expiring contract.",
    author: "Rahul Mehra",
    role: "VP People, Gurugram-based SaaS Company",
  },
  {
    label: "Finally, End-to-End",
    quote:
      "I was tired of drafting in Word, printing for stamp, then finding a Notary. Draft Creator is the first platform that handles all three. The stamp duty calculator alone is worth it — no more guessing state-wise rates.",
    author: "Adv. Sneha Iyer",
    role: "Corporate Attorney, Mumbai",
  },
];

export default function DCTestimonialsSection() {
  return (
    <section className="dc-section">
      <div className="dc-container">
        <FadeIn>
          <div style={{ marginBottom: 56 }}>
            <h2 className="dc-section-title" style={{ textAlign: "left" }}>
              Real Impact,
              <br />
              Real Endorsements
            </h2>
            <p className="dc-section-subtitle">
              See what our clients have achieved. Speed, accuracy, and peace of mind — on every agreement.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer stagger={0.12} className="dc-grid-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.author}>
              <div className="dc-testimonial-card" style={{ height: "100%" }}>
                <div className="dc-testimonial-label">{t.label}</div>
                <p className="dc-testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="dc-testimonial-divider" />
                <div className="dc-testimonial-author">{t.author}</div>
                <div className="dc-testimonial-role">{t.role}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
