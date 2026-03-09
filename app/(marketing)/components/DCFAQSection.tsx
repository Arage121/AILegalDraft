"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, SlideIn } from "./animations";

const faqs = [
  {
    q: "What is Draft Creator?",
    a: "Draft Creator is the world's first 'Execution-First' AI legal platform. It lets you move from a blank page to a fully notarized agreement in under 60 minutes — combining AI drafting, smart review, Aadhaar e-Signature, stamp duty payment, and Remote Online Notarization under one roof.",
  },
  {
    q: "How does MCA data auto-fill work?",
    a: "Simply enter a Company Identification Number (CIN), and our AI fetches the registered office address, director names, and company details directly from Ministry of Corporate Affairs government records. No manual typing — no errors.",
  },
  {
    q: "Are the e-Signatures legally valid in India?",
    a: "Yes. We use Aadhaar-linked e-Signatures which are fully recognized under the Information Technology Act 2000 and the Indian Evidence Act. Every signed document carries a tamper-proof audit trail.",
  },
  {
    q: "How does the stamp duty calculator work?",
    a: "Draft Creator maintains a real-time database of stamp duty rates for all Indian states. When you finalize a document, we automatically calculate the correct duty for your state, process the digital payment through our integrated gateway, and append a legally valid e-stamp certificate to your PDF.",
  },
  {
    q: "What is Remote Online Notarization (RON)?",
    a: "RON allows you to get your document notarized by a government-authorized Notary via a video call — from your phone or laptop. No more taking half a day off to find a Notary. Draft Creator handles scheduling and identity verification through our Video-KYC system.",
  },
  {
    q: "Is my data secure on Draft Creator?",
    a: "Absolutely. The Agreement Vault uses 256-bit AES encryption for all stored documents. Every action on a document — every edit, every signature, every stamp — is logged in a tamper-proof audit trail. We are ISO 27001 Certified and SOC2 Type II Compliant.",
  },
  {
    q: "Can I use Draft Creator for personal documents?",
    a: "Yes. Draft Creator is built for everyone, from enterprise legal teams to individual users. You can create personal documents like Name Change Affidavits, Rent Agreements, Gift Deeds, and Wills — all optimized for Indian law.",
  },
  {
    q: "How much does it cost to get started?",
    a: "Your first 2 drafts are completely free — no credit card required. Paid plans are based on the volume of documents and features required. Book a personalized demo to see how we can automate your specific industry workflow.",
  },
];

export default function DCFAQSection() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(0);

  return (
    <section className="dc-section">
      <div className="dc-container">
        <div className="dc-faq-layout">
          {/* Left side */}
          <SlideIn direction="left">
            <div>
              <h2 className="dc-section-title" style={{ textAlign: "left" }}>
                Common
                <br />
                <span className="dc-blue" style={{ fontStyle: "italic" }}>Questions</span>
              </h2>
              <p className="dc-section-subtitle" style={{ marginBottom: 32 }}>
                Everything you need to know about Draft Creator and our AI contract execution platform.
              </p>
              <a href="#contact" className="dc-btn dc-btn-outline">
                Get in Touch
              </a>
            </div>
          </SlideIn>

          {/* Right side - FAQ accordion */}
          <FadeIn delay={0.2}>
            <div>
              {faqs.map((faq, i) => (
                <div key={i} className="dc-faq-item">
                  <button
                    className={`dc-faq-question ${activeIndex === i ? "dc-active" : ""}`}
                    onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                  >
                    <span>{faq.q}</span>
                    <div className="dc-faq-toggle">
                      <motion.span
                        animate={{ rotate: activeIndex === i ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ display: "inline-block", lineHeight: 1 }}
                      >
                        +
                      </motion.span>
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {activeIndex === i && (
                      <motion.div
                        className="dc-faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      >
                        <p>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
