import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentazione — Hospitality Booking Core",
  description:
    "Manuale tecnico di Hospitality Booking Core: installazione, shortcode [hcore_availability_search] e [hcore_booking_form], variabili CSS e hook.",
};

export default function DocsPage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <Link href="/" className="brand">
            Hospitality Booking Core
          </Link>
          <nav className="nav" aria-label="Navigazione documentazione">
            <Link href="/">← Torna alla presentazione</Link>
            <a href="#shortcode">Shortcode</a>
            <a href="#css">Stile CSS</a>
          </nav>
        </div>
      </header>

      <main className="section">
        <div className="container" style={{ maxWidth: "820px" }}>
          <p className="badge">Manuale Docs · v0.1.0</p>
          <h1>Documentazione Hospitality Booking Core</h1>
          <p className="hero-lead">
            Guida rapida all&apos;integrazione degli shortcode, alla
            personalizzazione grafica tramite variabili CSS e all&apos;uso dei
            parametri URL nel plugin <code>hospitality-booking-core</code>.
          </p>

          <hr style={{ border: 0, borderTop: "1px solid var(--border)", margin: "2rem 0" }} />

          <section id="shortcode" style={{ marginBottom: "2.5rem" }}>
            <h2>Shortcode disponibili</h2>
            <p>
              Il plugin registra due shortcode frontend che caricano il foglio di
              stile <code>hcore-public.css</code> solo nelle pagine in cui
              vengono inseriti.
            </p>

            <div className="shortcode-card" style={{ marginTop: "1.25rem" }}>
              <h3>
                1. Ricerca disponibilità: <code>[hcore_availability_search]</code>
              </h3>
              <p style={{ marginBottom: "0.75rem" }}>
                Mostra il form di ricerca per check-in, check-out, adulti e
                bambini. Dopo l&apos;invio elenca gli alloggi liberi compatibili con
                la capienza, calcola il totale per le notti selezionate e genera
                il pulsante <em>Seleziona alloggio</em>.
              </p>
              <p style={{ marginBottom: "0.5rem" }}>
                <strong>Attributi supportati:</strong>
              </p>
              <ul>
                <li>
                  <code>booking_page_url</code> <em>(string, opzionale)</em>: URL
                  della pagina che contiene <code>[hcore_booking_form]</code>. Se
                  omesso, rimanda alla pagina corrente con ancora{" "}
                  <code>#hcore-booking-form</code>.
                </li>
                <li>
                  <code>class</code> <em>(string, opzionale)</em>: classe CSS
                  aggiuntiva applicata al contenitore{" "}
                  <code>.hcore-search-wrapper</code>.
                </li>
              </ul>
              <pre
                style={{
                  background: "var(--surface-alt)",
                  padding: "0.85rem 1rem",
                  borderRadius: "8px",
                  overflowX: "auto",
                  marginTop: "0.75rem",
                }}
              >
                <code>{`[hcore_availability_search]\n[hcore_availability_search booking_page_url="https://tuosito.it/prenota/" class="ricerca-home"]`}</code>
              </pre>
            </div>

            <div className="shortcode-card" style={{ marginTop: "1.25rem" }}>
              <h3>
                2. Modulo di prenotazione: <code>[hcore_booking_form]</code>
              </h3>
              <p style={{ marginBottom: "0.75rem" }}>
                Mostra il form di richiesta prenotazione protetto da nonce e
                gestito tramite <code>admin-post.php</code>, con messaggi
                automatici di conferma o errore.
              </p>
              <p style={{ marginBottom: "0.5rem" }}>
                <strong>Attributi supportati:</strong>
              </p>
              <ul>
                <li>
                  <code>room_id</code> <em>(int, opzionale)</em>: preseleziona uno
                  specifico alloggio (<code>hcore_room</code>). Se omesso, rileva
                  automaticamente l&apos;alloggio corrente nella scheda singola
                  oppure legge <code>?hcore_room_id=...</code> dalla URL.
                </li>
                <li>
                  <code>class</code> <em>(string, opzionale)</em>: classe CSS
                  aggiuntiva applicata al contenitore{" "}
                  <code>.hcore-booking-wrapper</code>.
                </li>
              </ul>
              <p style={{ marginBottom: "0.5rem" }}>
                <strong>Parametri URL supportati per la precompilazione:</strong>{" "}
                <code>hcore_room_id</code>, <code>hcore_check_in</code>{" "}
                (<code>YYYY-MM-DD</code>), <code>hcore_check_out</code>{" "}
                (<code>YYYY-MM-DD</code>), <code>hcore_adults</code>,{" "}
                <code>hcore_children</code>.
              </p>
              <pre
                style={{
                  background: "var(--surface-alt)",
                  padding: "0.85rem 1rem",
                  borderRadius: "8px",
                  overflowX: "auto",
                  marginTop: "0.75rem",
                }}
              >
                <code>{`[hcore_booking_form]\n[hcore_booking_form room_id="42" class="form-camera"]`}</code>
              </pre>
            </div>
          </section>

          <section id="css">
            <h2>Personalizzazione stile (variabili CSS)</h2>
            <p>
              Entrambi gli shortcode espongono custom properties CSS sovrascrivibili
              dal tema o in <em>Aspetto → Personalizza → CSS aggiuntivo</em>:
            </p>
            <pre
              style={{
                background: "var(--surface-alt)",
                padding: "0.85rem 1rem",
                borderRadius: "8px",
                overflowX: "auto",
              }}
            >
              <code>{`.hcore-search-wrapper,\n.hcore-booking-wrapper {\n  --hcore-accent: #1d4ed8;\n  --hcore-accent-hover: #1e40af;\n  --hcore-surface: #ffffff;\n  --hcore-surface-alt: #f8fafc;\n  --hcore-text: #0f172a;\n  --hcore-border: #cbd5e1;\n  --hcore-radius: 8px;\n}`}</code>
            </pre>
          </section>
        </div>
      </main>
    </div>
  );
}