import type { Locale } from "./LocaleProvider";

export interface FeatureItem {
  badge: string;
  title: string;
  description: string;
}

export interface TimelineStepItem {
  number: string;
  badge: string;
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
    navLinks: {
      demo: string;
      flow: string;
      features: string;
      faq: string;
    };
    heroBadge: string;
    heroTitle: string;
    heroLead: string;
    primaryCta: string;
    secondaryCta: string;
    proofItems: { value: string; label: string }[];
    demoEyebrow: string;
    demoTitle: string;
    demoSubtitle: string;
    flowEyebrow: string;
    flowTitle: string;
    flowSubtitle: string;
    timelineSteps: TimelineStepItem[];
    featuresEyebrow: string;
    featuresTitle: string;
    featuresSubtitle: string;
    keyFeatures: FeatureItem[];
    ctaBannerTitle: string;
    ctaBannerSubtitle: string;
    ctaBannerButton: string;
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
      siteTitle:
        "Hospitality Booking Core — Prenotazioni dirette su WordPress senza commissioni",
      siteDescription:
        "Trasforma il tuo sito WordPress in un canale diretto per B&B, case vacanza, affittacamere e piccoli hotel: ricerca disponibilità, modulo precompilato, calendario e email automatiche.",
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
      navLinks: {
        demo: "Demo live",
        flow: "Come funziona",
        features: "Vantaggi",
        faq: "FAQ",
      },
      heroBadge: "Plugin WordPress Gratuito · Zero Commissioni",
      heroTitle:
        "Trasforma le visite al tuo sito in richieste di prenotazione dirette.",
      heroLead:
        "Niente intermediari, zero commissioni e nessuna doppia prenotazione: l'ospite verifica le date, vede il totale del soggiorno e invia la richiesta precompilata direttamente nella tua bacheca WordPress.",
      primaryCta: "Prova il flusso ospite",
      secondaryCta: "Manuale d'uso",
      proofItems: [
        { value: "0%", label: "Commissioni sulle richieste dirette" },
        { value: "Notte × Notte", label: "Controllo anti-overbooking e multi-unità" },
        { value: "100% Nativo", label: "Blocchi Gutenberg, shortcode ed email" },
      ],
      demoEyebrow: "Demo interattiva",
      demoTitle: "Prova l'esperienza del tuo ospite in 3 click",
      demoSubtitle:
        "Simula una ricerca reale: scegli date e ospiti, confronta gli alloggi liberi con totale calcolato e invia una richiesta precompilata.",
      flowEyebrow: "Dal click al check-in",
      flowTitle: "Come funziona in 3 passaggi",
      flowSubtitle:
        "Un flusso lineare che riduce telefonate incomplete e ti lascia il pieno controllo in WordPress.",
      timelineSteps: [
        {
          number: "01",
          badge: "Sul tuo sito",
          title: "L'ospite cerca e sceglie",
          description:
            "Imposta check-in, check-out e ospiti: vede solo gli alloggi liberi con soggiorno minimo rispettato e totale notti già calcolato.",
        },
        {
          number: "02",
          badge: "Automatico",
          title: "Richiesta inviata e notti impegnate",
          description:
            "Il modulo si apre già precompilato; all'invio le singole notti vengono bloccate per evitare sovrapposizioni e partono le email.",
        },
        {
          number: "03",
          badge: "In WordPress",
          title: "Confermi dal calendario",
          description:
            "Gestisci stati (In attesa, Confermata, Annullata), blocchi manuali per manutenzione e griglia mensile in un click.",
        },
      ],
      featuresEyebrow: "Perché sceglierlo",
      featuresTitle: "Tutto ciò che serve per vendere soggiorni dal tuo sito",
      featuresSubtitle:
        "Pensato per B&B, affittacamere, case vacanza e piccole strutture ricettive che vogliono semplicità e controllo.",
      keyFeatures: [
        {
          badge: "Conversione",
          title: "Zero attriti per l'ospite",
          description:
            "Date, adulti e bambini passano automaticamente dalla ricerca alla scheda alloggio: meno campi da riscrivere, più richieste complete.",
        },
        {
          badge: "Disponibilità",
          title: "Stop alle doppie prenotazioni",
          description:
            "Controllo notte per notte su unità multiple e rilascio istantaneo delle date se una richiesta viene annullata.",
        },
        {
          badge: "Controllo",
          title: "Calendario mensile e blocchi date",
          description:
            "Visualizzi l'occupazione a colpo d'occhio e chiudi camere o intervalli per manutenzione o uso privato.",
        },
        {
          badge: "Conformità & SEO",
          title: "GDPR, email brandizzate e Schema.org",
          description:
            "Consenso privacy integrato, pagamento in struttura, notifiche personalizzabili con segnaposto e dati strutturati per Google.",
        },
      ],
      ctaBannerTitle: "Pronto ad attivare le prenotazioni dirette sul tuo sito?",
      ctaBannerSubtitle:
        "Configura alloggi, tariffe ed email in pochi minuti seguendo la guida rapida passo-passo.",
      ctaBannerButton: "Apri la guida di avvio rapido →",
      faqEyebrow: "Domande frequenti",
      faqTitle: "Risposte rapide prima di iniziare",
      faqSubtitle:
        "I dubbi più comuni su tema, multi-unità, blocco date e GDPR.",
      faqs: [
        {
          question: "Serve un tema WordPress particolare per usare il plugin?",
          answer:
            "No. Funziona con qualsiasi tema WordPress standard e offre variabili CSS per allineare colori, bordi e arrotondamenti all'identità del tuo sito.",
        },
        {
          question: "Come evita le sovrapposizioni sulle stesse date?",
          answer:
            "Ogni prenotazione attiva blocca le singole notti tra check-in e check-out. In caso di annullamento le notti tornano subito libere; in caso di ripristino il sistema verifica che non ci siano conflitti.",
        },
        {
          question: "Gestisce più camere uguali e chiusure per manutenzione?",
          answer:
            "Sì: imposti il numero di unità totali per ogni alloggio e puoi aggiungere blocchi date manuali per manutenzione, uso privato o chiusura stagionale.",
        },
        {
          question: "Include consenso GDPR, email automatiche e Schema.org?",
          answer:
            "Sì: casella privacy con link automatico alla Privacy Policy, modelli email personalizzabili con segnaposto, pagamento in struttura e markup Schema.org attivabile dalle impostazioni.",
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
        "Hospitality Booking Core — Direct WordPress Bookings Without Commissions",
      siteDescription:
        "Turn your WordPress site into a direct booking channel for B&Bs, vacation rentals, guesthouses, and small hotels: availability search, prefilled form, calendar, and automated emails.",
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
      navLinks: {
        demo: "Live demo",
        flow: "How it works",
        features: "Benefits",
        faq: "FAQ",
      },
      heroBadge: "Free WordPress Plugin · Zero Commissions",
      heroTitle:
        "Turn website visitors into direct stay requests.",
      heroLead:
        "No middlemen, zero commissions, and no double bookings: guests check real-time dates, see their stay total, and submit a prefilled request straight into your WordPress dashboard.",
      primaryCta: "Try guest flow",
      secondaryCta: "User manual",
      proofItems: [
        { value: "0%", label: "Commission fees on direct requests" },
        { value: "Night × Night", label: "Anti-overbooking & multi-unit engine" },
        { value: "100% Native", label: "Gutenberg blocks, shortcodes & emails" },
      ],
      demoEyebrow: "Interactive demo",
      demoTitle: "Experience your guest's journey in 3 clicks",
      demoSubtitle:
        "Test a real stay search: pick dates and guests, compare available accommodations with calculated totals, and send a prefilled request.",
      flowEyebrow: "From click to check-in",
      flowTitle: "How it works in 3 steps",
      flowSubtitle:
        "A streamlined flow that eliminates incomplete inquiries and keeps you in full control inside WordPress.",
      timelineSteps: [
        {
          number: "01",
          badge: "On your site",
          title: "Guest searches & picks",
          description:
            "Sets check-in, check-out, and guests: sees only available accommodations matching minimum stay rules with nightly totals calculated.",
        },
        {
          number: "02",
          badge: "Automated",
          title: "Request sent & nights held",
          description:
            "The booking form opens prefilled; on submit, individual nights are locked to prevent overlaps and email alerts go out.",
        },
        {
          number: "03",
          badge: "In WordPress",
          title: "Confirm from the calendar",
          description:
            "Manage statuses (Pending, Confirmed, Cancelled), manual maintenance blocks, and the monthly grid in one click.",
        },
      ],
      featuresEyebrow: "Why choose it",
      featuresTitle: "Everything you need to sell stays directly from your site",
      featuresSubtitle:
        "Built for B&Bs, guesthouses, vacation rentals, and small properties seeking speed and clarity.",
      keyFeatures: [
        {
          badge: "Conversion",
          title: "Frictionless guest experience",
          description:
            "Dates, adults, and children carry over automatically from search to the accommodation form—fewer fields to retype, more completed requests.",
        },
        {
          badge: "Availability",
          title: "Stop double bookings",
          description:
            "Night-by-night tracking across multiple units with instant date release whenever a booking is cancelled.",
        },
        {
          badge: "Control",
          title: "Monthly calendar & date blocks",
          description:
            "Inspect occupancy at a glance and block rooms or date ranges for maintenance, private use, or seasonal closures.",
        },
        {
          badge: "Compliance & SEO",
          title: "GDPR, branded emails & Schema.org",
          description:
            "Built-in privacy consent, Pay at Property option, customizable placeholder emails, and Google-ready structured data.",
        },
      ],
      ctaBannerTitle: "Ready to launch direct bookings on your WordPress site?",
      ctaBannerSubtitle:
        "Set up accommodations, nightly rates, and email templates in minutes with our step-by-step quickstart.",
      ctaBannerButton: "Open the quickstart guide →",
      faqEyebrow: "Frequently asked questions",
      faqTitle: "Quick answers before getting started",
      faqSubtitle:
        "Key details on theme compatibility, multi-unit rooms, date blocks, and GDPR.",
      faqs: [
        {
          question: "Do I need a special WordPress theme to use the plugin?",
          answer:
            "No. It works with standard WordPress themes and provides CSS variables to align colors, borders, and radius with your brand.",
        },
        {
          question: "How does it prevent overlapping bookings on the same dates?",
          answer:
            "Every active booking locks individual nights from check-in to check-out. Cancelling a booking automatically frees those nights; restoring it checks for conflicts first.",
        },
        {
          question: "Can it manage identical rooms and maintenance closures?",
          answer:
            "Yes: configure Total Units per accommodation and add manual date blocks for maintenance, private use, or off-season closures.",
        },
        {
          question: "Are GDPR consent, custom emails, and Schema.org included?",
          answer:
            "Yes: explicit privacy consent linked to your Privacy Policy page, customizable email templates with placeholders, Pay at Property, and optional Schema.org JSON-LD.",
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
