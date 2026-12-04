import { useEffect, useRef, useState } from 'react';
import { Check, Flame, Heart, SquarePen, X } from 'lucide-react';
import {
  CAUSE_CONFIGS,
  MAX_CUSTOM_DONATION,
  formatEuro,
  parseAmountInput,
  type CauseId,
} from '../utils/donation';

interface ImpactSliderProps {
  cause: CauseId;
  amount: number;
  primaryMetric: string;
  secondaryMetric: string;
  onAmountChange: (nextAmount: number) => void;
}

export function ImpactSlider({
  cause,
  amount,
  primaryMetric,
  secondaryMetric,
  onAmountChange,
}: ImpactSliderProps) {
  const config = CAUSE_CONFIGS[cause];
  const [isEditing, setIsEditing] = useState(false);
  const [draftValue, setDraftValue] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  useEffect(() => {
    setIsEditing(false);
    setInputError(null);
  }, [cause]);

  const clampedForSlider = Math.min(config.maxSlider, Math.max(config.minSlider, amount));
  const progressPercent =
    ((clampedForSlider - config.minSlider) / (config.maxSlider - config.minSlider)) * 100;

  const startEditing = () => {
    setDraftValue(amount.toFixed(2).replace('.', ','));
    setInputError(null);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setInputError(null);
  };

  const commitEditing = () => {
    const parsed = parseAmountInput(draftValue, config.minSlider, MAX_CUSTOM_DONATION);
    if (parsed === null) {
      setInputError(
        `Inserisci un importo valido tra ${formatEuro(config.minSlider)} e ${formatEuro(MAX_CUSTOM_DONATION)}.`
      );
      return;
    }
    onAmountChange(parsed);
    setIsEditing(false);
    setInputError(null);
  };

  return (
    <div className="space-y-4">
      {/* Impact & Amount Readout matching exact system-sans reference */}
      <div className="text-center">
        <p
          className="text-sm font-medium text-gray-600"
          data-testid="primary-impact"
        >
          {primaryMetric}
        </p>

        {isEditing ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              commitEditing();
            }}
            className="mt-1.5 flex flex-col items-center gap-1.5"
          >
            <div className="flex items-center justify-center gap-2">
              <label htmlFor="custom-amount-input" className="sr-only">
                Importo personalizzato in euro
              </label>
              <div className="relative flex items-center">
                <input
                  ref={inputRef}
                  id="custom-amount-input"
                  type="text"
                  inputMode="decimal"
                  value={draftValue}
                  onChange={(e) => {
                    setDraftValue(e.target.value);
                    if (inputError) setInputError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') cancelEditing();
                  }}
                  aria-invalid={Boolean(inputError)}
                  className="w-36 rounded-xl border border-gray-300 bg-white px-3.5 py-2 pr-8 text-center text-2xl font-bold tabular-nums text-gray-900 focus:border-[#0284C7] focus:outline-none"
                  placeholder="25,00"
                />
                <span className="pointer-events-none absolute right-3 text-lg font-semibold text-gray-500">
                  €
                </span>
              </div>
              <button
                type="submit"
                aria-label="Conferma importo personalizzato"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gray-900 text-white transition-transform duration-150 hover:bg-gray-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
              >
                <Check className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={cancelEditing}
                aria-label="Annulla modifica importo"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {inputError && (
              <p role="alert" className="text-xs font-medium text-red-600">
                {inputError}
              </p>
            )}
          </form>
        ) : (
          <div className="mt-1 flex items-center justify-center gap-2.5">
            <span
              className="text-4xl sm:text-[2.5rem] font-extrabold tracking-tight tabular-nums text-gray-900 leading-none"
              data-testid="amount-display"
            >
              {formatEuro(amount)}
            </span>
            <button
              type="button"
              onClick={startEditing}
              aria-label="Modifica importo personalizzato"
              title="Inserisci un importo personalizzato"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-all duration-150 hover:bg-blue-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <SquarePen className="h-4 w-4" />
            </button>
          </div>
        )}

        <p className="mt-1 text-xs font-medium text-gray-500">{secondaryMetric}</p>
      </div>

      {/* Iconic ShareTheMeal-style Range Slider with Dead-Centered Heart/Flame Thumb */}
      <div className="px-1 pt-1 pb-0.5">
        <div className="relative h-10 flex items-center">
          {/* Background track */}
          <div className="h-2.5 w-full rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-full rounded-full transition-[background-color] duration-200"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: config.accentTrackHex,
              }}
            />
          </div>

          {/* Floating visual thumb dead-centered on the track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_3px_12px_rgba(15,23,42,0.16)] border border-gray-100 transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              left: `${progressPercent}%`,
              transform: `translate(-50%, -50%) scale(${isDragging ? 1.12 : 1})`,
            }}
          >
            {cause === 'food' ? (
              <Heart
                className="h-4 w-4 fill-current transition-colors duration-200"
                style={{ color: config.accentTrackHex }}
              />
            ) : (
              <Flame
                className="h-4 w-4 fill-current transition-colors duration-200"
                style={{ color: config.accentTrackHex }}
              />
            )}
          </div>

          {/* Accessible native input overlay */}
          <input
            type="range"
            aria-label={`Seleziona importo donazione per ${config.shortLabel}`}
            aria-valuetext={`${formatEuro(amount)}, ${primaryMetric}`}
            min={config.minSlider}
            max={config.maxSlider}
            step={config.stepSlider}
            value={clampedForSlider}
            onPointerDown={() => setIsDragging(true)}
            onPointerUp={() => setIsDragging(false)}
            onBlur={() => setIsDragging(false)}
            onChange={(e) => onAmountChange(Number.parseFloat(e.target.value))}
            className="sadaqa-slider absolute inset-0 h-full w-full z-10"
          />
        </div>

        <div className="mt-1 flex items-center justify-between text-[11px] font-medium tabular-nums text-gray-500">
          <span>{formatEuro(config.minSlider)}</span>
          <span>
            {amount > config.maxSlider
              ? `Personalizzato: ${formatEuro(amount)}`
              : `Fino a ${formatEuro(config.maxSlider)}+`}
          </span>
        </div>
      </div>

      {/* Quick-Tap Preset Amount Buttons */}
      <div className="grid grid-cols-4 gap-2" role="group" aria-label="Importi rapidi consigliati">
        {config.presets.map((preset) => {
          const isSelected = Math.abs(amount - preset) < 0.01;
          return (
            <button
              key={preset}
              type="button"
              onClick={() => onAmountChange(preset)}
              aria-pressed={isSelected}
              className={`h-10 rounded-xl text-sm font-semibold tabular-nums whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 ${
                isSelected
                  ? 'text-white shadow-sm'
                  : 'bg-slate-100 text-gray-700 hover:bg-slate-200/80'
              }`}
              style={
                isSelected
                  ? { backgroundColor: config.accentTrackHex }
                  : undefined
              }
            >
              {preset} €
            </button>
          );
        })}
      </div>
    </div>
  );
}
