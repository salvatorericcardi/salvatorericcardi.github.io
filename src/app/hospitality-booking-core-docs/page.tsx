"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLocale } from "@/i18n/LocaleProvider";
import { CONTENT, CSS_SNIPPET, PLACEHOLDERS_LIST } from "@/i18n/translations";

export default function DocsPage() {
  const { locale } = useLocale();
  const c = CONTENT[locale];
  const d = c.docs;

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <Link href="/" className="brand">
            {c.brandName}
          </Link>
          <nav
            className="nav"
            aria-label={locale === "it" ? "Navigazione manuale d'uso" : "User manual navigation"}
          >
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
              <p className="badge">{d.heroBadge}</p>
              <h1>{d.heroTitle}</h1>
              <p className="hero-lead">{d.heroLead}</p>
              <div className="hero-actions">
                <a href="#flussi-operativi" className="btn btn-primary">
                  {d.workflowsCta}
                </a>
                <Link href="/" className="btn btn-secondary">
                  {c.common.backToHome}
                </Link>
              </div>
            </div>

            <aside
              className="hero-panel"
              aria-label={locale === "it" ? "Indice del manuale" : "Manual table of contents"}
            >
              <p className="panel-label">{d.panelLabel}</p>
              <ul className="arch-list">
                {d.indexItems.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section id="avvio-rapido" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{d.setupEyebrow}</p>
              <h2>{d.setupTitle}</h2>
              <p>{d.setupSubtitle}</p>
            </div>

            <div className="cards-grid">
              {d.setupSteps.map((item) => (
                <article key={item.step} className="card">
                  <p className="badge">
                    {locale === "it" ? `Passaggio ${item.step}` : `Step ${item.step}`}
                  </p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="flussi-operativi" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{d.workflowsEyebrow}</p>
              <h2>{d.workflowsTitle}</h2>
              <p>{d.workflowsSubtitle}</p>
            </div>

            <div className="flow-list">
              {d.workflows.map((flow) => (
                <article key={flow.title} className="card flow-card">
                  <p className="badge">{flow.badge}</p>
                  <h3>{flow.title}</h3>
                  <ol className="step-list">
                    {flow.steps.map((stepText) => (
                      <li key={stepText}>{stepText}</li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="blocchi-shortcode" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{d.toolsEyebrow}</p>
              <h2>{d.toolsTitle}</h2>
              <p>
                {d.toolsSubtitlePrefix}
                <strong>{d.toolsSubtitleBlockName}</strong>
                {d.toolsSubtitleSuffix}
              </p>
            </div>

            <div className="cards-grid">
              {d.toolsReference.map((tool) => (
                <article key={tool.name} className="card">
                  <h3>
                    <code>{tool.name}</code>
                  </h3>
                  <p>{tool.usage}</p>
                  <ul className="option-list">
                    {tool.attributes.map((attr) => (
                      <li key={attr.key}>
                        <code>{attr.key}</code>
                        <span>{attr.desc}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="personalizzazione" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{d.customEyebrow}</p>
              <h2>{d.customTitle}</h2>
              <p>
                {d.customSubtitlePrefix}
                <strong>{d.customSubtitleSettings}</strong>
                {d.customSubtitleSuffix}
              </p>
            </div>

            <div className="card" style={{ marginBottom: "1.5rem" }}>
              <p className="panel-label">{d.placeholdersLabel}</p>
              <p style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {PLACEHOLDERS_LIST.map((token) => (
                  <code key={token}>{token}</code>
                ))}
              </p>
            </div>

            <div className="card">
              <p className="panel-label">
                {d.cssLabelPrefix}
                <strong>{d.cssLabelPath}</strong>
              </p>
              <pre className="pre-box">
                <code>{CSS_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>{d.footerLabel}</span>
          <a href="#top" className="btn btn-secondary btn-sm">
            {c.common.backToTop}
          </a>
        </div>
      </footer>
    </div>
  );
}
