import Link from "next/link";

const features = [
  {
    title: "Modello dati su misura per l'accoglienza",
    description:
      "Custom Post Type hcore_room e hcore_booking con tassonomie per tipologie e dotazioni, stati prenotazione (in attesa, confermata, annullata, completata) e metadati tipizzati.",
  },
  {
    title: "Motore di disponibilità notturna",
    description:
      "Tabella dedicata {$wpdb->prefix}hcore_availability indicizzata per notte, gestione di più unità identiche, soggiorni minimi, ricerca disponibilità e blocco/rilascio automatico.",
  },
  {
    title: "Frontend integrabile e stili personalizzabili",
    description:
      "Form di ricerca disponibilità e modulo prenotazione con precompilazione parametri, messaggi di esito/errore e custom properties CSS (--hcore-*), documentati nel manuale.",
  },
  {
    title: "Architettura estendibile via hook",
    description:
      "Filtri e azioni come hcore_calculate_room_price, hcore_is_room_available, hcore_booking_created e hcore_booking_status_changed per collegare moduli Pro senza alterare il core.",
  },
  {
    title: "Conforme a WordPress.org e Plugin Check",
    description:
      "Prefissi univoci hcore_, licenza GPLv2+, sanitizzazione e escaping rigorosi, controlli nonce e capability, disinstallazione pulita e zero errori/warning su Plugin Check.",
  },
  {
    title: "Separazione netta tra plugin core e tema",
    description:
      "Tutta la logica di prenotazione e disponibilità resta nel plugin gratuito, lasciando al tema la sola presentazione visiva.",
  },
];

export default function HomePage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand">
            Hospitality Booking Core
          </a>
          <nav className="nav" aria-label="Navigazione principale">
            <a href="#funzionalita">Funzionalità</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="badge">Plugin WordPress Core · GPLv2+</p>
              <h1>
                Prenotazioni e disponibilità notturna per strutture ricettive su
                WordPress.
              </h1>
              <p className="hero-lead">
                <strong>Hospitality Booking Core</strong> fornisce le basi dati,
                il motore di disponibilità per notte, i componenti frontend, la
                gestione prenotazioni in bacheca e gli hook pubblici per
                estendere il sistema in modo pulito.
              </p>
              <div className="hero-actions">
                <Link
                  href="/hospitality-booking-core-docs"
                  className="btn btn-primary"
                >
                  Apri il manuale Docs
                </Link>
                <a href="#funzionalita" className="btn btn-secondary">
                  Esplora le funzionalità
                </a>
              </div>
            </div>

            <aside className="hero-panel" aria-label="Riepilogo architettura">
              <p className="panel-label">Architettura dell&apos;ecosistema</p>
              <ul className="arch-list">
                <li>
                  <strong>Plugin Core Free</strong>
                  <span>
                    CPT alloggi e prenotazioni, tabella disponibilità, calcolo
                    base, notifiche email e hook.
                  </span>
                </li>
                <li>
                  <strong>Tema Free</strong>
                  <span>
                    Solo layout, tipografia, template e pattern visivi: nessuna
                    logica di prenotazione nel tema.
                  </span>
                </li>
                <li>
                  <strong>Moduli Pro (esterni)</strong>
                  <span>
                    Tariffe stagionali, pagamenti online, sincronizzazione iCal e
                    funzioni avanzate tramite hook.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="funzionalita" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Caratteristiche principali</p>
              <h2>Progettato per hotel, B&amp;B, case vacanza e agriturismi</h2>
              <p>
                Una base solida e manutenibile, costruita rispettando le regole
                del Theme e Plugin Review Team di WordPress.org.
              </p>
            </div>

            <div className="cards-grid">
              {features.map((feature) => (
                <article key={feature.title} className="card">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>Hospitality Booking Core</span>
          <a href="#top" className="btn btn-secondary btn-sm">
            Torna su ↑
          </a>
        </div>
      </footer>
    </div>
  );
}