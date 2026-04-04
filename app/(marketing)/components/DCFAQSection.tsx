"use client";
import { useState, useRef } from "react";

const faqs = [
  {
    q: "Are contracts from Draft Creator legally valid in India?",
    a: "Yes. Every contract generated on Draft Creator is legally valid under Indian law. OTP-based e-signatures comply with Section 5 of the IT Act 2000 (electronically signed documents are equivalent to physically signed ones). Electronic records are admissible as court evidence under Section 65B of the Indian Evidence Act. e-Stamp paper procured via SHCIL is legally equivalent to physical stamp paper. All templates are drafted by licensed Indian lawyers and reviewed for compliance before going live.",
  },
  {
    q: "Do I need to visit a government office, notary, or stamp vendor?",
    a: "No. The entire process is 100% digital and remote. e-Stamp paper is procured via the SHCIL API and delivered electronically to your dashboard — no stamp vendor visit required. e-Notarisation is done via a short video session with an empanelled notary — no physical visit required. All parties can review and sign from their mobile phone, anywhere in India.",
  },
  {
    q: "What types of contracts can I create?",
    a: "Draft Creator supports 100+ contract types across rental & property, employment & HR, freelance & services, business & startups, and legal & personal categories. This includes residential and commercial lease agreements, NDAs, founders agreements, shareholder agreements, service agreements, employment contracts, power of attorney, affidavits, loan agreements, and much more. All templates are state-specific and compliant with applicable Indian law.",
  },
  {
    q: "How does the WhatsApp review and signing work?",
    a: "Once you create a draft, you can share it with the other party via WhatsApp or email — they don't need to download any app. They receive a mobile-friendly review link, can read the document, leave inline comments, request clause changes, or approve it with a single tap. Once approved, they receive an OTP on their Aadhaar-linked mobile number to electronically sign. The entire flow works on any smartphone browser.",
  },
  {
    q: "How much does it cost?",
    a: "Creating an account and generating draft contracts is free. You pay only when you initiate execution — e-signing, e-stamping, or e-notarisation. Stamp duty is passed through at actual cost (no markup). e-Signing fees start at ₹99 per document. e-Notarisation is priced based on document type. There are no hidden platform fees or monthly subscriptions for standard usage.",
  },
  {
    q: "Is my data and document secure?",
    a: "Yes. All contracts are stored in an AES-256 encrypted vault. Documents in transit use TLS 1.3 encryption. We never share your contracts or party details with third parties. Access is role-controlled — only parties you explicitly add can see a document. You can generate a signed completion certificate for any executed contract at any time, which includes a cryptographic hash for tamper verification.",
  },
];

function FAQItem({ faq, index, openIndex, setOpenIndex }: {
  faq: { q: string; a: string };
  index: number;
  openIndex: number | null;
  setOpenIndex: (i: number | null) => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const isOpen = openIndex === index;

  const toggle = () => setOpenIndex(isOpen ? null : index);

  return (
    <div className={`faq-item${isOpen ? " open" : ""}`}>
      <div className="faq-q" onClick={toggle}>
        <span className="faq-q-text">{faq.q}</span>
        <div className="faq-ico">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </div>
      <div
        ref={contentRef}
        className="faq-panel"
        style={{
          maxHeight: isOpen ? (contentRef.current?.scrollHeight ?? 600) + "px" : "0px",
          opacity: isOpen ? 1 : 0,
          overflow: "hidden",
          transition: "max-height 0.42s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease",
        }}
      >
        <div className="faq-a">{faq.a}</div>
      </div>
    </div>
  );
}

export default function DCFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="sec sec-alt">
      <div className="faq-inner">
        <div className="reveal">
          <span className="eyebrow">FAQ</span>
          <h2 className="sec-h2">Questions we<br />get <em>a lot.</em></h2>
          <p className="sec-body" style={{ marginTop: "18px" }}>
            Still have questions? Chat with us on WhatsApp — we respond within 2 hours on business days.
          </p>
        </div>
        <div className="faq-list reveal">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              openIndex={openIndex}
              setOpenIndex={setOpenIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
