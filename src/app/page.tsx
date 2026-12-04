import Link from "next/link";

const valueProps = [
  {
    badge: "Zero doppie prenotazioni",
    title: "Calendario notturno preciso ogni singolo giorno",
    description:
      "Ogni richiesta impegna le notti selezionate e gestisce più unità identiche della stessa tipologia, così non rischi sovrapposizioni né rifiuti evitabili.",
  },
  {
    badge: "Più richieste inviate",
    title: "Ricerca rapida e modulo già precompilato",
    description:
      "L'ospite sceglie date, adulti e bambini, vede solo gli alloggi liberi con il totale delle notti e passa al modulo con camera e date già compilate.",
  },
  {
    badge: "Gestione senza caos",
    title: "Tutte le prenotazioni in un unico posto in bacheca",
    description:
      "Controlla in pochi clic ospiti, periodi, importi e stati (in attesa, confermata, annullata, completata) con notifiche email automatiche e rilascio immediato delle notti annullate.",
  },
  {
    badge: "Parti gratis, cresci senza limiti",
    title: "Una base solida e gratuita che resta tua su WordPress",
    description:
      "Nessun canone mensile sul motore core e piena proprietà dei tuoi dati su WordPress, con la libertà di aggiungere in futuro estensioni mirate senza cambiare metodo di lavoro.",
  },
];

const scenarios = [
  {
    title: "B&B e affittacamere",
    description:
      "Trasforma le visite al sito in richieste chiare con date, numero di ospiti e camera già definiti, riducendo i messaggi incompleti via email o telefono.",
  },
  {
    title: "Case vacanza e appartamenti",
    description:
      "Imposta soggiorni minimi, capienza e tariffe per notte per mostrare solo soluzioni adatte al periodo richiesto e liberare subito le date in caso di annullamento.",
  },
  {
    title: "Piccoli hotel e strutture multi-unità",
    description:
      "Gestisci più camere identiche della stessa categoria scalando automaticamente la disponibilità notte per notte al variare delle prenotazioni attive.",
  },
];

const faqs = [
  {
    question: "Il plugin core è davvero gratuito?",
    answer:
      "Sì. Hospitality Booking Core è un plugin gratuito per WordPress progettato per coprire la gestione essenziale di alloggi, disponibilità notturna e richieste di prenotazione.",
  },
  {
    question: "Posso usarlo con il mio tema WordPress attuale?",
    answer:
      "Sì. È pensato per integrarsi con i temi WordPress e offre variabili CSS per armonizzare colori, bordi e arrotondamenti allo stile del tuo sito.",
  },
  {
    question: "Cosa succede se un ospite annulla o devo cancellare una richiesta?",
    answer:
      "Impostando la prenotazione su annullata o eliminandola, le notti vengono liberate automaticamente e tornano subito disponibili per nuove richieste.",
  },
  {
    question: "Ricevo un avviso quando arriva una nuova richiesta dal sito?",
    answer:
      "Sì. Il plugin invia notifiche email automatiche alla creazione della richiesta e agli aggiornamenti di stato.",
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
            <a href="#benefici">Benefici</a>
            <a href="#strutture">Per chi è</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="badge">Plugin WordPress Core · Edizione Gratuita</p>
              <h1>
                Ricevi più richieste di soggiorno dirette sul tuo sito, con
                disponibilità sempre sotto controllo.
              </h1>
              <p className="hero-lead">
                <strong>Hospitality Booking Core</strong> è il plugin core
                gratuito per WordPress dedicato alle strutture ricettive:
                aiuta i visitatori a trovare camere o appartamenti liberi nelle
                date desiderate e ti permette di gestire ogni richiesta in modo
                ordinato, senza dipendere da piattaforme esterne per il primo
                contatto.
              </p>
              <div className="hero-actions">
                <Link
                  href="/hospitality-booking-core-docs"
                  className="btn btn-primary"
                >
                  Apri il manuale d&apos;uso
                </Link>
                <a href="#benefici" className="btn btn-secondary">
                  Scopri i benefici
                </a>
              </div>
            </div>

            <aside
              className="hero-panel"
              aria-label="Cosa cambia per la tua struttura"
            >
              <p className="panel-label">Perché sceglierlo sul tuo sito</p>
              <ul className="arch-list">
                <li>
                  <strong>Più chiarezza per chi prenota</strong>
                  <span>
                    Date, ospiti e totale notti sono subito visibili, così
                    arrivi a richieste già mirate.
                  </span>
                </li>
                <li>
                  <strong>Meno tempo perso a incrociare le date</strong>
                  <span>
                    La disponibilità viene verificata per notte e aggiornata
                    quando confermi o annulli una prenotazione.
                  </span>
                </li>
                <li>
                  <strong>Base gratuita pronta a evolvere</strong>
                  <span>
                    Inizi subito senza costi sul core e mantieni una struttura
                    pulita per eventuali estensioni future.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="benefici" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Valore concreto ogni giorno</p>
              <h2>
                Progettato per trasformare le visite in prenotazioni ordinate
              </h2>
              <p>
                Ogni funzione del plugin core ha un obiettivo pratico: far
                trovare in fretta l&apos;alloggio giusto all&apos;ospite e
                semplificare il lavoro quotidiano della reception o del gestore.
              </p>
            </div>

            <div className="cards-grid">
              {valueProps.map((item) => (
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
                Che tu gestisca poche camere o più appartamenti, il plugin core
                adatta disponibilità e capienza alle regole della tua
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
              <h2>Quello che vale la pena chiarire subito</h2>
              <p>
                Risposte dirette su gratuità del plugin core, compatibilità,
                cancellazioni e notifiche.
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