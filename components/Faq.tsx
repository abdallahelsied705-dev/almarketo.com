"use client";
import { useState } from "react";
import { site } from "@/lib/site";
const items = [
  {"q": "💡</span> Got Questions?\n        </div>\n        <h2 class=\"almarketo-faq-title\">Frequently Asked <span>Questions</span></h2>\n        <p class=\"almarketo-faq-desc\">Everything you need to know about our elite digital solutions, workflows, and high-performance engineering framework.</p>\n      </div>\n\n      <!-- FAQ Accordion List -->\n      <div class=\"almarketo-faq-list\">\n        \n        <div class=\"almarketo-faq-item active\">\n          <button class=\"almarketo-faq-question\">\n            <span>What makes Almarketo's digital architecture different?", "a": "We combine elite design precision with hyper-optimized custom front-end frameworks. Every component is engineered from scratch for absolute speed, high conversion rates, and immaculate responsiveness across all devices."},
  {"q": "How does the project onboarding process work?", "a": "We skip complex, sluggish forms. You connect directly with our lead developers and strategists via email or a direct consultation call to map out your goals, milestones, and tech infrastructure requirements instantly."},
  {"q": "What platforms and technologies do you support?", "a": "We specialize in custom web applications, high-end Shopify e-commerce custom sections (Liquid/Tailwind), WordPress optimizations, and bespoke UI/UX architecture designed to scale ambitious brands seamlessly."},
  {"q": "Do you provide ongoing maintenance and performance updates?", "a": "Yes. We build automated systems and offer 24/7 technical oversight to ensure your digital assets remain lightning-fast, secure, and fully aligned with evolving industry standards."}
];
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="almarketo-faq-section">
      <div className="almarketo-faq-glow" /><div className="almarketo-faq-glow-2" />
      <div className="almarketo-faq-container">
        <div className="almarketo-faq-header">
          <div className="almarketo-faq-badge"><span>💡</span> Got Questions?</div>
          <h2 className="almarketo-faq-title">Frequently Asked <span>Questions</span></h2>
          <p className="almarketo-faq-desc">Everything you need to know about our elite digital solutions, workflows, and high-performance engineering framework.</p>
        </div>
        <div className="almarketo-faq-list">
          {items.map((it, n) => (
            <div key={n} className={"almarketo-faq-item" + (open === n ? " active" : "")}>
              <button className="almarketo-faq-question" aria-expanded={open === n} onClick={() => setOpen(open === n ? null : n)}>
                <span>{it.q}</span>
                <div className="almarketo-faq-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg></div>
              </button>
              <div className="almarketo-faq-answer"><p>{it.a}</p></div>
            </div>
          ))}
        </div>
        <div className="almarketo-faq-footer-box">
          <h3>Still Have Questions?</h3>
          <p>Can&apos;t find the answer you&apos;re looking for? Reach out directly to our team for a fast, tailored response.</p>
          <a href={"mailto:" + site.email} className="almarketo-faq-email-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
