import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Manuale d'uso — Hospitality Booking Core",
  description:
    "Manuale d'uso per l'utente finale di Hospitality Booking Core: configurazione iniziale, flussi operativi quotidiani, blocchi e shortcode, personalizzazione CSS.",
};

const setupSteps = [
  {
    step: "1",
    title: "Installa e attiva il plugin",
    description:
      "Carica la cartella hospitality-booking-core in /wp-content/plugins/ e attivala da Plugin nella bacheca WordPress. Vengono creati Alloggi, Prenotazioni, le tassonomie e la tabella per la disponibilità notturna.",
  },
  {
    step: "2",
    title: "Crea le schede degli alloggi",
    description:
      "Vai su Alloggi → Aggiungi nuovo alloggio, inserisci titolo, descrizione, immagine in evidenza ed estratto, quindi compila il box Dettagli alloggio (prezzo base a notte, adulti e bambini massimi, unità disponibili, notti minime, superficie in mq).",
  },
  {
    step: "3",
    title: "Organizza tipologie e dotazioni",
    description:
      "Assegna Tipologie alloggio (es. Camera Matrimoniale, Appartamento) e Dotazioni (es. Wi-Fi, Balcone, Colazione) per rendere chiare e complete le schede pubbliche.",
  },
  {
    step: "4",
    title: "Pubblica blocco e shortcode nelle pagine",
    description:
      "Inserisci il blocco Elenco Alloggi e gli shortcode di ricerca e prenotazione nelle pagine del sito (come Home, Alloggi o Prenota) per iniziare a ricevere richieste.",
  },
];

const workflows = [
  {
    badge: "Flusso 1 · Percorso dell'ospite",
    title: "Come un ospite cerca le date e invia una richiesta",
    steps: [
      "Nel modulo di ricerca l'ospite seleziona Check-in, Check-out, Adulti e Bambini e clicca su «Verifica disponibilità».",
      "Il plugin verifica che le date siano valide, che la capienza sia rispettata e che l'alloggio abbia unità libere per tutte le notti richieste, calcolando il totale del soggiorno.",
      "L'ospite sceglie l'alloggio e passa al modulo di prenotazione (con alloggio, date e ospiti già compilati se trasmessi dalla ricerca o dalla pagina).",
      "Inserendo Nome, Email, Telefono (opzionale) e Note (opzionale), l'ospite invia la richiesta, ottiene il riscontro a schermo e fa partire le notifiche email.",
    ],
  },
  {
    badge: "Flusso 2 · Gestione in bacheca",
    title: "Come gestire le prenotazioni, gli stati e le notti libere",
    steps: [
      "Apri Prenotazioni (sotto Alloggi nel menu WordPress) per consultare le richieste ricevute dal sito.",
      "Entra nella singola prenotazione per verificare Stato prenotazione, Alloggio, Soggiorno (check-in e check-out), Ospiti, Totale soggiorno e recapiti/note dell'ospite.",
      "Aggiorna lo stato tra In attesa, Confermata, Annullata e Completata e salva per inviare le relative notifiche email di aggiornamento all'ospite.",
      "Se imposti lo stato su Annullata, il plugin libera automaticamente le notti associate; se ripristini lo stato su In attesa o Confermata, le notti vengono nuovamente bloccate solo se ancora disponibili.",
    ],
  },
];

const toolsReference = [
  {
    name: "Blocco «Elenco Alloggi» (hcore/rooms-list)",
    usage:
      "Mostra gli alloggi pubblicati direttamente nell'editor a blocchi di WordPress senza dover scrivere codici.",
    attributes: [
      {
        key: "Layout verticale o orizzontale",
        desc: "Scegli tra lista verticale o griglia orizzontale a più colonne direttamente dalle impostazioni del blocco.",
      },
      {
        key: "Mostra prezzo, capienza ed estratto",
        desc: "Attiva o disattiva la visualizzazione di tariffa base, ospiti massimi ed estratto descriptivo.",
      },
      {
        key: "URL pagina prenotazione (opzionale)",
        desc: "Indirizza il pulsante «Prenota» alla pagina dedicata al modulo con l'alloggio già preselezionato.",
      },
    ],
  },
  {
    name: "[hcore_availability_search]",
    usage:
      "Inserisce il form di ricerca disponibilità e l'elenco degli alloggi liberi con il calcolo del totale per il soggiorno.",
    attributes: [
      {
        key: 'booking_page_url="https://tuosito.it/prenota/"',
        desc: "Porta l'ospite alla pagina che contiene il modulo di prenotazione quando seleziona un alloggio.",
      },
      {
        key: 'class="ricerca-home"',
        desc: "Aggiunge una classe CSS personalizzata al contenitore della ricerca.",
      },
    ],
  },
  {
    name: "[hcore_booking_form]",
    usage:
      "Inserisce il form per inviare la richiesta di prenotazione, perfetto nella pagina Prenota o nella pagina del singolo alloggio.",
    attributes: [
      {
        key: 'room_id="42"',
        desc: "Preseleziona uno specifico alloggio nel menu a tendina del modulo.",
      },
      {
        key: 'class="modulo-prenota"',
        desc: "Aggiunge una classe CSS personalizzata al contenitore del modulo.",
      },
    ],
  },
  {
    name: "[hcore_room_meta]",
    usage:
      "Mostra i dettagli compilati dell'alloggio (tipologia, tariffa base, ospiti massimi, soggiorno minimo, superficie, unità e dotazioni).",
    attributes: [
      {
        key: 'room_id="42"',
        desc: "Opzionale: se omesso, rileva automaticamente l'alloggio quando inserito nella pagina del singolo alloggio.",
      },
      {
        key: 'class="dettagli-camera"',
        desc: "Aggiunge una classe CSS personalizzata all'elenco dei dettagli.",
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
            <a href="#blocchi-shortcode">Blocchi e shortcode</a>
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
                Questa guida accompagna chi gestisce il sito e la struttura
                nella configurazione iniziale, nell&apos;uso quotidiano in
                bacheca e nella pubblicazione di blocchi e shortcode nelle
                pagine WordPress.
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

            <aside className="hero-panel" aria-label="Indice del manuale">
              <p className="panel-label">Contenuti del manuale</p>
              <ul className="arch-list">
                <li>
                  <strong>1. Avvio rapido e configurazione</strong>
                  <span>
                    Attivazione, schede alloggi, capienza, unità, notti minime e
                    tassonomie.
                  </span>
                </li>
                <li>
                  <strong>2. Flussi operativi quotidiani</strong>
                  <span>
                    Ricerca lato ospite, gestione prenotazioni, stati e
                    rilascio automatico delle notti.
                  </span>
                </li>
                <li>
                  <strong>3. Blocchi, shortcode e stile CSS</strong>
                  <span>
                    Elenco Alloggi, ricerca, modulo prenotazione, riepilogo
                    dettagli e personalizzazione colori.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="avvio-rapido" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Sezione 1 · Primi passi</p>
              <h2>Avvio rapido e configurazione iniziale</h2>
              <p>
                Completa questi quattro passaggi per preparare la struttura a
                ricevere richieste dal sito.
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
              <p className="eyebrow">Sezione 2 · Operatività quotidiana</p>
              <h2>Flussi operativi lato ospite e struttura</h2>
              <p>
                Dalla ricerca delle date sul sito alla gestione delle richieste
                nella sezione Prenotazioni di WordPress.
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

        <section id="blocchi-shortcode" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Sezione 3 · Pubblicazione sulle pagine</p>
              <h2>Inserire blocchi e shortcode nelle pagine</h2>
              <p>
                Nell&apos;editor di WordPress puoi aggiungere il blocco{" "}
                <strong>Elenco Alloggi</strong> oppure usare gli shortcode
                dedicati qui sotto.
              </p>
            </div>

            <div className="cards-grid">
              {toolsReference.map((tool) => (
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
              <p className="eyebrow">Sezione 4 · Aspetto grafico</p>
              <h2>Personalizzare colori e bordi</h2>
              <p>
                Per armonizzare ricerca, modulo di prenotazione ed elenco alloggi
                al tuo tema, puoi ridefinire le variabili CSS del plugin in{" "}
                <strong>Aspetto → Personalizza → CSS aggiuntivo</strong>:
              </p>
            </div>

            <div className="card">
              <pre className="pre-box">
                <code>{`.hcore-search-wrapper,
.hcore-booking-wrapper,
.hcore-rooms-list {
  --hcore-accent: #1d4ed8;
  --hcore-accent-hover: #1e40af;
  --hcore-surface: #ffffff;
  --hcore-surface-alt: #f8fafc;
  --hcore-text: #0f172a;
  --hcore-muted: #475569;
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