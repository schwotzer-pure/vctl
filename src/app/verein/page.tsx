import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { MitgliedschaftForm } from "./MitgliedschaftForm";

export const metadata = {
  title: "Verein",
  description:
    "Der Velo- & Trial Club Luzern – Vereinsgeschichte, Vorstand, Mitgliedschaft und Statuten.",
};

const vorstand = [
  { role: "Präsident", name: "Christian Arnosti", email: "praesident@snakebite-vtcl.ch" },
  { role: "Sportkommissär / Haupttrainer", name: "Debi Studer", email: "" },
  { role: "Kassier", name: "Chantal Häfliger", email: "" },
  { role: "Webmaster / Mitgliederverwaltung", name: "Daniel Wenger", email: "" },
  { role: "Vereinsentwicklung", name: "Christian Schwotzer", email: "" },
];

const memberships = [
  {
    key: "FUN",
    price: "CHF 100",
    desc: "Erwachsene ohne Trainingsabo. Aktiver Teil des Vereinslebens, ohne regelmässiges Training.",
  },
  {
    key: "AKTIV",
    price: "CHF 400",
    desc: "Erwachsene mit Trainingsabo. Wöchentliches Training inklusive.",
  },
  {
    key: "JUNIOR",
    price: "CHF 250",
    desc: "Personen unter 20 Jahren, Training inklusive. Eltern können FUN-Mitglied werden (ab dem 2. Kind kostenlos).",
  },
  {
    key: "GÖNNER",
    price: "CHF 100",
    desc: "Unterstützungsmitgliedschaft für alle, die den VTCL fördern möchten, ohne aktiv teilzunehmen.",
  },
  {
    key: "PASSIV",
    price: "CHF 50",
    desc: "Basismitgliedschaft ohne aktive Teilnahme.",
  },
  {
    key: "EHRENMITGLIED",
    price: "Gratis",
    desc: "Ehrenmitgliedschaft – Vergabe durch die Generalversammlung.",
  },
];

export default function VereinPage() {
  return (
    <>
      <PageHeader
        kicker="Verein"
        title="Der VTCL. Wer wir sind."
        subtitle="Gegründet 2012, fördern wir Velotrial im Freizeit- und Wettkampfbereich – mit Freude am Sport und am Miteinander."
        image={{ src: "/images/trainingsplatz.jpg", alt: "Trainingsplatz VTCL Luzern" }}
      />

      {/* Über den Verein */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
              Über uns
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-ink">
              Velotrial für alle.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Der Velo- & Trial Club Luzern (VTCL) wurde 2012 gegründet und
              fördert Velotrial auf allen Niveaus – vom ersten Probetraining bis
              zum Swisscup. Wir trainieren jeden Mittwoch am Trialplatz Luzern
              in zwei Trainingsblöcken für Kidz, Rookies und Erwachsene.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Unser Fokus liegt auf Freude am Sport, gegenseitiger Unterstützung
              und nachhaltigem Velotrial. Wir sind politisch und religiös neutral
              und lehnen leistungssteigernde Mittel konsequent ab.
            </p>
          </div>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            <ValueCard
              title="Freude am Sport"
              desc="Bei uns steht der Spass am Velotrial im Vordergrund – für Einsteiger*innen genauso wie für ambitionierte Riders."
            />
            <ValueCard
              title="Umweltbewusst"
              desc="Wir betreiben Velotrial mit Respekt gegenüber der Natur und unserer Umgebung."
            />
            <ValueCard
              title="Fair Play"
              desc="Wir sind gegen Doping und stehen für fairen, sauberen Sport auf allen Ebenen."
            />
            <ValueCard
              title="Mitglied bei Swiss Cycling"
              desc="Wir sind Mitglied bei Swiss Cycling und beim Kantonalen Radsportverband Luzern."
            />
          </div>
        </div>
      </section>

      {/* Vereinsleben */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-20">
        <Link
          href="/verein/vereinsleben"
          className="group grid overflow-hidden rounded-3xl bg-[#1c0f33] text-white ring-1 ring-slate-200 transition hover:shadow-xl hover:shadow-slate-900/20 md:grid-cols-2"
        >
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[18rem]">
            <Image
              src="/images/gluehwein-abend/00-gruppenbild.webp"
              alt="Gruppenbild vom Glühwein-Abend des VTCL"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_70%] transition duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
              Vereinsleben
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight">
              Mehr als Training.
            </h2>
            <p className="mt-4 text-white/80">
              Neben dem Training treffen wir uns zu gemeinsamen Anlässen.
              Zuletzt am Glühwein-Abend am 2. Dezember. Hier gibt es Bilder und
              einen Rückblick.
            </p>
            <span className="mt-6 text-sm font-bold uppercase tracking-wide text-amber-300">
              Zum Vereinsleben →
            </span>
          </div>
        </Link>
      </section>

      {/* Vorstand */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
            Vorstand
          </span>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-ink">
            Diese Leute stecken dahinter.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {vorstand.map((v) => (
              <div
                key={v.name}
                className="rounded-2xl bg-white p-6 ring-1 ring-slate-200"
              >
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-600">
                  {v.role}
                </p>
                <p className="mt-2 text-lg font-black text-ink">{v.name}</p>
                {v.email && (
                  <a
                    href={`mailto:${v.email}`}
                    className="mt-2 block text-xs text-muted hover:text-brand-600 transition-colors"
                  >
                    {v.email}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mitglied werden */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20" id="mitglied-werden">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
            Mitglied werden
          </span>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-ink">
            Werde Teil des VTCL.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Als Mitglied profitierst du von geführtem Training, aktivem
            Vereinsleben, Nutzung der Anlage und weiteren Vorteilen. Wähle die
            Kategorie, die zu dir passt.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {memberships.map((m) => (
            <div
              key={m.key}
              className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:ring-brand-500 hover:shadow-lg hover:shadow-brand-500/10"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
                  {m.key}
                </span>
                <span className="text-lg font-black text-ink">{m.price}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Pro-Rata Hinweis */}
        <div className="mt-8 rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-100 text-sm text-muted max-w-2xl">
          <p className="font-semibold text-ink">Beitritt im Jahresverlauf</p>
          <ul className="mt-2 space-y-1">
            <li>Januar – Juni: voller Jahresbeitrag</li>
            <li>Juli – September: halber Beitrag</li>
            <li>Oktober – Dezember: beitragsfrei bis Ende Jahr</li>
          </ul>
        </div>

        {/* Anmeldeformular */}
        <div id="anmeldung" className="mt-12 scroll-mt-28">
          <MitgliedschaftForm />
        </div>
      </section>
    </>
  );
}

function ValueCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
      <h3 className="font-bold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
    </div>
  );
}
