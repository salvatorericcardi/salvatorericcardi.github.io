import type { Locale } from "./LocaleProvider";

export interface FeatureItem {
  badge: string;
  title: string;
  description: string;
}

export interface ScenarioItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SetupStepItem {
  step: string;
  title: string;
  description: string;
}

export interface WorkflowItem {
  badge: string;
  title: string;
  steps: string[];
}

export interface ToolAttributeItem {
  key: string;
  desc: string;
}

export interface ToolReferenceItem {
  name: string;
  usage: string;
  attributes: ToolAttributeItem[];
}

export interface SiteContent {
  meta: {
    siteTitle: string;
    siteDescription: string;
    docsTitle: string;
    docsDescription: string;
  };
  brandName: string;
  common: {
    docsNavLabel: string;
    backToTop: string;
    backToHome: string;
  };
  home: {
    heroBadge: string;
    heroTitle: string;
    heroLeadBefore: string;
    heroLeadAfter: string;
    openDocsCta: string;
    exploreFeaturesCta: string;
    panelLabel: string;
    panelItems: { title: string; description: string }[];
    featuresEyebrow: string;
    featuresTitle: string;
    featuresSubtitle: string;
    keyFeatures: FeatureItem[];
    scenariosEyebrow: string;
    scenariosTitle: string;
    scenariosSubtitle: string;
    scenarios: ScenarioItem[];
    faqEyebrow: string;
    faqTitle: string;
    faqSubtitle: string;
    faqs: FaqItem[];
  };
  docs: {
    heroBadge: string;
    heroTitle: string;
    heroLead: string;
    workflowsCta: string;
    panelLabel: string;
    indexItems: { title: string; description: string }[];
    setupEyebrow: string;
    setupTitle: string;
    setupSubtitle: string;
    setupSteps: SetupStepItem[];
    workflowsEyebrow: string;
    workflowsTitle: string;
    workflowsSubtitle: string;
    workflows: WorkflowItem[];
    toolsEyebrow: string;
    toolsTitle: string;
    toolsSubtitlePrefix: string;
    toolsSubtitleBlockName: string;
    toolsSubtitleSuffix: string;
    toolsReference: ToolReferenceItem[];
    customEyebrow: string;
    customTitle: string;
    customSubtitlePrefix: string;
    customSubtitleSettings: string;
    customSubtitleSuffix: string;
    placeholdersLabel: string;
    cssLabelPrefix: string;
    cssLabelPath: string;
    footerLabel: string;
  };
}

export const PLACEHOLDERS_LIST = [
  "{booking_id}",
  "{room_name}",
  "{guest_name}",
  "{guest_email}",
  "{check_in}",
  "{check_out}",
  "{adults}",
  "{children}",
  "{total_price}",
  "{payment_method}",
  "{payment_note}",
  "{site_name}",
];

export const CSS_SNIPPET = `.hcore-search-wrapper,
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
}`;

export const CONTENT: Record<Locale, SiteContent> = {
  it: {
    meta: {
      siteTitle: "Hospitality Booking Core — Prenotazioni e disponibilità per strutture ricettive",
      siteDescription:
        "Plugin WordPress gratuito per B&B, affittacamere, case vacanza, appartamenti e piccole strutture ricettive: ricerca disponibilità, prenotazioni, blocchi date, calendario ed email.",
      docsTitle: "Manuale d'uso — Hospitality Booking Core",
      docsDescription:
        "Manuale d'uso per l'utente finale di Hospitality Booking Core: impostazioni, schede alloggio, gestione prenotazioni, date bloccate, calendario, blocchi, shortcode e CSS.",
    },
    brandName: "Hospitality Booking Core",
    common: {
      docsNavLabel: "Manuale d'uso",
      backToTop: "Torna su ↑",
      backToHome: "← Torna alla pagina principale",
    },
    home: {
      heroBadge: "Plugin WordPress Core · Edizione Gratuita",
      heroTitle:
        "Ricevi richieste di soggiorno dirette sul tuo sito, con disponibilità sempre sotto controllo.",
      heroLeadBefore: " è il plugin gratuito per WordPress pensato per B&B, affittacamere, case vacanza, appartamenti e piccole strutture ricettive: permette ai visitatori di cercare alloggi liberi nelle date desiderate e ti aiuta a gestire ogni richiesta in modo ordinato direttamente nella bacheca WordPress.",
      heroLeadAfter: "",
      openDocsCta: "Apri il manuale d'uso",
      exploreFeaturesCta: "Esplora le funzionalità",
      panelLabel: "In sintesi per la tua struttura",
      panelItems: [
        {
          title: "Ricerca immediata e modulo precompilato",
          description:
            "L'ospite vede alloggi liberi e totale notti, poi passa alla scheda dell'alloggio con date e ospiti già compilati.",
        },
        {
          title: "Controllo notturno, blocchi date e multi-unità",
          description:
            "Le notti vengono impegnate alla richiesta, gestite con blocchi manuali e liberate automaticamente se annulli.",
        },
        {
          title: "Calendario, email, GDPR e blocchi pronti",
          description:
            "Gestisci stati in bacheca, calendario mensile, notifiche email, consenso privacy e blocco Elenco Alloggi sul sito.",
        },
      ],
      featuresEyebrow: "Funzionalità chiave",
      featuresTitle:
        "Tutto ciò che serve per gestire alloggi e richieste dal tuo sito",
      featuresSubtitle:
        "Dalla ricerca delle date da parte del visitatore fino all'organizzazione delle prenotazioni, del calendario e delle impostazioni nella bacheca WordPress.",
      keyFeatures: [
        {
          badge: "Ricerca e tariffe",
          title: "Ricerca disponibilità e calcolo automatico del totale notti",
          description:
            "L'ospite imposta check-in, check-out, adulti e bambini e visualizza gli alloggi liberi compatibili con periodo, soggiorno minimo e capienza, completi del totale calcolato sulle notti.",
        },
        {
          badge: "Prenotazione rapida",
          title: "Modulo di prenotazione sulla scheda alloggio con dati precompilati",
          description:
            "Selezionando l'alloggio dai risultati di ricerca o dalla scheda dedicata, il modulo riceve automaticamente alloggio, date e ospiti, riducendo passaggi ripetitivi e richieste incomplete.",
        },
        {
          badge: "Zero sovrapposizioni",
          title: "Disponibilità notte per notte, blocchi date e gestione multi-unità",
          description:
            "Il sistema verifica e blocca le singole notti del soggiorno tenendo conto delle unità disponibili, delle prenotazioni attive e dei blocchi date manuali per manutenzione o chiusura.",
        },
        {
          badge: "Schede alloggio complete",
          title: "Tariffe, capienza, notti minime, tipologie e dotazioni",
          description:
            "Configuri tariffa base a notte, adulti e bambini massimi, unità totali, notti minime e superficie (mq), organizzando tutto per Tipologie alloggio e Dotazioni.",
        },
        {
          badge: "Calendario e bacheca",
          title: "Calendario mensile, stati prenotazione e rilascio automatico notti",
          description:
            "Gestisci le prenotazioni tra In attesa, Confermata, Annullata e Completata con azioni rapide, calendario mensile occupazione e rilascio automatico delle notti in caso di annullamento.",
        },
        {
          badge: "Privacy, email e SEO",
          title: "Consenso GDPR, pagamento in struttura, email personalizzabili e Schema.org",
          description:
            "Include casella di consenso privacy con link automatico alla Privacy Policy, pagamento in struttura, modelli email modificabili con segnaposto e dati strutturati Schema.org opzionali.",
        },
      ],
      scenariosEyebrow: "Adatto a diverse realtà",
      scenariosTitle: "Un alleato pratico per l'accoglienza",
      scenariosSubtitle:
        "Che tu gestisca poche camere o più appartamenti, il plugin adatta disponibilità, unità, blocchi e capienza alle regole della tua struttura.",
      scenarios: [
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
            "Gestisci più unità identiche della stessa categoria e blocchi manuali per manutenzione o chiusura, con controllo della disponibilità notte per notte.",
        },
      ],
      faqEyebrow: "Domande frequenti",
      faqTitle: "Risposte rapide prima di iniziare",
      faqSubtitle:
        "Chiarimenti su compatibilità con il tema, disponibilità notturna, unità multiple, blocchi date, pagamenti, GDPR ed email.",
      faqs: [
        {
          question: "Serve un tema WordPress particolare per usare il plugin?",
          answer:
            "No. Hospitality Booking Core funziona con temi WordPress standard e mette a disposizione variabili CSS per adattare colori, superfici, bordi e arrotondamenti allo stile del tuo sito.",
        },
        {
          question: "Come fa il plugin a impedire doppie prenotazioni sulle stesse date?",
          answer:
            "Quando viene creata una prenotazione non annullata, il plugin registra e blocca le singole notti comprese tra check-in e check-out. Se imposti una prenotazione su Annullata, le notti vengono rilasciate automaticamente e tornano disponibili; se provi a ripristinare una prenotazione annullata su date ormai occupate, il plugin blocca l'operazione e ti avvisa del conflitto.",
        },
        {
          question:
            "Posso gestire più camere identiche della stessa tipologia o bloccare date per manutenzione?",
          answer:
            "Sì. Nella scheda dell'alloggio imposti Unità totali (ad esempio 3 camere uguali): l'alloggio resta prenotabile finché c'è almeno un'unità libera per ogni notte del periodo richiesto. Inoltre, in Date bloccate puoi bloccare intervalli di date e unità per manutenzione, uso privato o chiusura stagionale.",
        },
        {
          question: "Posso impostare un soggiorno minimo e limiti per adulti e bambini?",
          answer:
            "Sì. Ogni alloggio consente di definire Notti minime, Adulti massimi e Bambini massimi, così ricerca e creazione prenotazioni rispettano capienza e durata minima del soggiorno.",
        },
        {
          question:
            "Come funzionano pagamenti, consenso GDPR, email e dati strutturati SEO?",
          answer:
            "Il plugin gestisce richieste di prenotazione con opzione Pagamento in struttura, consenso privacy esplicito (GDPR) con collegamento automatico alla pagina Privacy Policy, email personalizzabili tramite segnaposto all'invio e al cambio di stato, oltre ai dati strutturati Schema.org (LodgingBusiness e HotelRoom) attivabili dalle impostazioni.",
        },
      ],
    },
    docs: {
      heroBadge: "Manuale d'uso · Utente Finale",
      heroTitle: "Guida pratica a Hospitality Booking Core",
      heroLead:
        "Questa guida accompagna chi gestisce il sito e la struttura nella configurazione iniziale, nell'uso quotidiano in bacheca (prenotazioni, date bloccate e calendario) e nella pubblicazione di blocchi, shortcode, email e stili CSS.",
      workflowsCta: "Vai ai flussi operativi",
      panelLabel: "Contenuti del manuale",
      indexItems: [
        {
          title: "1. Avvio rapido e configurazione",
          description:
            "Attivazione, impostazioni valuta/privacy/pagamenti/email/SEO, schede alloggio e tassonomie.",
        },
        {
          title: "2. Flussi operativi quotidiani",
          description:
            "Ricerca ospite, gestione prenotazioni e stati, date bloccate e calendario mensile.",
        },
        {
          title: "3. Blocchi, shortcode, email e CSS",
          description:
            "Elenco Alloggi, ricerca, modulo prenotazione, dettagli scheda, segnaposto email e variabili CSS.",
        },
      ],
      setupEyebrow: "Sezione 1 · Primi passi",
      setupTitle: "Avvio rapido e configurazione iniziale",
      setupSubtitle:
        "Completa questi passaggi per preparare la struttura a ricevere e gestire richieste di soggiorno dal sito.",
      setupSteps: [
        {
          step: "1",
          title: "Installa e attiva il plugin",
          description:
            "Carica la cartella hospitality-booking-core in /wp-content/plugins/ e attivala da Plugin nella bacheca WordPress. Vengono creati Alloggi, Prenotazioni, le tassonomie e le tabelle per disponibilità notturna e date bloccate.",
        },
        {
          step: "2",
          title: "Configura valuta, privacy, pagamenti, email e Schema.org",
          description:
            "Vai su Alloggi → Impostazioni per impostare codice e simbolo valuta, separatori e decimali, consenso GDPR (con collegamento automatico alla pagina Privacy Policy), etichetta e note per Pagamento in struttura, modelli email e dati strutturati Schema.org.",
        },
        {
          step: "3",
          title: "Crea le schede alloggio, tipologie e dotazioni",
          description:
            "Vai su Alloggi → Aggiungi nuovo alloggio, inserisci titolo, descrizione, immagine in evidenza ed estratto, compila Dettagli alloggio (tariffa base per notte, adulti e bambini massimi, unità totali, notti minime, superficie in mq) e assegna Tipologie alloggio e Dotazioni.",
        },
        {
          step: "4",
          title: "Pubblica blocco e shortcode nelle pagine",
          description:
            "Inserisci il blocco Elenco Alloggi e gli shortcode di ricerca, modulo di prenotazione e dettagli scheda nelle pagine del sito per iniziare a ricevere richieste.",
        },
      ],
      workflowsEyebrow: "Sezione 2 · Operatività quotidiana",
      workflowsTitle: "Flussi operativi lato ospite e struttura",
      workflowsSubtitle:
        "Dalla ricerca delle date sul sito fino alla gestione di prenotazioni, blocchi date e calendario in bacheca.",
      workflows: [
        {
          badge: "Flusso 1 · Percorso dell'ospite",
          title: "Come un ospite cerca le date e invia una richiesta",
          steps: [
            "Nel modulo di ricerca l'ospite imposta Check-in, Check-out, Adulti e Bambini e clicca su «Verifica disponibilità».",
            "Il plugin verifica che le date siano valide, che la capienza sia rispettata e che l'alloggio abbia unità libere per tutte le notti richieste, calcolando il totale del soggiorno.",
            "Cliccando su «Seleziona alloggio», l'ospite apre la scheda dell'alloggio con check-in, check-out, adulti e bambini già compilati nel modulo di prenotazione (che si mostra nella pagina del singolo alloggio o quando è impostato un room_id valido).",
            "L'ospite compila Nome completo, Email, Telefono (opzionale), Metodo di pagamento e Note (opzionale), accetta l'informativa privacy se attiva e invia la richiesta, ricevendo il numero di prenotazione a schermo e le notifiche email.",
          ],
        },
        {
          badge: "Flusso 2 · Gestione prenotazioni, stati e notti",
          title: "Come gestire le prenotazioni in bacheca e liberare o ripristinare le notti",
          steps: [
            "Apri Prenotazioni nel menu WordPress per consultare l'elenco delle richieste con alloggio, date di check-in e check-out, ospite, totale e stato.",
            "Puoi usare le azioni rapide «Conferma» o «Annulla» direttamente dall'elenco oppure aprire la singola prenotazione per modificare Stato prenotazione tra In attesa, Confermata, Annullata e Completata e consultare tutti i dettagli (inclusa l'eventuale data/ora UTC di consenso privacy).",
            "Quando una prenotazione passa a Annullata, le notti associate vengono rilasciate automaticamente e tornano disponibili per nuove richieste.",
            "Se riporti una prenotazione da Annullata a In attesa o Confermata, il plugin ricontrolla la disponibilità: se le date o le unità non sono più libere, annulla il ripristino e mostra un avviso di conflitto; se invece sono libere, riblocca le notti e invia l'email di aggiornamento all'ospite.",
          ],
        },
        {
          badge: "Flusso 3 · Blocchi date e calendario mensile",
          title: "Come bloccare date per manutenzione o chiusura e leggere il calendario",
          steps: [
            "Vai su Prenotazioni → Date bloccate per aggiungere un blocco indicando Alloggio, Data di inizio (inclusa), Data di fine (check-out), Unità da bloccare e Motivazione (opzionale, ad esempio manutenzione o chiusura stagionale), oppure elimina un blocco esistente con «Rimuovi».",
            "Vai su Prenotazioni → Calendario per consultare la griglia mensile degli alloggi pubblicati con navigazione tra mese precedente e successivo, evidenza del giorno odierno e dei fine settimana.",
            "Nel calendario ogni cella mostra le prenotazioni attive (In attesa, Confermata, Completata) con link alla scheda di modifica e le notti bloccate manualmente.",
          ],
        },
      ],
      toolsEyebrow: "Sezione 3 · Pubblicazione sulle pagine",
      toolsTitle: "Inserire blocchi e shortcode nelle pagine",
      toolsSubtitlePrefix: "Nell'editor di WordPress puoi aggiungere il blocco ",
      toolsSubtitleBlockName: "Elenco Alloggi",
      toolsSubtitleSuffix: " oppure usare gli shortcode dedicati qui sotto.",
      toolsReference: [
        {
          name: "Blocco «Elenco Alloggi» (hcore/rooms-list)",
          usage:
            "Mostra gli alloggi pubblicati direttamente nell'editor a blocchi di WordPress senza dover scrivere codici.",
          attributes: [
            {
              key: "Layout verticale o orizzontale",
              desc: "Scegli tra disposizione verticale o orizzontale e imposta le opzioni del blocco dall'editor.",
            },
            {
              key: "Mostra prezzo, capienza ed estratto",
              desc: "Attiva o disattiva la visualizzazione di tariffa base per notte, adulti/bambini massimi ed estratto.",
            },
            {
              key: "URL pagina prenotazione (opzionale)",
              desc: "Se impostato, il pulsante «Prenota ora» punta all'URL indicato con hcore_room_id e ancora #hcore-booking-form; se lasciato vuoto, rimanda alla scheda dell'alloggio.",
            },
          ],
        },
        {
          name: "[hcore_availability_search]",
          usage:
            "Inserisce il form di ricerca disponibilità (Check-in, Check-out, Adulti, Bambini) e l'elenco degli alloggi liberi con il calcolo del totale per il soggiorno.",
          attributes: [
            {
              key: 'booking_page_url="https://tuosito.it/prenota/"',
              desc: "Attributo accettato dallo shortcode per personalizzare il contesto del modulo di ricerca.",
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
            "Inserisce il modulo di richiesta prenotazione. Viene mostrato quando si trova sulla pagina di un singolo alloggio pubblicato oppure quando viene passato un room_id valido.",
          attributes: [
            {
              key: 'room_id="42"',
              desc: "Associa il modulo a uno specifico alloggio pubblicato (ID post di tipo alloggio).",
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
            "Mostra i dettagli compilati dell'alloggio (tipologia, tariffa base per notte, adulti massimi, bambini massimi, soggiorno minimo, superficie in mq, unità disponibili se maggiori di 1 e dotazioni).",
          attributes: [
            {
              key: 'room_id="42"',
              desc: "Opzionale: se omesso nella pagina di un singolo alloggio, rileva automaticamente l'alloggio corrente.",
            },
            {
              key: 'class="dettagli-camera"',
              desc: "Aggiunge una classe CSS personalizzata all'elenco dei dettagli.",
            },
          ],
        },
      ],
      customEyebrow: "Sezione 4 · Email e aspetto grafico",
      customTitle: "Segnaposto email e personalizzazione CSS",
      customSubtitlePrefix: "In ",
      customSubtitleSettings: "Alloggi → Impostazioni",
      customSubtitleSuffix:
        " puoi personalizzare oggetto e testo delle email (nuova prenotazione per amministratore e ospite, prenotazione confermata e prenotazione annullata) usando questi segnaposto:",
      placeholdersLabel: "Segnaposto disponibili per le email",
      cssLabelPrefix: "Variabili CSS in ",
      cssLabelPath: "Aspetto → Personalizza → CSS aggiuntivo",
      footerLabel: "Hospitality Booking Core — Manuale d'uso",
    },
  },
  en: {
    meta: {
      siteTitle:
        "Hospitality Booking Core — Booking & Availability for Hospitality Properties",
      siteDescription:
        "Free WordPress plugin for B&Bs, guesthouses, vacation rentals, apartments, and small hospitality properties: availability search, bookings, date blocks, calendar, and emails.",
      docsTitle: "User Manual — Hospitality Booking Core",
      docsDescription:
        "End-user guide for Hospitality Booking Core: settings, accommodation profiles, booking management, blocked dates, calendar, blocks, shortcodes, and CSS.",
    },
    brandName: "Hospitality Booking Core",
    common: {
      docsNavLabel: "User Manual",
      backToTop: "Back to top ↑",
      backToHome: "← Back to homepage",
    },
    home: {
      heroBadge: "WordPress Core Plugin · Free Edition",
      heroTitle:
        "Receive direct stay requests on your website, with availability always under control.",
      heroLeadBefore:
        " is the free WordPress plugin built for B&Bs, guesthouses, vacation rentals, apartments, and small hospitality properties: it lets visitors search available accommodations for their dates and helps you manage every request cleanly inside the WordPress dashboard.",
      heroLeadAfter: "",
      openDocsCta: "Open the user manual",
      exploreFeaturesCta: "Explore features",
      panelLabel: "At a glance for your property",
      panelItems: [
        {
          title: "Instant search & prefilled form",
          description:
            "Guests check free accommodations and nightly totals, then move to the accommodation page with dates and guests already filled in.",
        },
        {
          title: "Nightly control, date blocks & multi-unit",
          description:
            "Nights are reserved on request, managed with manual blocks, and released automatically when a booking is cancelled.",
        },
        {
          title: "Calendar, emails, GDPR & blocks ready",
          description:
            "Manage statuses in wp-admin, monthly occupancy calendar, email notifications, privacy consent, and the Accommodations List block.",
        },
      ],
      featuresEyebrow: "Key features",
      featuresTitle:
        "Everything you need to manage accommodations and requests from your site",
      featuresSubtitle:
        "From guest date searches to organizing bookings, occupancy calendar, and settings inside the WordPress dashboard.",
      keyFeatures: [
        {
          badge: "Search & rates",
          title: "Availability search & automatic nightly stay total",
          description:
            "Guests set check-in, check-out, adults, and children and view available accommodations matching dates, minimum stay, and guest capacity, with total stay pricing calculated across nights.",
        },
        {
          badge: "Fast booking",
          title: "Booking form on accommodation pages with prefilled details",
          description:
            "When selecting an accommodation from search results or visiting its page, the booking form receives the accommodation, dates, and guest counts automatically, reducing friction and incomplete requests.",
        },
        {
          badge: "Zero double bookings",
          title: "Night-by-night availability, date blocks & multi-unit support",
          description:
            "The plugin checks and blocks individual stay nights based on total units, active bookings, and manual date blocks for maintenance, private use, or seasonal closures.",
        },
        {
          badge: "Complete profiles",
          title: "Rates, capacity, minimum nights, types & amenities",
          description:
            "Configure base nightly rate, max adults, max children, total units, minimum nights, and floor size (sqm), organized with Accommodation Types and Amenities.",
        },
        {
          badge: "Calendar & admin",
          title: "Monthly calendar, booking statuses & automatic night release",
          description:
            "Manage bookings across Pending, Confirmed, Cancelled, and Completed with quick actions, a monthly occupancy calendar, and automatic night release when cancelling.",
        },
        {
          badge: "Privacy, email & SEO",
          title: "GDPR consent, pay at property, custom emails & Schema.org",
          description:
            "Includes privacy policy consent with an automatic link to your Privacy Policy page, Pay at Property configuration, customizable email templates with placeholders, and optional Schema.org JSON-LD.",
        },
      ],
      scenariosEyebrow: "Built for hospitality",
      scenariosTitle: "A practical tool for welcoming guests",
      scenariosSubtitle:
        "Whether you run a few rooms or multiple apartments, the plugin adapts availability, units, blocks, and capacity to your property rules.",
      scenarios: [
        {
          title: "B&Bs and guesthouses",
          description:
            "Turn website visits into clear requests with dates, guests, and room already selected, avoiding back-and-forth emails or incomplete phone inquiries.",
        },
        {
          title: "Vacation rentals and apartments",
          description:
            "Set minimum stay nights, capacity, and nightly rates to show only matching stays and immediately free up dates when a booking is cancelled.",
        },
        {
          title: "Small hotels and multi-unit properties",
          description:
            "Manage multiple identical units in the same category along with manual date blocks for maintenance or closure, with night-by-night availability checks.",
        },
      ],
      faqEyebrow: "Frequently asked questions",
      faqTitle: "Quick answers before getting started",
      faqSubtitle:
        "Details on theme compatibility, nightly availability, multiple units, date blocks, payments, GDPR, and emails.",
      faqs: [
        {
          question: "Do I need a special WordPress theme to use the plugin?",
          answer:
            "No. Hospitality Booking Core works with standard WordPress themes and provides CSS custom properties so you can match colors, surfaces, borders, and border radius to your site design.",
        },
        {
          question: "How does the plugin prevent double bookings on the same dates?",
          answer:
            "When a non-cancelled booking is created, the plugin records and blocks each night from check-in up to check-out. Setting a booking to Cancelled automatically releases its nights so they become available again; restoring a cancelled booking back to Pending or Confirmed re-checks availability and blocks the restore with a conflict notice if dates or units are no longer free.",
        },
        {
          question:
            "Can I manage multiple identical rooms or block dates for maintenance?",
          answer:
            "Yes. In each accommodation profile you set Total units (for example, 3 identical rooms): the accommodation stays bookable as long as at least one unit is free for every night requested. In addition, under Blocked Dates you can block date ranges and units for maintenance, private use, or seasonal closures.",
        },
        {
          question: "Can I set a minimum stay and limits for adults and children?",
          answer:
            "Yes. Each accommodation lets you configure Minimum nights, Max adults, and Max children so both search results and booking creation enforce guest capacity and minimum stay length.",
        },
        {
          question:
            "How do payments, GDPR consent, emails, and SEO structured data work?",
          answer:
            "The plugin supports booking requests with Pay at property settings, explicit GDPR privacy consent with an automatic link to your WordPress Privacy Policy page, customizable email templates with placeholders on creation and status changes, and optional Schema.org JSON-LD (LodgingBusiness and HotelRoom) in Settings.",
        },
      ],
    },
    docs: {
      heroBadge: "User Manual · End User",
      heroTitle: "Practical Guide to Hospitality Booking Core",
      heroLead:
        "This guide walks site owners and property managers through initial setup, daily dashboard workflows (bookings, blocked dates, and calendar), and publishing blocks, shortcodes, emails, and custom CSS.",
      workflowsCta: "Jump to workflows",
      panelLabel: "Manual contents",
      indexItems: [
        {
          title: "1. Quick start & configuration",
          description:
            "Activation, currency/privacy/payment/email/SEO settings, accommodation profiles, and taxonomies.",
        },
        {
          title: "2. Daily operational workflows",
          description:
            "Guest search, booking lifecycle & statuses, blocked dates, and monthly calendar.",
        },
        {
          title: "3. Blocks, shortcodes, emails & CSS",
          description:
            "Accommodations List, search, booking form, room specs, email placeholders, and CSS variables.",
        },
      ],
      setupEyebrow: "Section 1 · Getting started",
      setupTitle: "Quick start and initial configuration",
      setupSubtitle:
        "Complete these steps to prepare your property to receive and manage stay requests from your site.",
      setupSteps: [
        {
          step: "1",
          title: "Install and activate the plugin",
          description:
            "Upload the hospitality-booking-core folder to /wp-content/plugins/ and activate it under Plugins in WordPress. This registers Accommodations, Bookings, taxonomies, and tables for nightly availability and blocked dates.",
        },
        {
          step: "2",
          title: "Configure currency, privacy, payments, emails & Schema.org",
          description:
            "Go to Accommodations → Settings to configure currency code and symbol, separators and decimals, GDPR consent (with an automatic link to your Privacy Policy page), Pay at property label and instructions, email templates, and Schema.org JSON-LD.",
        },
        {
          step: "3",
          title: "Create accommodation profiles, types & amenities",
          description:
            "Go to Accommodations → Add New Accommodation, add title, description, featured image, and excerpt, fill in Accommodation Details (base nightly rate, max adults, max children, total units, minimum nights, size in sqm), and assign Accommodation Types and Amenities.",
        },
        {
          step: "4",
          title: "Publish the block and shortcodes on your pages",
          description:
            "Add the Accommodations List block and the search, booking form, and accommodation details shortcodes to your pages to start receiving booking requests.",
        },
      ],
      workflowsEyebrow: "Section 2 · Daily operations",
      workflowsTitle: "Guest and property workflows",
      workflowsSubtitle:
        "From date searches on your site to managing bookings, date blocks, and the calendar in wp-admin.",
      workflows: [
        {
          badge: "Workflow 1 · Guest journey",
          title: "How a guest searches dates and submits a booking request",
          steps: [
            "In the search form, the guest selects Check-in, Check-out, Adults, and Children and clicks «Check availability».",
            "The plugin verifies valid dates, guest capacity, and free units across every night of the stay, calculating the total stay price.",
            "Clicking «Select accommodation» opens the accommodation page with check-in, check-out, adults, and children prefilled in the booking form (shown on single accommodation pages or when a valid room_id is set).",
            "The guest fills in Full name, Email, Phone (optional), Payment method, and Notes (optional), accepts the privacy consent if enabled, and submits the request, receiving the booking ID on screen and email notifications.",
          ],
        },
        {
          badge: "Workflow 2 · Bookings, statuses & nights",
          title: "How to manage bookings in wp-admin and release or restore nights",
          steps: [
            "Open Bookings in the WordPress menu to view requests with accommodation, check-in and check-out dates, guest details, total, and status.",
            "Use the «Confirm» or «Cancel» quick row actions directly in the list, or open a booking to change Booking status across Pending, Confirmed, Cancelled, and Completed and view full details (including UTC privacy consent timestamp if recorded).",
            "Moving a booking to Cancelled automatically releases its blocked nights so dates become available again for new requests.",
            "Moving a booking out of Cancelled back to Pending or Confirmed re-checks availability: if dates or units are no longer available, the restore is reverted with a conflict notice; if available, nights are re-blocked and the guest receives the status update email.",
          ],
        },
        {
          badge: "Workflow 3 · Blocked dates & monthly calendar",
          title: "How to block dates for maintenance or closures and read the calendar",
          steps: [
            "Go to Bookings → Blocked Dates to add a block specifying Accommodation, Start date (inclusive), End date (check-out), Units to block, and Reason (optional, such as maintenance or seasonal closure), or click «Remove» on an existing block.",
            "Go to Bookings → Calendar to inspect the monthly grid of published accommodations with previous/next month navigation and highlighting for today and weekends.",
            "Each calendar cell displays active bookings (Pending, Confirmed, Completed) linking to their edit screen, or manually blocked nights.",
          ],
        },
      ],
      toolsEyebrow: "Section 3 · Page publishing",
      toolsTitle: "Adding blocks and shortcodes to pages",
      toolsSubtitlePrefix: "In the WordPress block editor you can insert the ",
      toolsSubtitleBlockName: "Accommodations List",
      toolsSubtitleSuffix: " block or use the shortcodes below.",
      toolsReference: [
        {
          name: "Block «Accommodations List» (hcore/rooms-list)",
          usage:
            "Displays published accommodations directly in the WordPress block editor without writing code.",
          attributes: [
            {
              key: "Vertical or horizontal layout",
              desc: "Switch between vertical and horizontal layout and configure block options in the editor.",
            },
            {
              key: "Show price, capacity & excerpt",
              desc: "Toggle display of base nightly rate, max adults/children, and excerpt.",
            },
            {
              key: "Booking page URL (optional)",
              desc: "When set, «Book now» links to that URL with hcore_room_id and #hcore-booking-form; when empty, it links to the accommodation page.",
            },
          ],
        },
        {
          name: "[hcore_availability_search]",
          usage:
            "Renders the availability search form (Check-in, Check-out, Adults, Children) and matching accommodations with calculated stay totals.",
          attributes: [
            {
              key: 'booking_page_url="https://yoursite.com/book/"',
              desc: "Shortcode attribute accepted to customize search context.",
            },
            {
              key: 'class="home-search"',
              desc: "Adds a custom CSS class to the search wrapper.",
            },
          ],
        },
        {
          name: "[hcore_booking_form]",
          usage:
            "Renders the booking request form. Shown on a published single accommodation page or when a valid room_id is provided.",
          attributes: [
            {
              key: 'room_id="42"',
              desc: "Targets a specific published accommodation post ID.",
            },
            {
              key: 'class="booking-form-custom"',
              desc: "Adds a custom CSS class to the booking wrapper.",
            },
          ],
        },
        {
          name: "[hcore_room_meta]",
          usage:
            "Displays populated accommodation details (accommodation type, base nightly rate, max adults, max children, minimum stay, size in sqm, available units when greater than 1, and amenities).",
          attributes: [
            {
              key: 'room_id="42"',
              desc: "Optional: if omitted on a single accommodation page, it automatically detects the current accommodation.",
            },
            {
              key: 'class="room-specs"',
              desc: "Adds a custom CSS class to the specification list.",
            },
          ],
        },
      ],
      customEyebrow: "Section 4 · Emails & appearance",
      customTitle: "Email placeholders and CSS customization",
      customSubtitlePrefix: "Under ",
      customSubtitleSettings: "Accommodations → Settings",
      customSubtitleSuffix:
        " you can customize subject and body templates (admin new booking, guest received, booking confirmed, and booking cancelled) using these placeholders:",
      placeholdersLabel: "Available email placeholders",
      cssLabelPrefix: "CSS variables in ",
      cssLabelPath: "Appearance → Customize → Additional CSS",
      footerLabel: "Hospitality Booking Core — User Manual",
    },
  },
};
