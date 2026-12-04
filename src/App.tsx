import { useMemo, useState } from 'react';
import { ArrowDownWideNarrow, ArrowRight, Snowflake, Utensils } from 'lucide-react';
import { DonationModal } from './components/DonationModal';
import { IllustrationStage } from './components/IllustrationStage';
import { ImpactSlider } from './components/ImpactSlider';
import {
  CAUSE_CONFIGS,
  TEAM_LOGO_PATH,
  calculateImpact,
  formatEuro,
  type CauseId,
} from './utils/donation';

export default function App() {
  const [cause, setCause] = useState<CauseId>('food');
  const [amountsByCause, setAmountsByCause] = useState<Record<CauseId, number>>({
    food: CAUSE_CONFIGS.food.defaultAmount,
    cold: CAUSE_CONFIGS.cold.defaultAmount,
  });
  const [includeDua, setIncludeDua] = useState(false);
  const [duaNote, setDuaNote] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const config = CAUSE_CONFIGS[cause];
  const amount = amountsByCause[cause];

  const impact = useMemo(() => calculateImpact(cause, amount), [cause, amount]);

  const handleAmountChange = (nextAmount: number) => {
    setAmountsByCause((prev) => ({
      ...prev,
      [cause]: nextAmount,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-gray-900">
      {/* Clean Single-Row Header matching reference simplicity with official Team Sadaqa logo */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            aria-label="Team Sadaqa — Home"
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 rounded-md"
          >
            <img
              src={TEAM_LOGO_PATH}
              alt="Team Sadaqa"
              referrerPolicy="no-referrer"
              className="h-11 w-auto object-contain mix-blend-multiply select-none"
            />
          </a>

          <nav
            aria-label="Navigazione cause"
            className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-600"
          >
            <button
              type="button"
              onClick={() => setCause('food')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-gray-900 ${
                cause === 'food'
                  ? 'text-gray-900 font-semibold underline underline-offset-4 decoration-[#0284C7] decoration-2'
                  : ''
              }`}
            >
              Pasti e Cibo
            </button>
            <button
              type="button"
              onClick={() => setCause('cold')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-gray-900 ${
                cause === 'cold'
                  ? 'text-gray-900 font-semibold underline underline-offset-4 decoration-[#2563EB] decoration-2'
                  : ''
              }`}
            >
              Emergenza Freddo
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-xl bg-gray-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-gray-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            Coordinate IBAN
          </button>
        </div>
      </header>

      {/* Main Content: Crisp 2-Column Desktop / Ultra-Fast Mobile Stack */}
      <main id="top" className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
          {/* Left Column: Values (Trasparenza, Adl, Amana) + Live Tangible Impact */}
          <section className="lg:col-span-5 space-y-5 lg:pt-1">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-gray-500">
                Trasparenza · Adl (Giustizia) · Amana
              </p>

              <h1 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight leading-[1.15] text-gray-900">
                {config.headline}
              </h1>

              <p className="text-sm sm:text-[15px] leading-relaxed text-gray-600">
                Uno dei nostri valori fondamentali è la{' '}
                <strong className="font-semibold text-gray-900">trasparenza</strong> e l’
                <strong className="font-semibold text-gray-900">Adl (giustizia)</strong>.
                Perché per noi ogni donazione è un’
                <strong className="font-semibold text-gray-900">Amana</strong> che comporta
                grandi responsabilità.
              </p>
            </div>

            {/* Live Impact Breakdown on Desktop */}
            <div className="hidden lg:block border-t border-gray-200 pt-5 space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-bold text-gray-900">
                  Il vero impatto della tua scelta
                </h2>
                <span className="text-xs font-medium tabular-nums text-gray-500">
                  {formatEuro(amount)} · {config.shortLabel}
                </span>
              </div>

              <ul className="divide-y divide-gray-200" data-testid="impact-breakdown-desktop">
                {impact.breakdown.map((item) => (
                  <li
                    key={item.label}
                    className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900">
                        {item.label}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 leading-snug">
                        {item.detail}
                      </p>
                    </div>
                    <span
                      className="text-sm font-bold tabular-nums whitespace-nowrap shrink-0 pt-0.5"
                      style={{ color: config.accentHex }}
                    >
                      {item.quantity}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-gray-200 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sky-200 bg-sky-50/70 text-[#0284C7] shrink-0"
                >
                  <ArrowDownWideNarrow className="h-4 w-4" />
                </span>
                <p className="text-xs leading-relaxed text-gray-600">
                  {config.transparencyNote}
                </p>
              </div>
            </div>
          </section>

          {/* Right Column: Exact Reference-Style Crisp Interactive Donation Card */}
          <section
            aria-label="Calcolatore di donazione interattivo"
            className="lg:col-span-7 rounded-3xl bg-white border border-gray-200 shadow-[0_6px_28px_rgba(15,23,42,0.05)] p-4 sm:p-5 space-y-4"
          >
            {/* Header + Cause Selector ("Scegli la causa") */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <span
                  id="cause-selector-label"
                  className="text-xs font-semibold text-gray-600 whitespace-nowrap shrink-0"
                >
                  Scegli la causa
                </span>
                <span className="hidden sm:inline text-xs text-gray-500 truncate">
                  {config.subtitle}
                </span>
              </div>

              <div
                role="tablist"
                aria-labelledby="cause-selector-label"
                className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={cause === 'food'}
                  onClick={() => setCause('food')}
                  className={`h-10 sm:h-11 rounded-xl px-3 text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 ${
                    cause === 'food'
                      ? 'bg-white text-[#0284C7] shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Utensils className="h-4 w-4 shrink-0" />
                  Pasti e Cibo
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={cause === 'cold'}
                  onClick={() => setCause('cold')}
                  className={`h-10 sm:h-11 rounded-xl px-3 text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 ${
                    cause === 'cold'
                      ? 'bg-white text-[#2563EB] shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Snowflake className="h-4 w-4 shrink-0" />
                  Emergenza Freddo
                </button>
              </div>
            </div>

            {/* Dynamic Preloaded Illustration Stage (7 Food / 4 Cold exact-style stages) */}
            <IllustrationStage
              cause={cause}
              tierIndex={impact.tierIndex}
              totalTiers={impact.totalTiers}
              tierName={impact.tierName}
              visualScale={impact.visualScale}
            />

            {/* Tactile Slider + Live Amount + Quick Presets */}
            <ImpactSlider
              cause={cause}
              amount={amount}
              primaryMetric={impact.primaryMetric}
              secondaryMetric={impact.secondaryMetric}
              onAmountChange={handleAmountChange}
            />

            {/* Compact Impact Breakdown on Mobile/Tablet */}
            <div className="lg:hidden rounded-2xl bg-slate-50 border border-gray-200 px-4 py-3 space-y-2">
              <p className="text-xs font-semibold text-gray-600">
                Cosa permette questa donazione
              </p>
              <ul className="space-y-1.5" data-testid="impact-breakdown-mobile">
                {impact.breakdown.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="text-gray-700 truncate">{item.label}</span>
                    <span
                      className="font-bold tabular-nums whitespace-nowrap shrink-0"
                      style={{ color: config.accentHex }}
                    >
                      {item.quantity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* "Includi anche dua" Checkbox + Optional Dedication */}
            <div className="rounded-2xl border border-gray-200 bg-slate-50/70 px-4 py-2.5 transition-colors">
              <label className="flex items-center gap-3 cursor-pointer select-none min-h-[28px]">
                <input
                  type="checkbox"
                  checked={includeDua}
                  onChange={(e) => setIncludeDua(e.target.checked)}
                  className="h-5 w-5 rounded border-gray-400 accent-[#0284C7] cursor-pointer shrink-0"
                />
                <span className="text-sm font-medium text-gray-800">
                  Includi anche dua
                </span>
                <span className="ml-auto text-xs text-gray-500 hidden sm:inline">
                  Dedica opzionale
                </span>
              </label>

              {includeDua && (
                <div className="mt-2.5 pt-2.5 border-t border-gray-200">
                  <label htmlFor="dua-note-input" className="sr-only">
                    Dedica o intenzione per la dua (opzionale)
                  </label>
                  <input
                    id="dua-note-input"
                    type="text"
                    maxLength={70}
                    value={duaNote}
                    onChange={(e) => setDuaNote(e.target.value)}
                    placeholder="Per chi vuoi dedicare la tua dua? (opzionale)"
                    className="w-full h-10 rounded-xl border border-gray-300 bg-white px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Signature Orange-Amber "Continua" CTA matching reference */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full h-12 rounded-2xl bg-[#F29900] hover:bg-[#DC8700] active:scale-[0.99] text-white text-base font-bold shadow-[0_4px_14px_rgba(242,153,0,0.3)] transition-all duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
              >
                <span>Continua · Dona {formatEuro(amount)}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <div className="flex items-center gap-2.5 pt-0.5 lg:hidden">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-sky-200 bg-sky-50/70 text-[#0284C7] shrink-0"
                >
                  <ArrowDownWideNarrow className="h-3.5 w-3.5" />
                </span>
                <p className="text-xs leading-snug text-gray-600">
                  {config.transparencyNote}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Full-Screen Donation Info Popup */}
      <DonationModal
        isOpen={isModalOpen}
        cause={cause}
        amount={amount}
        impact={impact}
        includeDua={includeDua}
        duaNote={duaNote}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
