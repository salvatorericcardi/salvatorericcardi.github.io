"use client";

import Link from "next/link";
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
          <nav className="nav" aria-label={locale === "it" ? "Navigazione principale" : "Main navigation"}>
            <Link href="/hospitality-booking-core-docs">
              {c.common.docsNavLabel}
            </Link>
            <LanguageSwitcher />
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="badge">{h.heroBadge}</p>
              <h1>{h.heroTitle}</h1>
              <p className="hero-lead">
                <strong>{c.brandName}</strong>
                {h.heroLeadBefore}
                {h.heroLeadAfter}
              </p>
              <div className="hero-actions">
                <Link
                  href="/hospitality-booking-core-docs"
                  className="btn btn-primary"
                >
                  {h.openDocsCta}
                </Link>
                <a href="#funzionalita" className="btn btn-secondary">
                  {h.exploreFeaturesCta}
                </a>
              </div>
            </div>

            <aside
              className="hero-panel"
              aria-label={locale === "it" ? "Perché sceglierlo sul tuo sito" : "Why choose it for your site"}
            >
              <p className="panel-label">{h.panelLabel}</p>
              <ul className="arch-list">
                {h.panelItems.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section id="funzionalita" className="section">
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
          </div>
        </section>

        <section id="strutture" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{h.scenariosEyebrow}</p>
              <h2>{h.scenariosTitle}</h2>
              <p>{h.scenariosSubtitle}</p>
            </div>

            <div className="cards-grid">
              {h.scenarios.map((item) => (
                <article key={item.title} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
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
