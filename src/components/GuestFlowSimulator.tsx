"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

interface SimRoom {
  id: string;
  nameIt: string;
  nameEn: string;
  metaIt: string;
  metaEn: string;
  rate: number;
  maxAdults: number;
  maxChildren: number;
  minNights: number;
  unitsLeft: number;
}

const SIM_ROOMS: SimRoom[] = [
  {
    id: "deluxe",
    nameIt: "Suite Giardino con Terrazza",
    nameEn: "Garden Suite with Terrace",
    metaIt: "28 mq · Colazione inclusa · Wi-Fi",
    metaEn: "28 sqm · Breakfast included · Wi-Fi",
    rate: 120,
    maxAdults: 2,
    maxChildren: 1,
    minNights: 2,
    unitsLeft: 2,
  },
  {
    id: "family",
    nameIt: "Appartamento Panoramico Family",
    nameEn: "Panoramic Family Apartment",
    metaIt: "46 mq · Cucina attrezzata · 2 ambienti",
    metaEn: "46 sqm · Equipped kitchen · 2 rooms",
    rate: 165,
    maxAdults: 4,
    maxChildren: 2,
    minNights: 2,
    unitsLeft: 1,
  },
  {
    id: "classic",
    nameIt: "Camera Matrimoniale Classic",
    nameEn: "Classic Double Room",
    metaIt: "20 mq · Bagno privato · Aria condizionata",
    metaEn: "20 sqm · Private bathroom · A/C",
    rate: 90,
    maxAdults: 2,
    maxChildren: 0,
    minNights: 1,
    unitsLeft: 3,
  },
];

export function GuestFlowSimulator() {
  const { locale } = useLocale();
  const isIt = locale === "it";

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [checkIn, setCheckIn] = useState("2026-07-14");
  const [checkOut, setCheckOut] = useState("2026-07-17");
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [selectedRoomId, setSelectedRoomId] = useState<string>("deluxe");
  const [guestName, setGuestName] = useState("Marco Rossi");
  const [guestEmail, setGuestEmail] = useState("marco.rossi@example.com");
  const [privacyAccepted, setPrivacyAccepted] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const nights = useMemo(() => {
    const start = new Date(checkIn + "T00:00:00");
    const end = new Date(checkOut + "T00:00:00");
    const diff = Math.round((end.getTime() - start.getTime()) / 86400000);
    return Number.isFinite(diff) && diff > 0 ? diff : 3;
  }, [checkIn, checkOut]);

  const compatibleRooms = useMemo(() => {
    return SIM_ROOMS.filter(
      (r) =>
        adults <= r.maxAdults &&
        childrenCount <= r.maxChildren &&
        nights >= r.minNights
    );
  }, [adults, childrenCount, nights]);

  const activeRoom = useMemo(() => {
    return (
      compatibleRooms.find((r) => r.id === selectedRoomId) ||
      compatibleRooms[0] ||
      SIM_ROOMS[0]
    );
  }, [compatibleRooms, selectedRoomId]);

  const totalPrice = activeRoom.rate * nights;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);
    if (compatibleRooms.length > 0 && !compatibleRooms.some((r) => r.id === selectedRoomId)) {
      setSelectedRoomId(compatibleRooms[0].id);
    }
    setStep(2);
  };

  const handleSelectRoom = (id: string) => {
    setSelectedRoomId(id);
    setSubmitted(false);
    setStep(3);
  };

  const handleConfirmRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
  };

  return (
    <div className="sim-shell">
      <div className="sim-topbar">
        <div className="sim-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="sim-url">
          {isIt
            ? "tuosito.it · Anteprima live flusso ospite"
            : "yoursite.com · Live guest flow preview"}
        </span>
        <div className="sim-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={step === 1}
            className={`sim-tab${step === 1 ? " is-active" : ""}`}
            onClick={() => {
              setSubmitted(false);
              setStep(1);
            }}
          >
            {isIt ? "1. Ricerca date" : "1. Date search"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={step === 2}
            className={`sim-tab${step === 2 ? " is-active" : ""}`}
            onClick={() => {
              setSubmitted(false);
              setStep(2);
            }}
          >
            {isIt ? "2. Alloggi liberi" : "2. Available rooms"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={step === 3}
            className={`sim-tab${step === 3 ? " is-active" : ""}`}
            onClick={() => setStep(3)}
          >
            {isIt ? "3. Modulo precompilato" : "3. Prefilled form"}
          </button>
        </div>
      </div>

      <div className="sim-body">
        {step === 1 && (
          <form className="sim-search-form" onSubmit={handleSearch}>
            <div className="sim-fields">
              <label className="sim-field">
                <span>Check-in</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                />
              </label>
              <label className="sim-field">
                <span>Check-out</span>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                />
              </label>
              <label className="sim-field">
                <span>{isIt ? "Adulti" : "Adults"}</span>
                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
              <label className="sim-field">
                <span>{isIt ? "Bambini" : "Children"}</span>
                <select
                  value={childrenCount}
                  onChange={(e) => setChildrenCount(Number(e.target.value))}
                >
                  {[0, 1, 2].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="sim-search-footer">
              <span className="sim-hint">
                {isIt
                  ? `${nights} notti selezionate · Calcolo automatico su tariffe e capienza`
                  : `${nights} nights selected · Automatic check on rates & capacity`}
              </span>
              <button type="submit" className="btn btn-primary btn-sm">
                {isIt ? "Verifica disponibilità →" : "Check availability →"}
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <div className="sim-results">
            <div className="sim-results-bar">
              <span>
                <strong>
                  {checkIn} → {checkOut}
                </strong>{" "}
                ({nights} {isIt ? "notti" : "nights"} · {adults}{" "}
                {isIt ? "adulti" : "adults"}
                {childrenCount > 0
                  ? `, ${childrenCount} ${isIt ? "bambini" : "children"}`
                  : ""}
                )
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setStep(1)}
              >
                {isIt ? "Modifica date" : "Edit dates"}
              </button>
            </div>

            {compatibleRooms.length === 0 ? (
              <div className="sim-empty">
                <p>
                  {isIt
                    ? "Nessun alloggio compatibile con questi parametri (prova a ridurre gli ospiti o aumentare le notti)."
                    : "No accommodation matches these parameters (try fewer guests or more nights)."}
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setStep(1)}
                >
                  {isIt ? "Torna alla ricerca" : "Back to search"}
                </button>
              </div>
            ) : (
              <div className="sim-room-list">
                {compatibleRooms.map((room) => (
                  <div key={room.id} className="sim-room-card">
                    <div>
                      <div className="sim-room-head">
                        <strong>{isIt ? room.nameIt : room.nameEn}</strong>
                        <span className="sim-unit-pill">
                          {isIt
                            ? `${room.unitsLeft} unità libere`
                            : `${room.unitsLeft} units left`}
                        </span>
                      </div>
                      <p className="sim-room-meta">
                        {isIt ? room.metaIt : room.metaEn}
                      </p>
                    </div>
                    <div className="sim-room-cta">
                      <div className="sim-price">
                        <strong>€ {room.rate * nights}</strong>
                        <span>
                          {isIt
                            ? `totale ${nights} notti (€${room.rate}/notte)`
                            : `total ${nights} nights (€${room.rate}/night)`}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handleSelectRoom(room.id)}
                      >
                        {isIt ? "Seleziona alloggio" : "Select room"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="sim-booking">
            <div className="sim-summary-strip">
              <div>
                <span className="sim-summary-kicker">
                  {isIt ? "Dati precompilati dalla ricerca" : "Prefilled from search"}
                </span>
                <strong>{isIt ? activeRoom.nameIt : activeRoom.nameEn}</strong>
                <span>
                  {checkIn} → {checkOut} · {nights} {isIt ? "notti" : "nights"} ·{" "}
                  {adults} {isIt ? "adulti" : "adults"}
                </span>
              </div>
              <div className="sim-summary-total">
                <span>{isIt ? "Totale soggiorno" : "Stay total"}</span>
                <strong>€ {totalPrice}</strong>
              </div>
            </div>

            {submitted ? (
              <div className="sim-success">
                <p className="sim-success-title">
                  {isIt
                    ? "✓ Richiesta #1048 inviata · Notti bloccate automaticamente"
                    : "✓ Request #1048 submitted · Nights blocked automatically"}
                </p>
                <p>
                  {isIt
                    ? `Email di riepilogo inviata a ${guestEmail} e notifica registrata in Prenotazioni (stato: In attesa) con pagamento in struttura.`
                    : `Summary email sent to ${guestEmail} and booking logged in wp-admin (status: Pending) with Pay at Property.`}
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleReset}
                >
                  {isIt ? "Ripeti simulazione" : "Replay simulation"}
                </button>
              </div>
            ) : (
              <form className="sim-booking-form" onSubmit={handleConfirmRequest}>
                <div className="sim-fields sim-fields-2">
                  <label className="sim-field">
                    <span>{isIt ? "Nome completo" : "Full name"}</span>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      required
                    />
                  </label>
                  <label className="sim-field">
                    <span>Email</span>
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      required
                    />
                  </label>
                </div>
                <label className="sim-check">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    required
                  />
                  <span>
                    {isIt
                      ? "Accetto l'informativa sulla privacy (GDPR)"
                      : "I accept the Privacy Policy (GDPR)"}
                  </span>
                </label>
                <div className="sim-search-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setStep(2)}
                  >
                    {isIt ? "← Cambia alloggio" : "← Change room"}
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    {isIt ? "Invia richiesta diretta" : "Send direct request"}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
