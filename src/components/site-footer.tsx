import Link from "next/link";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-slate-200 shadow-sm">
              <Image
                src="/logo.png"
                alt="VTCL Logo"
                width={40}
                height={40}
                className="h-9 w-9 object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-lg font-black tracking-tight text-ink">
                VTCL<span className="text-brand-600">.</span>
              </span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.35em] text-muted">
                Velotrial · Luzern
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            Velo- & Trial Club Luzern. Wir trainieren Velotrial für alle Alters-
            und Leistungsstufen – jeden Mittwoch am Trialplatz Luzern.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-ink">
            Verein
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/training" className="hover:text-brand-600">
                Training
              </Link>
            </li>
            <li>
              <Link href="/swiss-cup" className="hover:text-brand-600">
                Swisscup
              </Link>
            </li>
            <li>
              <Link href="/probetraining" className="hover:text-brand-600">
                Probetraining
              </Link>
            </li>
            <li>
              <Link href="/verein/vereinsleben" className="hover:text-brand-600">
                Vereinsleben
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-ink">
            Training
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>Mittwochs · Trialplatz Luzern</li>
            <li>17:00 Kidz · Toddler · Anfänger</li>
            <li>18:15 Grössere Kidz · Rookies · Erwachsene</li>
            <li>Trainer: Debi & René</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10 flex flex-col sm:flex-row flex-wrap items-center gap-8 sm:justify-between">
          <div className="flex flex-col items-center sm:items-start gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">Mitglied bei</p>
            <div className="flex items-center gap-6">
              <a href="https://www.swiss-cycling.ch/" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">
                <Image src="/swiss-cycling-logo.png" alt="Swiss Cycling" width={160} height={46} className="h-10 w-auto object-contain" />
              </a>
              <a href="https://swisscycling-luzern.ch/" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">
                <Image src="/swisscycling-luzern-logo.png" alt="Kantonaler Radsportverband Luzern" width={120} height={48} className="h-10 w-auto object-contain" />
              </a>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">Engagement</p>
            <a href="https://www.coolandclean.ch/" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">
              <Image src="/cool-and-clean-logo.png" alt="Cool and Clean – Ein Engagement von Swiss Olympic" width={140} height={56} className="h-12 w-auto object-contain" />
            </a>
          </div>
          <div className="flex flex-col items-center sm:items-end gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">Sponsor</p>
            <a href="https://www.goldwurst.ch/" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">
              <Image src="/goldwurst-power-logo.png" alt="Goldwurst Power – Jenzer" width={100} height={80} className="h-16 w-auto object-contain" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between text-xs text-muted">
          <p>© {new Date().getFullYear()} Velo- & Trial Club Luzern</p>
          <p className="mt-2 sm:mt-0">
            Gemeinsam machen wir den VTCL stärker.
          </p>
        </div>
      </div>
    </footer>
  );
}
