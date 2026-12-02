import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Vereinsleben",
  description:
    "Vereinsleben beim VTCL: gemeinsame Anlässe neben dem Training, zuletzt der Glühwein-Abend am Trialplatz Luzern.",
};

const MITGEBRACHT = [
  "Glühwein",
  "Punsch",
  "Lebkuchen",
  "Kuchen",
  "Knabbereien",
  "Wasser & Süssgetränke",
];

type Foto = { src: string; alt: string; hoch?: boolean };

const FOTOS: Foto[] = [
  { src: "/images/gluehwein-abend/02-feuerkorb.webp", alt: "Gäste sitzen und stehen am Feuerkorb, im Hintergrund die Lichter von Luzern" },
  { src: "/images/gluehwein-abend/03-schwedenfeuer.webp", alt: "Ein Schwedenfeuer wird entzündet", hoch: true },
  { src: "/images/gluehwein-abend/06-kids-abendrot.webp", alt: "Kids mit Helm und Bike versammeln sich im Abendrot vor dem Training" },
  { src: "/images/gluehwein-abend/04-am-feuer.webp", alt: "Gespräche am Feuer mit einer Tasse Glühwein in der Hand" },
  { src: "/images/gluehwein-abend/07-kids-runde.webp", alt: "Kids auf ihren Trialbikes, Eltern schauen zu" },
  { src: "/images/gluehwein-abend/05-prost.webp", alt: "Zwei Gäste stossen lachend mit einem warmen Getränk an" },
  { src: "/images/gluehwein-abend/08-palette.webp", alt: "Ein Fahrer fährt über Paletten, zwei Kids schauen begeistert zu" },
  { src: "/images/gluehwein-abend/09-kids-feuer.webp", alt: "Kids mit ihren Trialbikes neben dem Schwedenfeuer" },
];

export default function VereinslebenPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#140b22] text-white">
        {/* Foto mit Nachthimmel-Überlagerung */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image
            src="/images/gluehwein-abend/01-berge-feuer.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_40%]"
          />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(20,11,34,0.92) 0%, rgba(28,15,51,0.75) 45%, rgba(59,20,64,0.35) 100%)",
          }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-ember-glow opacity-80" />
        <Sterne />
        <Schnee />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-px left-0 right-0 h-24"
          style={{ background: "linear-gradient(to bottom, transparent, #2a1236 100%)" }}
        />

        <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-28 lg:px-10 lg:pt-40 lg:pb-36">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] ring-1 ring-amber-200/40 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_2px_rgba(252,211,77,0.8)]" />
              Verein
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Vereinsleben
              <br />
              <span className="text-gradient-gold">Mehr als Training.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Beim VTCL gehören Kids, Eltern, Geschwister und Freunde dazu. Neben
              dem Training treffen wir uns zu Anlässen, bei denen das Miteinander
              im Mittelpunkt steht.
            </p>

            <dl className="mt-10 grid max-w-lg gap-3 sm:grid-cols-2">
              <InfoTile icon={<KalenderIcon />} label="Zuletzt" value="Glühwein-Abend, 2. Dezember 2026" />
              <InfoTile icon={<PinIcon />} label="Wo" value="Trialplatz Luzern" />
            </dl>
          </div>
        </div>
      </section>

      {/* Dank */}
      <section className="relative bg-[#2a1236] pb-20 pt-4">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-ember-glow opacity-60" />
        <div className="relative mx-auto max-w-3xl px-6 lg:px-10">
          <div className="rounded-3xl bg-white p-8 text-center shadow-2xl shadow-[#1b0f2e]/30 ring-1 ring-amber-200/70 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
              Glühwein-Abend · 2. Dezember 2026
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">
              Danke, es war gemütlich!
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Am Feuer wärmen, plaudern und den Kids beim Training zuschauen: Der
              Trialplatz war voller Leben, und dazu gab es den Blick auf die
              verschneiten Berge. Schön, dass so viele von euch dabei waren.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Danke für alles Mitgebrachte. Ohne euch wäre der Tisch leer geblieben. Danke an alle, die gebacken,
              eingekauft, Feuer gemacht und mitgefeiert haben. Genau so macht
              Vereinsleben Freude.
            </p>
            <ul className="mx-auto mt-6 flex max-w-xl flex-wrap justify-center gap-2">
              {MITGEBRACHT.map((m) => (
                <li
                  key={m}
                  className="rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700 ring-1 ring-brand-100"
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bilder */}
      <section className="mx-auto max-w-7xl px-6 pt-20 pb-16 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
            Impressionen
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
            So war der Glühwein-Abend
          </h2>
        </div>

        <figure className="mt-10 overflow-hidden rounded-3xl ring-1 ring-slate-200">
          <div className="relative aspect-[4/3] sm:aspect-[16/10]">
            <Image
              src="/images/gluehwein-abend/00-gruppenbild.webp"
              alt="Gruppenbild aller Kids, Eltern, Trainer und Gäste am Glühwein-Abend auf dem Trialplatz"
              fill
              sizes="(max-width: 1280px) 100vw, 1216px"
              className="object-cover object-[center_72%]"
            />
          </div>
          <figcaption className="bg-slate-50 px-6 py-4 text-sm text-muted">
            Alle zusammen: Kids, Eltern, Trainer und Freunde vom VTCL.
          </figcaption>
        </figure>

        <div className="mt-4 grid auto-rows-[16rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FOTOS.map((f) => (
            <div
              key={f.src}
              className={[
                "group relative overflow-hidden rounded-2xl ring-1 ring-slate-200",
                f.hoch ? "row-span-2" : "",
              ].join(" ")}
            >
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Weiter */}
      <section className="mx-auto max-w-7xl px-6 pb-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-50 p-8 ring-1 ring-slate-100 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="text-2xl font-black tracking-tight text-ink">
              Lust, selbst aufs Bike zu steigen?
            </h3>
            <p className="mt-2 text-sm text-muted">
              Jeden Mittwoch am Trialplatz Luzern. Das erste Training ist gratis.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/probetraining#anmeldung"
              className="inline-flex items-center rounded-full bg-brand-600 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-brand-700"
            >
              Probetraining
            </Link>
            <Link
              href="/training"
              className="inline-flex items-center rounded-full px-6 py-3 text-sm font-bold uppercase tracking-wide text-ink ring-1 ring-slate-300 transition hover:bg-white"
            >
              Trainingszeiten
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoTile({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15 backdrop-blur">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-300/20 text-amber-200">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-200/80">
          {label}
        </dt>
        <dd className="text-sm font-bold leading-snug text-white">{value}</dd>
      </div>
    </div>
  );
}

/** Deterministische Schneeflocken ohne Math.random, damit Server und Client übereinstimmen. */
function Schnee() {
  const flakes = Array.from({ length: 36 }, (_, i) => {
    const left = (i * 37 + 11) % 100;
    const size = 2 + ((i * 7) % 5);
    const duration = 9 + ((i * 13) % 10);
    const delay = -((i * 5) % 12);
    const drift = ((i % 3) - 1) * 40;
    const opacity = 0.35 + ((i * 3) % 6) / 10;
    return { left, size, duration, delay, drift, opacity };
  });

  return (
    <div aria-hidden className="snowfall">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

function Sterne() {
  const stars = Array.from({ length: 28 }, (_, i) => ({
    left: (i * 53 + 7) % 100,
    top: (i * 29 + 3) % 60,
    size: 1 + (i % 3),
    delay: (i * 0.7) % 4,
  }));
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function KalenderIcon() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
