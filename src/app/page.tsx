"use client";

import Link from "next/link";
import { GuestFlowSimulator } from "@/components/GuestFlowSimulator";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLocale } from "@/i18n/LocaleProvider";
import { CONTENT } from "@/i18n/translations";

export default function HomePage() {
  const { locale } = useLocale();
  const c = CONTENT[locale];
  const h = c.home;

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand">
            {c.brandName}
          </a>
          <nav
            className="nav"
            aria-label={
              locale === "it" ? "Navigazione principale" : "Main navigation"
            }
          >
            <a href="#demo-live" className="nav-anchor">
              {h.navLinks.demo}
            </a>
            <a href="#come-funziona" className="nav-anchor">
              {h.navLinks.flow}
            </a>
            <a href="#vantaggi" className="nav-anchor">
              {h.navLinks.features}
            </a>
            <a href="#faq" className="nav-anchor">
              {h.navLinks.faq}
            </a>
            <Link href="/hospitality-booking-core-docs" className="nav-docs">
              {c.common.docsNavLabel}
            </Link>
            <LanguageSwitcher />
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero sales-hero">
          <div className="container">
            <div className="sales-hero-top">
              <p className="badge">{h.heroBadge}</p>
              <h1>{h.heroTitle}</h1>
              <p className="hero-lead sales-lead">{h.heroLead}</p>
              <div className="hero-actions sales-actions">
                <a href="#demo-live" className="btn btn-primary">
                  {h.primaryCta}
                </a>
                <Link
                  href="/hospitality-booking-core-docs"
                  className="btn btn-secondary"
                >
                  {h.secondaryCta}
                </Link>
              </div>
            </div>

            <div className="proof-strip">
              {h.proofItems.map((item) => (
                <div key={item.label} className="proof-item">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="demo-live" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{h.demoEyebrow}</p>
              <h2>{h.demoTitle}</h2>
              <p>{h.demoSubtitle}</p>
            </div>

            <GuestFlowSimulator />
          </div>
        </section>

        <section id="come-funziona" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{h.flowEyebrow}</p>
              <h2>{h.flowTitle}</h2>
              <p>{h.flowSubtitle}</p>
            </div>

            <ol className="timeline-grid">
              {h.timelineSteps.map((step) => (
                <li key={step.number} className="timeline-card">
                  <div className="timeline-head">
                    <span className="timeline-num">{step.number}</span>
                    <span className="badge">{step.badge}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="vantaggi" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{h.featuresEyebrow}</p>
              <h2>{h.featuresTitle}</h2>
              <p>{h.featuresSubtitle}</p>
            </div>

            <div className="cards-grid">
              {h.keyFeatures.map((item) => (
                <article key={item.title} className="card">
                  <p className="badge">{item.badge}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <div className="cta-banner">
              <div>
                <h3>{h.ctaBannerTitle}</h3>
                <p>{h.ctaBannerSubtitle}</p>
              </div>
              <Link
                href="/hospitality-booking-core-docs"
                className="btn btn-primary"
              >
                {h.ctaBannerButton}
              </Link>
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{h.faqEyebrow}</p>
              <h2>{h.faqTitle}</h2>
              <p>{h.faqSubtitle}</p>
            </div>

            <div className="faq-list">
              {h.faqs.map((item) => (
                <details key={item.question} className="faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>{c.brandName}</span>
          <a href="#top" className="btn btn-secondary btn-sm">
            {c.common.backToTop}
          </a>
        </div>
      </footer>
    </div>
  );
}
