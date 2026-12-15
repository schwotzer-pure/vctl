import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Swisscup",
  description:
    "Swisscup Wettkampftermine – der VTCL ist an den nationalen Trial-Wettkämpfen dabei. Die Termine 2027 folgen im Februar.",
};

type Race = {
  date: string;
  day: string;
  location: string;
  note?: string;
  // ISO für Sortierung/Countdown
  iso: string;
};

const races: Race[] = [
  { date: "19. April", day: "So", location: "Malvaglia", iso: "2026-04-19" },
  { date: "6. Juni", day: "Sa", location: "Valbirse", iso: "2026-06-06" },
  { date: "28. Juni", day: "So", location: "Delémont", iso: "2026-06-28" },
  {
    date: "30. August",
    day: "So",
    location: "Vulliens",
    note: "Nach Sommerferien",
    iso: "2026-08-30",
  },
  {
    date: "6. September",
    day: "So",
    location: "Vordemwald",
    note: "Nach Sommerferien",
    iso: "2026-09-06",
  },
  {
    date: "13. September",
    day: "So",
    location: "Atzmännig",
    note: "Nach Sommerferien",
    iso: "2026-09-13",
  },
];

export default function SwissCupPage() {
  const todayISO = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Zurich",
  }).format(new Date());
  const upcomingRaces = races.filter((r) => r.iso >= todayISO);
  const nextRace = upcomingRaces[0] ?? null;
  // Saison 2026 vorbei: Teaser für 2027 zeigen, bis die neuen Termine da sind.
  const seasonOver = upcomingRaces.length === 0;

  return (
    <>
      <PageHeader
        kicker={seasonOver ? "Swisscup 2027" : "Swisscup 2026"}
        title={seasonOver ? "Die nächste Saison kommt." : "Sechs Wettkämpfe. Eine Saison."}
        subtitle={
          seasonOver
            ? "Der Swisscup bringt die Trial-Community schweizweit zusammen. Die Wettkampftermine 2027 werden im Februar kommuniziert."
            : "Vom Tessin bis in den Aargau: Der Swisscup bringt die Trial-Community schweizweit zusammen. Der VTCL ist dabei."
        }
        video={{ src: "/hero.mp4", objectPosition: "center 30%" }}
      />

      {/* Next Race Highlight */}
      {nextRace && (
        <section className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 -mt-14">
          <div className="rounded-3xl bg-white p-8 shadow-xl shadow-slate-900/10 ring-1 ring-slate-100 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
                  Nächster Wettkampf
                </p>
                <p className="mt-2 text-3xl font-black text-ink sm:text-4xl">
                  {nextRace.location}
                </p>
                <p className="mt-1 text-muted">
                  {nextRace.day}, {nextRace.date} 2026
                  {nextRace.note ? ` · ${nextRace.note}` : ""}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Termine Liste */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
              Kommende Termine
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-ink">
              {seasonOver ? "Kalender 2027" : "Kalender 2026"}
            </h2>
          </div>
        </div>

        {upcomingRaces.length > 0 ? (
          <ol className="space-y-3">
            {upcomingRaces.map((r) => {
              const raceNumber = races.indexOf(r) + 1;
              return (
                <li
                  key={r.iso}
                  className="flex flex-wrap items-center gap-6 rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:ring-brand-500 hover:shadow-lg hover:shadow-brand-500/10"
                >
                  <div className="flex items-center gap-5">
                    <span className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                      <span className="text-[10px] font-bold uppercase tracking-wider">
                        {r.day}
                      </span>
                      <span className="text-base font-black leading-none">
                        {r.date.split(" ")[0]}
                      </span>
                      <span className="text-[10px] font-semibold">
                        {r.date.split(" ")[1]}
                      </span>
                    </span>
                    <div>
                      <p className="text-lg font-black text-ink">{r.location}</p>
                      <p className="text-sm text-muted">
                        Rennen {raceNumber} von {races.length}
                        {r.note ? ` · ${r.note}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="ml-auto">
                    <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Geplant
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="rounded-3xl bg-ink px-8 py-12 text-white sm:px-14">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-300">
              Swisscup 2027
            </p>
            <h3 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
              Termine folgen im Februar.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75">
              Die Saison 2026 ist abgeschlossen – danke an alle Riders und
              Helfer*innen! Die Wettkampftermine 2027 werden im Februar
              kommuniziert. Bis dahin heisst es: jeden Mittwoch trainieren.
            </p>
            <Link
              href="/training"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-ink transition hover:bg-brand-50"
            >
              Zum Trainingsplan
            </Link>
          </div>
        )}
      </section>

    </>
  );
}
