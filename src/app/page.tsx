import Link from "next/link";

const keyFeatures = [
  {
    badge: "Ricerca e tariffe",
    title: "Ricerca disponibilità e calcolo automatico del totale notti",
    description:
      "L'ospite imposta check-in, check-out, adulti e bambini e visualizza gli alloggi liberi compatibili con periodo e capienza, completi del totale calcolato sulle notti.",
  },
  {
    badge: "Prenotazione rapida",
    title: "Modulo di prenotazione con dati precompilati",
    description:
      "Selezionando l'alloggio dai risultati o dalla scheda dedicata, il modulo riceve automaticamente alloggio, date e ospiti, riducendo passaggi ripetitivi e richieste incomplete.",
  },
  {
    badge: "Zero sovrapposizioni",
    title: "Disponibilità notte per notte e gestione multi-unità",
    description:
      "Il sistema verifica e blocca le singole notti del soggiorno tenendo conto del numero di unità disponibili per ciascun alloggio, perfetto anche quando hai più camere o appartamenti uguali.",
  },
  {
    badge: "Schede alloggio complete",
    title: "Tariffe, capienza, notti minime, tipologie e dotazioni",
    description:
      "Configuri prezzo base a notte, adulti e bambini massimi, unità disponibili, notti minime e superficie (mq), organizzando tutto per Tipologie alloggio e Dotazioni.",
  },
  {
    badge: "Pronto per l'editor",
    title: "Blocco «Elenco Alloggi» e riepilogo dettagli scheda",
    description:
      "Inserisci il blocco Gutenberg Elenco Alloggi (layout verticale o orizzontale, con prezzo, capienza ed estratto) e lo shortcode [hcore_room_meta] nelle pagine del sito.",
  },
  {
    badge: "Bacheca e notifiche",
    title: "Stati prenotazione, rilascio automatico e avvisi email",
    description:
      "Segui ogni richiesta tra In attesa, Confermata, Annullata e Completata con notifiche email automatiche e rilascio immediato delle notti se annulli una prenotazione.",
  },
];

const scenarios = [
  {
    title: "B&B e affittacamere",
    description:
      "Trasforma le visite al sito in richieste chiare con date, ospiti e camera già selezionati, evitando scambi di email o telefonate incomplete.",
  },
  {
    title: "Case vacanza e appartamenti",
    description:
      "Imposta soggiorni minimi, capienza e tariffe per notte per mostrare solo soluzioni adatte al periodo richiesto e liberare subito le date in caso di annullamento.",
  },
  {
    title: "Piccoli hotel e strutture multi-unità",
    description:
      "Gestisci più unità identiche della stessa categoria scalando automaticamente la disponibilità notte per notte al variare delle prenotazioni attive.",
  },
];

const faqs = [
  {
    question: "Serve un tema WordPress particolare per usare il plugin?",
    answer:
      "No. Hospitality Booking Core funziona con temi WordPress standard (a blocchi o classici) e mette a disposizione variabili CSS per adattare colori, superfici, bordi e arrotondamenti allo stile del tuo sito.",
  },
  {
    question: "Come fa il plugin a impedire doppie prenotazioni sulle stesse date?",
    answer:
      "Quando viene creata una prenotazione non annullata, il plugin registra le notti comprese tra check-in e check-out e scala le unità occupate. Se imposti una prenotazione su Annullata, le notti vengono rilasciate automaticamente e tornano disponibili.",
  },
  {
    question: "Posso gestire più camere identiche della stessa tipologia?",
    answer:
      "Sì. Nella scheda dell'alloggio imposti il campo Unità disponibili (ad esempio 3 camere uguali): l'alloggio resta prenotabile finché c'è almeno un'unità libera per ogni notte del periodo richiesto.",
  },
  {
    question: "Posso impostare un soggiorno minimo e limiti per adulti e bambini?",
    answer:
      "Sì. Ogni alloggio consente di definire Notti minime, Adulti massimi e Bambini massimi, così i risultati di ricerca rispettano capienza e durata minima del soggiorno.",
  },
  {
    question: "Ricevo una notifica quando un ospite invia una richiesta dal sito?",
    answer:
      "Sì. Alla creazione della prenotazione partono le notifiche email e, quando aggiorni lo stato in bacheca (ad esempio su Confermata o Annullata), viene inviata la relativa email di aggiornamento all'ospite.",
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
            <a href="#strutture">Per chi è</a>
            <a href="#faq">FAQ</a>
            <Link href="/hospitality-booking-core-docs">Manuale d&apos;uso</Link>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="badge">Plugin WordPress Core · Edizione Gratuita</p>
              <h1>
                Ricevi richieste di soggiorno dirette sul tuo sito, con
                disponibilità sempre sotto controllo.
              </h1>
              <p className="hero-lead">
                <strong>Hospitality Booking Core</strong> è il plugin gratuito
                per WordPress pensato per B&amp;B, affittacamere, case vacanza,
                appartamenti e piccole strutture ricettive: permette ai
                visitatori di cercare alloggi liberi nelle date desiderate e ti
                aiuta a gestire ogni richiesta in modo ordinato direttamente
                nella bacheca WordPress.
              </p>
              <div className="hero-actions">
                <Link
                  href="/hospitality-booking-core-docs"
                  className="btn btn-primary"
                >
                  Apri il manuale d&apos;uso
                </Link>
                <a href="#funzionalita" className="btn btn-secondary">
                  Esplora le funzionalità
                </a>
              </div>
            </div>

            <aside
              className="hero-panel"
              aria-label="Perché sceglierlo sul tuo sito"
            >
              <p className="panel-label">In sintesi per la tua struttura</p>
              <ul className="arch-list">
                <li>
                  <strong>Ricerca immediata e modulo precompilato</strong>
                  <span>
                    L&apos;ospite vede alloggi liberi e totale notti, poi invia
                    la richiesta senza reinserire date e camera.
                  </span>
                </li>
                <li>
                  <strong>Controllo notturno e multi-unità</strong>
                  <span>
                    Le notti vengono impegnate alla richiesta e liberate
                    automaticamente in caso di annullamento.
                  </span>
                </li>
                <li>
                  <strong>Blocco Gutenberg e shortcode pronti</strong>
                  <span>
                    Pubblichi catalogo alloggi, ricerca e modulo di prenotazione
                    su qualsiasi tema WordPress standard.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="funzionalita" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Funzionalità chiave</p>
              <h2>
                Tutto ciò che serve per gestire alloggi e richieste dal tuo sito
              </h2>
              <p>
                Dalla ricerca delle date da parte del visitatore fino
                all&apos;organizzazione delle prenotazioni nella bacheca
                WordPress.
              </p>
            </div>

            <div className="cards-grid">
              {keyFeatures.map((item) => (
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
              <p className="eyebrow">Adatto a diverse realtà</p>
              <h2>Un alleato pratico per l&apos;accoglienza</h2>
              <p>
                Che tu gestisca poche camere o più appartamenti, il plugin
                adatta disponibilità, unità e capienza alle regole della tua
                struttura.
              </p>
            </div>

            <div className="cards-grid">
              {scenarios.map((item) => (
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
              <p className="eyebrow">Domande frequenti</p>
              <h2>Risposte rapide prima di iniziare</h2>
              <p>
                Chiarimenti su compatibilità con il tema, disponibilità
                notturna, unità multiple, soggiorni minimi e notifiche email.
              </p>
            </div>

            <div className="faq-list">
              {faqs.map((item) => (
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
          <span>Hospitality Booking Core</span>
          <a href="#top" className="btn btn-secondary btn-sm">
            Torna su ↑
          </a>
        </div>
      </footer>
    </div>
  );
}