import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Manuale d'uso — Hospitality Booking Core",
  description:
    "Manuale d'uso per l'utente finale di Hospitality Booking Core: configurazione iniziale, flussi operativi lato ospite e struttura, inserimento nelle pagine e personalizzazione.",
};

const setupSteps = [
  {
    step: "1",
    title: "Attiva il plugin nella bacheca WordPress",
    description:
      "Installa e attiva Hospitality Booking Core da Plugin. Vengono predisposti il registro delle disponibilità notturne e le sezioni Alloggi e Prenotazioni nel menu di amministrazione.",
  },
  {
    step: "2",
    title: "Crea le schede dei tuoi alloggi",
    description:
      "Aggiungi camere, suite o appartamenti indicando prezzo a notte, numero di unità disponibili, capienza adulti e bambini e soggiorno minimo richiesto.",
  },
  {
    step: "3",
    title: "Inserisci ricerca e modulo nelle pagine del sito",
    description:
      "Usa i blocchi Shortcode nell'editor di WordPress per mostrare la ricerca disponibilità e il modulo di prenotazione dove preferisci (es. pagina Prenota o scheda alloggio).",
  },
  {
    step: "4",
    title: "Segui e aggiorna le prenotazioni ricevute",
    description:
      "Quando arriva una richiesta ricevi una notifica email e trovi la scheda in Prenotazioni: aggiorna lo stato man mano che confermi, completi o annulli il soggiorno.",
  },
];

const workflows = [
  {
    badge: "Flusso 1 · Percorso dell'ospite",
    title: "Come un visitatore cerca le date e invia la richiesta",
    steps: [
      "L'ospite imposta check-in, check-out, adulti e bambini nel modulo di ricerca disponibilità.",
      "Il sistema controlla le notti richieste, la capienza e l'eventuale soggiorno minimo, mostrando solo gli alloggi liberi con il totale calcolato sulle notti.",
      "Cliccando su «Seleziona alloggio», l'ospite apre il modulo di richiesta con alloggio, date e numero di ospiti già compilati.",
      "Compilando nome, email, telefono ed eventuali note, l'ospite invia la richiesta e visualizza la conferma sullo schermo, mentre partono le notifiche email.",
    ],
  },
  {
    badge: "Flusso 2 · Gestione della struttura",
    title: "Come gestire conferme, stati e camere libere in bacheca",
    steps: [
      "Appena viene inviata una richiesta, le notti del soggiorno risultano impegnate per evitare che altri ospiti prenotino gli stessi posti.",
      "Dalla sezione Prenotazioni in bacheca apri la richiesta per controllare date, totale, recapiti dell'ospite e note.",
      "Aggiornando lo stato (ad esempio in Confermata o Completata) mantieni traccia del ciclo del soggiorno e invii l'aggiornamento via email.",
      "Se imposti la prenotazione su Annullata (oppure la elimini), le notti vengono liberate subito e l'alloggio torna disponibile per nuove ricerche.",
    ],
  },
  {
    badge: "Flusso 3 · Più unità della stessa camera",
    title: "Come funziona la disponibilità quando hai più camere uguali",
    steps: [
      "Se hai più unità identiche (es. 4 Camere Superior), inserisci 4 nel campo delle unità disponibili sulla scheda dell'alloggio.",
      "Ogni prenotazione attiva su quelle date scala una unità disponibile.",
      "L'alloggio resta visibile tra i risultati finché c'è almeno una unità libera per ogni notte del periodo richiesto.",
    ],
  },
];

const shortcodesGuide = [
  {
    title: "Modulo di ricerca disponibilità",
    code: "[hcore_availability_search]",
    whenToUse:
      "Perfetto nella home page, in una pagina dedicata alla ricerca o in cima alla pagina di prenotazione.",
    options: [
      {
        name: 'booking_page_url="https://tuosito.it/prenota/"',
        desc: "Porta l'ospite alla pagina che contiene il modulo di prenotazione quando clicca su «Seleziona alloggio».",
      },
      {
        name: 'class="ricerca-home"',
        desc: "Aggiunge una classe CSS dedicata per rifiniture grafiche mirate.",
      },
    ],
  },
  {
    title: "Modulo di richiesta prenotazione",
    code: "[hcore_booking_form]",
    whenToUse:
      "Da inserire nella pagina Prenota oppure nella pagina di un singolo alloggio.",
    options: [
      {
        name: 'room_id="42"',
        desc: "Preseleziona uno specifico alloggio, utile quando il modulo è inserito nella pagina dedicata a quella camera o appartamento.",
      },
      {
        name: 'class="modulo-prenota"',
        desc: "Aggiunge una classe CSS dedicata al contenitore del modulo.",
      },
    ],
  },
];

export default function DocsPage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <Link href="/" className="brand">
            Hospitality Booking Core
          </Link>
          <nav className="nav" aria-label="Navigazione manuale d'uso">
            <a href="#avvio-rapido">Avvio rapido</a>
            <a href="#flussi-operativi">Flussi operativi</a>
            <a href="#inserimento-pagine">Pagine e moduli</a>
            <a href="#personalizzazione">Aspetto grafico</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="badge">Manuale d&apos;uso · Utente Finale</p>
              <h1>Guida pratica a Hospitality Booking Core</h1>
              <p className="hero-lead">
                Questo manuale spiega passo dopo passo come configurare la tua
                struttura su WordPress, pubblicare ricerca e modulo di
                prenotazione sulle pagine del sito e gestire richieste, stati e
                disponibilità ogni giorno.
              </p>
              <div className="hero-actions">
                <a href="#flussi-operativi" className="btn btn-primary">
                  Vai ai flussi operativi
                </a>
                <Link href="/" className="btn btn-secondary">
                  ← Torna alla pagina principale
                </Link>
              </div>
            </div>

            <aside className="hero-panel" aria-label="Contenuti del manuale">
              <p className="panel-label">Cosa trovi in questa guida</p>
              <ul className="arch-list">
                <li>
                  <strong>Avvio rapido in 4 passi</strong>
                  <span>
                    Attivazione, schede alloggi, tariffe, capienza e
                    pubblicazione sul sito.
                  </span>
                </li>
                <li>
                  <strong>Flussi operativi dettagliati</strong>
                  <span>
                    Percorso dell&apos;ospite, gestione stati in bacheca,
                    annullamenti e multi-unità.
                  </span>
                </li>
                <li>
                  <strong>Inserimento e stile</strong>
                  <span>
                    Come posizionare i moduli nelle pagine e adattare i colori al
                    tuo tema.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="avvio-rapido" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Primi passi</p>
              <h2>Configurazione iniziale</h2>
              <p>
                Quattro passaggi essenziali per preparare la struttura e iniziare
                a ricevere richieste dal sito.
              </p>
            </div>

            <div className="cards-grid">
              {setupSteps.map((item) => (
                <article key={item.step} className="card">
                  <p className="badge">Passaggio {item.step}</p>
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
              <p className="eyebrow">Come funziona nella pratica</p>
              <h2>I flussi operativi del plugin</h2>
              <p>
                Dalla ricerca delle date da parte dell&apos;ospite alla gestione
                della richiesta in bacheca fino al rilascio delle notti.
              </p>
            </div>

            <div className="flow-list">
              {workflows.map((flow) => (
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

        <section id="inserimento-pagine" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Pubblicazione sul sito</p>
              <h2>Inserire ricerca e modulo di prenotazione nelle pagine</h2>
              <p>
                Aggiungi un blocco <strong>Shortcode</strong> nell&apos;editor
                di WordPress e inserisci il codice corrispondente alla funzione
                che vuoi mostrare.
              </p>
            </div>

            <div className="cards-grid">
              {shortcodesGuide.map((item) => (
                <article key={item.code} className="card">
                  <h3>{item.title}</h3>
                  <p className="code-box">
                    <code>{item.code}</code>
                  </p>
                  <p>{item.whenToUse}</p>
                  <ul className="option-list">
                    {item.options.map((opt) => (
                      <li key={opt.name}>
                        <code>{opt.name}</code>
                        <span>{opt.desc}</span>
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
              <p className="eyebrow">Aspetto grafico</p>
              <h2>Adattare colori e bordi al tuo sito</h2>
              <p>
                Puoi personalizzare l&apos;aspetto di ricerca e modulo di
                prenotazione incollando queste regole in{" "}
                <strong>Aspetto → Personalizza → CSS aggiuntivo</strong>:
              </p>
            </div>

            <div className="card">
              <pre className="pre-box">
                <code>{`.hcore-search-wrapper,
.hcore-booking-wrapper {
  --hcore-accent: #1d4ed8;
  --hcore-accent-hover: #1e40af;
  --hcore-surface: #ffffff;
  --hcore-surface-alt: #f8fafc;
  --hcore-text: #0f172a;
  --hcore-border: #cbd5e1;
  --hcore-radius: 8px;
}`}</code>
              </pre>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>Hospitality Booking Core — Manuale d&apos;uso</span>
          <a href="#top" className="btn btn-secondary btn-sm">
            Torna su ↑
          </a>
        </div>
      </footer>
    </div>
  );
}