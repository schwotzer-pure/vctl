import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
      {/* HERO – Duotone (Orange × Tiefschwarz) via CSS Blend-Modi */}
      <section className="relative overflow-hidden text-white bg-[#0a0806]">
        {/* Duotone-Stack: eigener Stacking-Context, damit Blend-Modi nur hier wirken */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 isolate"
          style={{ backgroundColor: "#0a0806" }}
        >
          {/* Layer A: Video in Graustufen, blendet als "screen" auf den dunklen Sockel */}
          <video
            src="/swiss-cup.mp4"
            autoPlay
            loop
            muted
            playsInline
            suppressHydrationWarning
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{
              filter: "grayscale(100%) contrast(1.2)",
              mixBlendMode: "screen",
            }}
          />
          {/* Layer B: Orange-Fläche, blendet als "multiply" — färbt die Lichter orange,
                      Schatten bleiben schwarz. Ergebnis = echtes Duotone. */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: "#fb923c",
              mixBlendMode: "multiply",
            }}
          />
        </div>

        {/* Vignette links für Textlesbarkeit */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(10,8,6,0.7) 0%, rgba(10,8,6,0.3) 45%, rgba(10,8,6,0) 75%)",
          }}
        />

        {/* Dezenter Orange-Glow unten rechts als Akzent */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(40% 50% at 95% 95%, rgba(249,115,22,0.35), transparent 70%)",
          }}
        />

        {/* Weicher Übergang zum nächsten Bereich */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-px left-0 right-0 h-20"
          style={{
            background:
              "linear-gradient(to bottom, transparent, #ffffff 100%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 pt-36 pb-40 lg:px-10 lg:pt-44 lg:pb-52">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white ring-1 ring-white/30 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Saison 2026 läuft
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Balance. Kontrolle.
              <br />
              <span className="text-white/90">Velotrial in Luzern.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Wir trainieren jeden Mittwoch am Trialplatz Luzern – für
              Kidz, Rookies und Erwachsene. Vom ersten Balance-Trick bis
              zum Swisscup.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/probetraining#anmeldung"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-brand-600 shadow-lg shadow-black/10 transition hover:bg-brand-50"
              >
                Probetraining buchen
                <ArrowRight />
              </Link>
              <Link
                href="/training"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white/90 ring-1 ring-white/40 transition hover:bg-white/10 hover:text-white"
              >
                Trainingszeiten
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK-FACTS */}
      <section className="relative -mt-24 z-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-4 rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 ring-1 ring-slate-100 sm:grid-cols-3">
            <QuickFact
              kicker="Jeden Mittwoch"
              title="Trialplatz Luzern"
              desc="Festes Training Woche für Woche."
            />
            <QuickFact
              kicker="2 Trainingsblöcke"
              title="Kidz · Rookies · Erwachsene"
              desc="Von 17:00 bis 19:30 Uhr."
            />
            <QuickFact
              kicker="Swisscup 2026"
              title="6 Wettkämpfe"
              desc="April bis September – schweizweit."
            />
          </div>
        </div>
      </section>

      {/* Der Club */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
        <div className="grid gap-16 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
              Der Club
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Velotrial für alle, die{" "}
              <span className="text-gradient-brand">Balance lieben</span>.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Der Velo- & Trial Club Luzern (VTCL) fördert Velotrial vom
              Einstieg bis zur Wettkampfebene. Wir setzen auf geregelte
              Trainings, eine starke Nachwuchsförderung und ein aktives
              Vereinsleben.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/training"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-slate-800"
              >
                Trainingsplan
              </Link>
              <Link
                href="/swiss-cup"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide text-ink ring-1 ring-slate-300 transition hover:bg-slate-100"
              >
                Swisscup Termine
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            <FeatureCard
              title="Geregelte Trainings"
              desc="Strukturierte Einheiten mit Debi (Haupttrainer) und René (Co-Trainer)."
              accent="01"
            />
            <FeatureCard
              title="Nachwuchsförderung"
              desc="Wir bringen unsere Kids aktiv an den Swisscup – inkl. Fahr- & Betreuungsservice."
              accent="02"
            />
            <FeatureCard
              title="Aktives Vereinsleben"
              desc="Grill & Chill im Sommer, gemeinsame Events und eine Kaffee-Ecke am Platz."
              accent="03"
            />
            <FeatureCard
              title="Offen für alle Levels"
              desc="Vom ersten Probetraining bis zum Advanced-Rider – jede*r findet die passende Gruppe."
              accent="04"
            />
          </div>
        </div>
      </section>

      {/* Impressionen */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
            Mittendrin
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Impressionen vom Platz
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <GalleryPhoto
            src="/images/foto-kind.webp"
            alt="Junger VTCL-Fahrer konzentriert auf dem Trialbike"
            priority
          />
          <GalleryPhoto
            src="/images/foto-trial.webp"
            alt="VTCL-Fahrer balanciert im Trial-Parcours"
          />
          <GalleryPhoto
            src="/images/foto-sprung.webp"
            alt="VTCL-Fahrer springt über ein Hindernis"
          />
        </div>
      </section>

      {/* Zirkus Knie */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-8">
        <Link
          href="/verein/vereinsleben#zirkus-knie"
          className="group grid overflow-hidden rounded-3xl bg-[#3b0a14] text-white ring-1 ring-slate-200 transition hover:shadow-xl hover:shadow-slate-900/20 md:grid-cols-2"
        >
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[20rem]">
            <Image
              src="/images/zirkus-knie/00-zelt-pilatus.webp"
              alt="Das beleuchtete Zelt des Zirkus Knie auf der Luzerner Allmend, dahinter der Pilatus"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[75%_center] transition duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
              Vereinsausflug
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Zu Gast beim Zirkus Knie
            </h2>
            <p className="mt-4 text-white/80">
              Am 16. Dezember waren rund 20 Kids und Eltern vom VTCL in der
              Vorstellung. Herzlichen Dank an den Zirkus Knie für die Einladung!
              Hier gibt es Bilder vom Abend.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-amber-300">
              Zu den Bildern <ArrowRight />
            </span>
          </div>
        </Link>
      </section>

      {/* Vereinsabend */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <Link
          href="/verein/vereinsleben#gluehwein-abend"
          className="group grid overflow-hidden rounded-3xl bg-[#1c0f33] text-white ring-1 ring-slate-200 transition hover:shadow-xl hover:shadow-slate-900/20 md:grid-cols-2"
        >
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[20rem]">
            <Image
              src="/images/gluehwein-abend/02-feuerkorb.webp"
              alt="Gäste am Feuerkorb beim Glühwein-Abend des VTCL"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
              Vereinsabend
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Glühwein-Abend am Feuer
            </h2>
            <p className="mt-4 text-white/80">
              Am 2. Dezember haben wir mit der ganzen Trial-Familie am Feuer
              gefeiert. Danke, es war gemütlich! Hier gibt es Bilder vom Abend.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-amber-300">
              Zum Vereinsleben <ArrowRight />
            </span>
          </div>
        </Link>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-hero-gradient px-8 py-14 text-white sm:px-14 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              background:
                "radial-gradient(50% 70% at 100% 0%, rgba(255,255,255,0.3), transparent 60%)",
            }}
          />
          <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="text-3xl font-black tracking-tight sm:text-4xl">
                Reinschnuppern? Beim Probetraining findest du raus, ob
                Velotrial dein Ding ist.
              </h3>
            </div>
            <div className="lg:justify-self-end">
              <Link
                href="/probetraining#anmeldung"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-brand-600 shadow-lg shadow-black/10 transition hover:bg-brand-50"
              >
                Zum Probetraining <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function QuickFact({
  kicker,
  title,
  desc,
}: {
  kicker: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-100">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-600">
        {kicker}
      </p>
      <p className="mt-2 text-lg font-bold text-ink">{title}</p>
      <p className="mt-1 text-sm text-muted">{desc}</p>
    </div>
  );
}

function FeatureCard({
  title,
  desc,
  accent,
}: {
  title: string;
  desc: string;
  accent: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:ring-brand-500 hover:shadow-lg hover:shadow-brand-500/10">
      <div className="flex items-start justify-between">
        <h3 className="text-lg font-bold text-ink">{title}</h3>
        <span className="font-mono text-sm font-bold text-brand-500">
          {accent}
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{desc}</p>
    </div>
  );
}

function GalleryPhoto({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-slate-200">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

function ArrowRight() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}
