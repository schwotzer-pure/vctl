import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Vereinsleben",
  description:
    "Vereinsleben beim VTCL: einmal im Jahr Zeit füreinander abseits des Trainings, etwa beim Glühwein-Abend am Trialplatz Luzern.",
};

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

// Reihenfolge füllt das 3er-Raster ohne Lücken (6 hohe, 3 breite Bilder).
const FOTOS_KNIE: Foto[] = [
  { src: "/images/zirkus-knie/01-vtcl-im-publikum.webp", alt: "Kids und Erwachsene vom VTCL lachen im Publikum in die Kamera, mit Zuckerwatte in der Hand", hoch: true },
  { src: "/images/zirkus-knie/02-pferde.webp", alt: "Reiter auf einem schwarzen Pferd, umgeben von hellen Pferden in der Manege", hoch: true },
  { src: "/images/zirkus-knie/03-motorradkugel.webp", alt: "Motorradfahrer kreisen in einer grossen Gitterkugel" },
  { src: "/images/zirkus-knie/04-loewentanz.webp", alt: "Zwei Löwentanz-Figuren balancieren auf hohen Stangen", hoch: true },
  { src: "/images/zirkus-knie/05-luftakrobatik.webp", alt: "Luftakrobatik an Bändern hoch über der Manege", hoch: true },
  { src: "/images/zirkus-knie/06-zuckerwatte.webp", alt: "Zwei Jugendliche und ein Erwachsener mit Zuckerwatte auf der Tribüne" },
  { src: "/images/zirkus-knie/07-daumen-hoch.webp", alt: "Daumen hoch mit einer riesigen Zuckerwatte", hoch: true },
  { src: "/images/zirkus-knie/08-clown.webp", alt: "Clown mit einer Trommel auf dem Rücken in der Manege", hoch: true },
  { src: "/images/zirkus-knie/09-akrobaten.webp", alt: "Akrobatengruppe an einer grossen Schaukel in blauem Licht" },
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
              Bei uns steht das Trialfahren im Vordergrund. Einmal im Jahr nehmen
              wir uns auch abseits des Trainings etwas Zeit füreinander. Wer Lust
              hat, kann vorbeikommen, sich mit anderen Vereinsmitgliedern
              austauschen und gemeinsam einen gemütlichen Abend verbringen. Ganz
              unkompliziert und ohne Verpflichtungen.
            </p>
          </div>
        </div>
      </section>

      {/* Zirkus Knie */}
      <section id="zirkus-knie" className="scroll-mt-20 relative bg-[#2a1236] pb-20 pt-4">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-ember-glow opacity-60" />
        <div className="relative mx-auto max-w-3xl px-6 lg:px-10">
          <div className="rounded-3xl bg-white p-8 text-center shadow-2xl shadow-[#1b0f2e]/30 ring-1 ring-amber-200/70 sm:p-10">
            <h2 className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
              Zu Gast beim Zirkus Knie am 16. Dezember 2026
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Der Zirkus Knie darf unser Trainingsgelände auf der Luzerner
              Allmend nutzen und hat uns dafür in die Vorstellung eingeladen.
              Rund 20 Kids und Eltern waren dabei. Pferde, Akrobatik, Motorräder
              in der Kugel und dazu Zuckerwatte: ein toller Abend für Gross und
              Klein.
            </p>
            <p className="mx-auto mt-3 max-w-xl font-semibold text-ink">
              Herzlichen Dank an den Zirkus Knie für die Einladung und an Debi
              fürs Organisieren!
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-20 pb-16 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
            Impressionen
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
            So war der Abend im Zirkus
          </h2>
        </div>

        <Titelbild
          src="/images/zirkus-knie/00-zelt-pilatus.webp"
          alt="Das beleuchtete Zelt des Zirkus Knie in der Abenddämmerung, dahinter der Pilatus"
          legende="Der Zirkus Knie auf der Luzerner Allmend, dahinter der Pilatus."
        />
        <Galerie fotos={FOTOS_KNIE} />
      </section>

      {/* Glühwein-Abend */}
      <section id="gluehwein-abend" className="scroll-mt-20 mx-auto max-w-7xl border-t border-slate-200 px-6 pt-16 pb-16 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
            Impressionen
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Glühwein-Abend vom 2. Dezember 2026
          </h2>
          <p className="mt-4 text-muted">
            Auch dieses Jahr haben wir uns in der Adventszeit auf dem Trialplatz
            zu einem gemütlichen Glühwein-Abend getroffen. Bei Glühwein, Punsch
            und Feuer gab es Gelegenheit, sich auch einmal ausserhalb des
            Trainings zu unterhalten.
          </p>
          <p className="mt-3 font-semibold text-ink">
            Schön war&apos;s! Hier ein paar Impressionen vom Abend.
          </p>
        </div>

        <Titelbild
          src="/images/gluehwein-abend/00-gruppenbild.webp"
          alt="Gruppenbild aller Kids, Eltern, Trainer und Gäste am Glühwein-Abend auf dem Trialplatz"
          legende="Alle zusammen: Kids, Eltern, Trainer und Freunde vom VTCL."
          position="object-[center_72%]"
        />
        <Galerie fotos={FOTOS} />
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

function Titelbild({
  src,
  alt,
  legende,
  position = "object-center",
}: {
  src: string;
  alt: string;
  legende: string;
  position?: string;
}) {
  return (
    <figure className="mt-10 overflow-hidden rounded-3xl ring-1 ring-slate-200">
      <div className="relative aspect-[4/3] sm:aspect-[16/10]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1280px) 100vw, 1216px"
          className={`object-cover ${position}`}
        />
      </div>
      <figcaption className="bg-slate-50 px-6 py-4 text-sm text-muted">
        {legende}
      </figcaption>
    </figure>
  );
}

function Galerie({ fotos }: { fotos: Foto[] }) {
  return (
    <div className="mt-4 grid auto-rows-[16rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {fotos.map((f) => (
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
  );
}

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
