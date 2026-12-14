import Link from "next/link";
import { PageHeader } from "@/components/page-header";

// Seite bei jedem Request neu rendern, damit "heute" immer aktuell ist
// und abgelaufene Termine automatisch verschwinden.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Training",
  description:
    "Trainingszeiten, Gruppen, Trainer und Ferienregelung des VTCL am Trialplatz Luzern.",
};

type Session = {
  time: string;
  group: string;
  level: string;
};

const sessions: Session[] = [
  { time: "17:00 – 18:00 Uhr", group: "Kidz · Toddler · Anfänger", level: "Einstieg & Grundlagen" },
  { time: "18:15 – 19:30 Uhr", group: "Grössere Kidz · Rookies · Erwachsene", level: "Rookie bis Advanced, alle Levels" },
];

type PlanRow = {
  date: string;
  // Für Einzeltage: ISO-Datum. Für Zeiträume: ISO-Datum des Enddatums
  // (damit der Eintrag bis einschließlich letztem Ferientag sichtbar bleibt).
  iso: string;
  kw?: string;
  // Trainer:in für den frühen Block (17:00 – 18:00) und den späten Block (18:15 – 19:30).
  frueh?: string;
  spaet?: string;
  note?: string;
  type?: "ferien" | "wettkampf" | "vereinstermin";
};

const planAprilMai: PlanRow[] = [
  { date: "Mi, 01.04.", iso: "2026-04-01", kw: "14", frueh: "tbd", spaet: "tbd" },
  { date: "Mi, 08.04.", iso: "2026-04-08", kw: "15", note: "Osterferien", type: "ferien" },
  { date: "Mi, 15.04.", iso: "2026-04-15", kw: "16", note: "Osterferien", type: "ferien" },
  { date: "So, 19.04.", iso: "2026-04-19", note: "Wettkampf Malvaglia", type: "wettkampf" },
  { date: "Mi, 22.04.", iso: "2026-04-22", kw: "17", frueh: "tbd", spaet: "tbd" },
  { date: "Mi, 29.04.", iso: "2026-04-29", kw: "18", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 06.05.", iso: "2026-05-06", kw: "19", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 13.05.", iso: "2026-05-13", kw: "20", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 20.05.", iso: "2026-05-20", kw: "21", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 27.05.", iso: "2026-05-27", kw: "22", frueh: "Debi", spaet: "Debi" },
];

const planJuniJuli: PlanRow[] = [
  { date: "Mi, 03.06.", iso: "2026-06-03", kw: "23", frueh: "René", spaet: "–" },
  { date: "Sa, 06.06.", iso: "2026-06-06", note: "Wettkampf Valbirse", type: "wettkampf" },
  { date: "Mi, 10.06.", iso: "2026-06-10", kw: "24", frueh: "René", spaet: "–" },
  { date: "Mi, 17.06.", iso: "2026-06-17", kw: "25", frueh: "René", spaet: "–" },
  { date: "Mi, 24.06.", iso: "2026-06-24", kw: "26", frueh: "Debi", spaet: "Debi" },
  { date: "So, 28.06.", iso: "2026-06-28", note: "Wettkampf Delémont", type: "wettkampf" },
  { date: "Mi, 01.07.", iso: "2026-07-01", kw: "27", frueh: "Debi", spaet: "Debi" },
  // Sommerferien: Enddatum als iso, damit der Eintrag bis zum letzten Ferientag sichtbar bleibt.
  { date: "04.07. – 16.08.", iso: "2026-08-16", note: "Sommerferien – Spezialtraining", type: "ferien" },
];

// Trainings nach den Sommerferien. Trainerzuteilung aus Debis Plan:
// "Debi" = Debi ist im Training, "tbd" = Debi weg (z.B. Wettkampf/Camp), Trainer noch offen.
const planAugDez: PlanRow[] = [
  { date: "Mi, 19.08.", iso: "2026-08-19", kw: "34", frueh: "René", spaet: "tbd", note: "Kids- & Jugendtraining zusammengelegt" },
  { date: "Mi, 26.08.", iso: "2026-08-26", kw: "35", frueh: "René", spaet: "tbd", note: "Kids- & Jugendtraining zusammengelegt" },
  { date: "Mi, 02.09.", iso: "2026-09-02", kw: "36", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 09.09.", iso: "2026-09-09", kw: "37", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 16.09.", iso: "2026-09-16", kw: "38", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 23.09.", iso: "2026-09-23", kw: "39", frueh: "Debi", spaet: "Debi" },
  // Herbstferien: Enddatum als iso, damit der Eintrag bis zum letzten Ferientag sichtbar bleibt.
  { date: "26.09. – 11.10.", iso: "2026-10-11", note: "Herbstferien – Spezialtraining", type: "ferien" },
  { date: "Mi, 14.10.", iso: "2026-10-14", kw: "42", frueh: "René", spaet: "tbd", note: "Kids- & Jugendtraining zusammengelegt" },
  { date: "Mi, 21.10.", iso: "2026-10-21", kw: "43", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 28.10.", iso: "2026-10-28", kw: "44", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 04.11.", iso: "2026-11-04", kw: "45", frueh: "René", spaet: "tbd", note: "Kids- & Jugendtraining zusammengelegt" },
  { date: "Mi, 11.11.", iso: "2026-11-11", kw: "46", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 18.11.", iso: "2026-11-18", kw: "47", frueh: "René", spaet: "tbd", note: "Kids- & Jugendtraining zusammengelegt" },
  { date: "Mi, 25.11.", iso: "2026-11-25", kw: "48", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 02.12.", iso: "2026-12-02", kw: "49", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 09.12.", iso: "2026-12-09", kw: "50", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 16.12.", iso: "2026-12-16", kw: "51", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 23.12.", iso: "2026-12-23", kw: "52", frueh: "Debi", spaet: "Debi" },
];

// Trainings 2027. Debi = Standard, René übernimmt einzelne Tage (beide Blöcke).
// Ferien gemäss Schulferien Kanton Luzern 2027, Feiertage trainingsfrei.
const planJanMaerz2027: PlanRow[] = [
  { date: "Mi, 06.01.", iso: "2027-01-06", kw: "1", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 13.01.", iso: "2027-01-13", kw: "2", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 20.01.", iso: "2027-01-20", kw: "3", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 27.01.", iso: "2027-01-27", kw: "4", frueh: "Debi", spaet: "Debi" },
  // Fasnachtsferien: Enddatum als iso, damit der Eintrag bis zum letzten Ferientag sichtbar bleibt.
  { date: "30.01. – 14.02.", iso: "2027-02-14", note: "Fasnachtsferien – Spezialtraining", type: "ferien" },
  { date: "Mi, 17.02.", iso: "2027-02-17", kw: "7", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 24.02.", iso: "2027-02-24", kw: "8", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 03.03.", iso: "2027-03-03", kw: "9", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 10.03.", iso: "2027-03-10", kw: "10", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 17.03.", iso: "2027-03-17", kw: "11", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 24.03.", iso: "2027-03-24", kw: "12", frueh: "René", spaet: "René" },
  // Osterferien: Enddatum als iso, damit der Eintrag bis zum letzten Ferientag sichtbar bleibt.
  { date: "26.03. – 11.04.", iso: "2027-04-11", note: "Osterferien – Spezialtraining", type: "ferien" },
];

const planAprJuni2027: PlanRow[] = [
  { date: "Mi, 14.04.", iso: "2027-04-14", kw: "15", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 21.04.", iso: "2027-04-21", kw: "16", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 28.04.", iso: "2027-04-28", kw: "17", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 05.05.", iso: "2027-05-05", kw: "18", frueh: "René", spaet: "René" },
  { date: "Mi, 12.05.", iso: "2027-05-12", kw: "19", frueh: "René", spaet: "René" },
  { date: "Mi, 19.05.", iso: "2027-05-19", kw: "20", frueh: "René", spaet: "René" },
  { date: "Mi, 26.05.", iso: "2027-05-26", kw: "21", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 02.06.", iso: "2027-06-02", kw: "22", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 09.06.", iso: "2027-06-09", kw: "23", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 16.06.", iso: "2027-06-16", kw: "24", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 23.06.", iso: "2027-06-23", kw: "25", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 30.06.", iso: "2027-06-30", kw: "26", frueh: "Debi", spaet: "Debi" },
];

const planJuliSept2027: PlanRow[] = [
  // Sommerferien: Enddatum als iso, damit der Eintrag bis zum letzten Ferientag sichtbar bleibt.
  { date: "03.07. – 15.08.", iso: "2027-08-15", note: "Sommerferien – Spezialtraining", type: "ferien" },
  { date: "Mi, 18.08.", iso: "2027-08-18", kw: "33", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 25.08.", iso: "2027-08-25", kw: "34", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 01.09.", iso: "2027-09-01", kw: "35", frueh: "René", spaet: "René" },
  { date: "Mi, 08.09.", iso: "2027-09-08", kw: "36", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 15.09.", iso: "2027-09-15", kw: "37", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 22.09.", iso: "2027-09-22", kw: "38", frueh: "René", spaet: "René" },
  // Herbstferien: Enddatum als iso, damit der Eintrag bis zum letzten Ferientag sichtbar bleibt.
  { date: "25.09. – 10.10.", iso: "2027-10-10", note: "Herbstferien – Spezialtraining", type: "ferien" },
];

const planOktDez2027: PlanRow[] = [
  { date: "Mi, 13.10.", iso: "2027-10-13", kw: "41", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 20.10.", iso: "2027-10-20", kw: "42", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 27.10.", iso: "2027-10-27", kw: "43", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 03.11.", iso: "2027-11-03", kw: "44", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 10.11.", iso: "2027-11-10", kw: "45", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 17.11.", iso: "2027-11-17", kw: "46", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 24.11.", iso: "2027-11-24", kw: "47", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 01.12.", iso: "2027-12-01", kw: "48", frueh: "Debi", spaet: "Debi" },
  { date: "Mi, 08.12.", iso: "2027-12-08", kw: "49", note: "Feiertag Maria Empfängnis – kein Training", type: "ferien" },
  { date: "Mi, 15.12.", iso: "2027-12-15", kw: "50", frueh: "Debi", spaet: "Debi" },
  // Weihnachtsferien: Enddatum als iso, damit der Eintrag bis zum letzten Ferientag sichtbar bleibt.
  { date: "18.12. – 02.01.", iso: "2028-01-02", note: "Weihnachtsferien – Spezialtraining", type: "ferien" },
];
// Vereinstermine (kein Training).
const planVereinstermine: PlanRow[] = [
  { date: "Fr, 19.03.2027", iso: "2027-03-19", note: "Generalversammlung VTCL", type: "vereinstermin" },
];

// Liefert den heutigen Tag als Date auf 00:00:00.
function startOfToday(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

// Filtert Plan-Zeilen auf alles ab heute.
function upcoming(rows: PlanRow[]): PlanRow[] {
  const today = startOfToday();
  return rows.filter((r) => new Date(r.iso) >= today);
}

export default function TrainingPage() {
  const today = startOfToday();
  const aprilMai = upcoming(planAprilMai);
  const juniJuli = upcoming(planJuniJuli);
  const augDez = upcoming(planAugDez);
  const janMaerz2027 = upcoming(planJanMaerz2027);
  const aprJuni2027 = upcoming(planAprJuni2027);
  const juliSept2027 = upcoming(planJuliSept2027);
  const oktDez2027 = upcoming(planOktDez2027);
  const vereinstermine = upcoming(planVereinstermine);
  const hasPlan =
    aprilMai.length > 0 ||
    juniJuli.length > 0 ||
    augDez.length > 0 ||
    janMaerz2027.length > 0 ||
    aprJuni2027.length > 0 ||
    juliSept2027.length > 0 ||
    oktDez2027.length > 0 ||
    vereinstermine.length > 0;

  // Ferien: Endedatum als ISO zum Filtern. Nur noch anzeigen solange laufend/zukünftig.
  const holidays = [
    {
      title: "Osterferien",
      dates: "FR 3. April – SO 19. April 2026",
      note: "Kein reguläres Training. Spezialtraining nach Absprache.",
      endIso: "2026-04-19",
    },
    {
      title: "Sommerferien",
      dates: "SA 4. Juli – SO 16. August 2026",
      note: "Spezialtrainings werden separat kommuniziert.",
      endIso: "2026-08-16",
    },
    {
      title: "Herbstferien",
      dates: "SA 26. September – SO 11. Oktober 2026",
      note: "Spezialtrainings werden separat kommuniziert.",
      endIso: "2026-10-11",
    },
    {
      title: "Fasnachtsferien 2027",
      dates: "SA 30. Januar – SO 14. Februar 2027",
      note: "Spezialtrainings werden separat kommuniziert.",
      endIso: "2027-02-14",
    },
    {
      title: "Osterferien 2027",
      dates: "FR 26. März – SO 11. April 2027",
      note: "Spezialtrainings werden separat kommuniziert.",
      endIso: "2027-04-11",
    },
    {
      title: "Sommerferien 2027",
      dates: "SA 3. Juli – SO 15. August 2027",
      note: "Spezialtrainings werden separat kommuniziert.",
      endIso: "2027-08-15",
    },
    {
      title: "Herbstferien 2027",
      dates: "SA 25. September – SO 10. Oktober 2027",
      note: "Spezialtrainings werden separat kommuniziert.",
      endIso: "2027-10-10",
    },
    {
      title: "Weihnachtsferien 2027/28",
      dates: "SA 18. Dezember 2027 – SO 2. Januar 2028",
      note: "Kein reguläres Training. Am Mi 8. Dezember 2027 (Maria Empfängnis) ebenfalls trainingsfrei.",
      endIso: "2028-01-02",
    },
  ].filter((h) => new Date(h.endIso) >= today);

  return (
    <>
      <PageHeader
        kicker="Training"
        title="Jeden Mittwoch am Trialplatz Luzern."
        subtitle="Zwei Trainingsblöcke, zwei Trainer, ein Platz. Wir trainieren fokussiert – mit Platz für Einsteiger*innen und ambitionierte Riders."
        video={{ src: "/training.mp4", objectPosition: "center 30%" }}
      />

      {/* Gruppen */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 pb-16 -mt-14">
        <div className="grid gap-5 md:grid-cols-2">
          {sessions.map((s) => (
            <div
              key={s.group}
              className="rounded-2xl bg-white p-8 shadow-lg shadow-slate-900/5 ring-1 ring-slate-100"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
                {s.time}
              </p>
              <h3 className="mt-3 text-2xl font-black text-ink">{s.group}</h3>
              <p className="mt-2 text-sm text-muted">{s.level}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-100 text-sm text-muted">
          <span className="font-semibold text-ink">Trainer:</span>{" "}
          Debi (Haupttrainer) & René (Co-Trainer). Zuteilung je Mittwoch
          siehe Trainingsplan.
        </div>
      </section>

      {/* Trainingsplan */}
      {hasPlan && (
        <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-16">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
                Trainingsplan 2026/27
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-ink">
                Kommende Trainings
              </h2>
            </div>
            <Legend />
          </div>

          {aprilMai.length > 0 && (
            <PlanTable title="April – Mai" rows={aprilMai} />
          )}
          {juniJuli.length > 0 && (
            <PlanTable title="Juni – Juli" rows={juniJuli} />
          )}
          {augDez.length > 0 && (
            <PlanTable title="August – Dezember" rows={augDez} />
          )}
          {janMaerz2027.length > 0 && (
            <PlanTable title="Januar – März 2027" rows={janMaerz2027} />
          )}
          {aprJuni2027.length > 0 && (
            <PlanTable title="April – Juni 2027" rows={aprJuni2027} />
          )}
          {juliSept2027.length > 0 && (
            <PlanTable title="Juli – September 2027" rows={juliSept2027} />
          )}
          {oktDez2027.length > 0 && (
            <PlanTable title="Oktober – Dezember 2027" rows={oktDez2027} />
          )}
          {vereinstermine.length > 0 && (
            <PlanTable title="Vereinstermine" rows={vereinstermine} />
          )}

          <p className="mt-8 text-sm text-muted">
            Der vollständige Trainingsplan mit allen Daten, Trainern und
            Spezialanlässen wird auf Clubdesk veröffentlicht und laufend
            aktualisiert.
          </p>
        </section>
      )}

      {/* Ferien */}
      {holidays.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
          <div className="grid gap-5 md:grid-cols-2">
            {holidays.map((h) => (
              <HolidayCard
                key={h.title}
                title={h.title}
                dates={h.dates}
                note={h.note}
              />
            ))}
          </div>
        </section>
      )}

      {/* Trainingsplatz & Anreise */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-20">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Trainingsplatz */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
              Trainingsplatz
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-ink">
              Wo wir trainieren.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Unser Trial-Trainingsplatz ist am Murmattweg auf der Luzerner
              Allmend, unter dem Vordach der Mehrzweckhalle südlich vom AAL.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Das grosse Dach schützt vor Regen und Schnee – Training ist zu jeder Jahreszeit möglich.",
                "Den Mitgliedern steht die Anlage täglich von 07:00 – 22:00 Uhr zur Verfügung.",
                "Grosse fix montierte Scheinwerfer ermöglichen Trainings auch bei Dunkelheit.",
                "Zugang zu Garderoben und WC-Anlagen der Turnhalle.",
                "Super Aussicht!",
              ].map((v) => (
                <li key={v} className="flex gap-3 text-sm text-ink">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Anreise */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
              Anreise
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-ink">
              So kommst du hin.
            </h2>
            <ul className="mt-6 space-y-4">
              {[
                { icon: "🚲", text: "Mit dem Fahrrad ist es am einfachsten. Koordinaten: 47°02′01.7″N / 8°18′00.6″E (47.033816 / 8.300168)" },
                { icon: "🚗", text: "Mit dem Auto den AAL-Schildern folgen. Dieser führt direkt zu einem Parkplatz (alle Parkplätze auf der Luzerner Allmend sind bewirtschaftet). Von da in weniger als 2 Minuten zum Trialplatz." },
                { icon: "🚆", text: "Mit der S-Bahn ab Luzern bis zur Station Allmend/Messe Luzern." },
                { icon: "🚌", text: "Mit dem Bus Nummer 20 bis zur Haltestelle Allmend/Messe Luzern." },
              ].map((item) => (
                <li key={item.icon} className="flex gap-3 text-sm text-ink">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-muted leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=47.033816,8.300168"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Route öffnen
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="rounded-3xl bg-ink px-8 py-12 text-white sm:px-14">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
            <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
              Noch nie auf einem Trialbike gestanden? Komm beim Probetraining
              vorbei.
            </h3>
            <div className="lg:justify-self-end">
              <Link
                href="/probetraining"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-ink transition hover:bg-brand-50"
              >
                Probetraining anfragen
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PlanTable({ title, rows }: { title: string; rows: PlanRow[] }) {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl ring-1 ring-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-slate-50 px-6 py-3">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-ink">
          {title}
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-white">
            <tr className="text-left text-xs font-bold uppercase tracking-wider text-muted">
              <th className="px-6 py-3">Datum</th>
              <th className="px-3 py-3">KW</th>
              <th className="px-3 py-3">17:00 Kidz</th>
              <th className="px-3 py-3">18:15 Grössere Kidz & Erwachsene</th>
              <th className="px-6 py-3">Bemerkung</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r, idx) => {
              const bg =
                r.type === "ferien"
                  ? "bg-amber-50/60"
                  : r.type === "wettkampf"
                    ? "bg-emerald-50/70"
                    : r.type === "vereinstermin"
                      ? "bg-violet-50/70"
                      : idx % 2 === 0
                        ? "bg-white"
                        : "bg-slate-50/50";
              return (
                <tr key={`${r.date}-${idx}`} className={bg}>
                  <td className="px-6 py-3 font-semibold text-ink whitespace-nowrap">
                    {r.date}
                  </td>
                  <td className="px-3 py-3 text-muted">{r.kw ?? "—"}</td>
                  <td className="px-3 py-3 text-ink">{r.frueh ?? "—"}</td>
                  <td className="px-3 py-3 text-ink">{r.spaet ?? "—"}</td>
                  <td className="px-6 py-3 text-muted">
                    {r.type === "wettkampf" && (
                      <span className="mr-2 inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                        Wettkampf
                      </span>
                    )}
                    {r.type === "ferien" && (
                      <span className="mr-2 inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800">
                        Ferien
                      </span>
                    )}
                    {r.type === "vereinstermin" && (
                      <span className="mr-2 inline-flex items-center rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-violet-700">
                        Vereinstermin
                      </span>
                    )}
                    {r.note}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
      <LegendDot color="bg-amber-300" label="Ferien / Spezialtraining" />
      <LegendDot color="bg-emerald-400" label="Wettkampf" />
      <LegendDot color="bg-violet-400" label="Vereinstermin" />
      <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-ink">
        tbd = Trainer noch offen
      </span>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </span>
  );
}

function HolidayCard({
  title,
  dates,
  note,
}: {
  title: string;
  dates: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-8 ring-1 ring-slate-200">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
        Ferien
      </p>
      <h3 className="mt-2 text-2xl font-black text-ink">{title}</h3>
      <p className="mt-2 font-semibold text-ink">{dates}</p>
      <p className="mt-3 text-sm text-muted">{note}</p>
    </div>
  );
}
