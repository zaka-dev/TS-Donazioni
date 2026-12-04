import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  HeartHandshake,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BANK_DETAILS,
  CAUSE_CONFIGS,
  TEAM_LOGO_PATH,
  buildCausale,
  buildCopyAllText,
  formatEuro,
  type CauseId,
  type ImpactResult,
} from '../utils/donation';

interface DonationModalProps {
  isOpen: boolean;
  cause: CauseId;
  amount: number;
  impact: ImpactResult;
  includeDua: boolean;
  duaNote: string;
  onClose: () => void;
}

type CopyFieldKey = 'iban' | 'recipient' | 'causale' | 'all';

export function DonationModal({
  isOpen,
  cause,
  amount,
  impact,
  includeDua,
  duaNote,
  onClose,
}: DonationModalProps) {
  const [copiedField, setCopiedField] = useState<CopyFieldKey | null>(null);
  const [usePersonalizedCausale, setUsePersonalizedCausale] = useState(true);
  const [completed, setCompleted] = useState(false);

  const config = CAUSE_CONFIGS[cause];
  const activeCausale = buildCausale(cause, includeDua, duaNote, usePersonalizedCausale);

  useEffect(() => {
    if (!isOpen) {
      setCompleted(false);
      setCopiedField(null);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copyToClipboard = async (text: string, field: CopyFieldKey) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2400);
    } catch {
      setCopiedField(field);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="donation-modal-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#F8FAFC] overflow-y-auto"
      data-testid="donation-modal"
    >
      {/* Top Bar inside full-screen sheet */}
      <div className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 sm:px-6 h-16">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Modifica importo
          </button>

          <img
            src={TEAM_LOGO_PATH}
            alt="Team Sadaqa"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain mix-blend-multiply select-none"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi finestra coordinate bancarie"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="mx-auto w-full max-w-2xl flex-1 px-4 sm:px-6 py-6 sm:py-8">
        {completed ? (
          <div className="mx-auto max-w-lg text-center py-8 sm:py-12 space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-800">
              <HeartHandshake className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-500">
                Team Sadaqa · Amana ricevuta
              </p>
              <h2
                id="donation-modal-title"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900"
              >
                JazakAllah Khair
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Grazie per la tua fiducia. La tua donazione di{' '}
                <strong className="font-semibold text-gray-900 tabular-nums">
                  {formatEuro(amount)}
                </strong>{' '}
                per <strong className="font-semibold text-gray-900">{config.shortLabel}</strong>{' '}
                si trasformerà in{' '}
                <strong className="font-semibold text-gray-900">{impact.primaryMetric}</strong>.
              </p>
            </div>

            {includeDua && (
              <div className="rounded-2xl border border-[#EFE3C8] bg-[#FCF9F2] px-5 py-4 text-left space-y-1">
                <p className="text-xs font-semibold text-[#8C6418]">
                  Dua inclusa nella tua donazione
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {duaNote.trim()
                    ? `Intenzione registrata: “${duaNote.trim()}”. Che Allah accetti questa Sadaqa e doni pace, protezione e baraka.`
                    : 'Che Allah accetti questa Sadaqa, purifichi i tuoi beni e trasformi questo gesto in luce e sollievo.'}
                </p>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto h-12 px-6 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors whitespace-nowrap"
              >
                Torna al calcolatore
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Concise Donation Summary */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-500">
                {config.shortLabel} · Bonifico bancario diretto
              </p>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2
                  id="donation-modal-title"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900"
                >
                  Completa la tua donazione
                </h2>
                <span className="text-2xl sm:text-3xl font-extrabold tabular-nums text-gray-900">
                  {formatEuro(amount)}
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Impatto previsto:{' '}
                <strong className="font-semibold text-gray-900">
                  {impact.primaryMetric}
                </strong>
                {includeDua && (
                  <>
                    {' '}
                    ·{' '}
                    <span className="font-semibold text-[#9A6308]">
                      Con Dua{duaNote.trim() ? `: ${duaNote.trim()}` : ''}
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* Warm Ivory & Gold Team Sadaqa Bank Transfer Card (exact match to user's attachment) */}
            <div className="rounded-3xl bg-[#FCF9F2] border border-[#EFE3C8] p-4 sm:p-6 shadow-[0_6px_24px_rgba(146,105,24,0.06)] space-y-4">
              {/* Field 1: IBAN */}
              <div className="rounded-2xl bg-white/90 border border-[#EFE3C8] p-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#9A742B]">
                    IBAN
                  </p>
                  <p
                    className="mt-1 font-mono text-base sm:text-lg font-medium text-gray-900 break-all select-all"
                    data-testid="bank-iban"
                  >
                    {BANK_DETAILS.iban}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(BANK_DETAILS.iban, 'iban')}
                  className="w-full h-12 rounded-full bg-gradient-to-r from-[#DFAF4E] to-[#EFC974] hover:from-[#D5A340] hover:to-[#E8BF62] active:scale-[0.99] text-[#231704] text-sm font-bold transition-all duration-150 inline-flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(184,132,32,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6308]"
                >
                  {copiedField === 'iban' ? (
                    <>
                      <Check className="h-4 w-4" />
                      IBAN copiato
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copia IBAN
                    </>
                  )}
                </button>
              </div>

              {/* Field 2: DESTINATARIO */}
              <div className="rounded-2xl bg-white/90 border border-[#EFE3C8] p-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#9A742B]">
                    DESTINATARIO
                  </p>
                  <p
                    className="mt-1 text-base sm:text-lg font-medium text-gray-900 select-all"
                    data-testid="bank-recipient"
                  >
                    {BANK_DETAILS.recipient}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(BANK_DETAILS.recipient, 'recipient')}
                  className="w-full h-12 rounded-full bg-gradient-to-r from-[#DFAF4E] to-[#EFC974] hover:from-[#D5A340] hover:to-[#E8BF62] active:scale-[0.99] text-[#231704] text-sm font-bold transition-all duration-150 inline-flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(184,132,32,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6308]"
                >
                  {copiedField === 'recipient' ? (
                    <>
                      <Check className="h-4 w-4" />
                      Destinatario copiato
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copia destinatario
                    </>
                  )}
                </button>
              </div>

              {/* Field 3: CAUSALE */}
              <div className="rounded-2xl bg-white/90 border border-[#EFE3C8] p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-[#9A742B]">
                      CAUSALE
                    </p>
                    <p
                      className="mt-1 text-base sm:text-lg font-medium text-gray-900 break-words select-all"
                      data-testid="bank-causale"
                    >
                      {activeCausale}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setUsePersonalizedCausale((v) => !v)}
                    className="text-xs font-medium text-gray-500 hover:text-gray-900 underline underline-offset-2 whitespace-nowrap shrink-0 pt-0.5"
                  >
                    {usePersonalizedCausale ? 'Usa causale base' : 'Personalizza causa'}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(activeCausale, 'causale')}
                  className="w-full h-12 rounded-full bg-gradient-to-r from-[#DFAF4E] to-[#EFC974] hover:from-[#D5A340] hover:to-[#E8BF62] active:scale-[0.99] text-[#231704] text-sm font-bold transition-all duration-150 inline-flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(184,132,32,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6308]"
                >
                  {copiedField === 'causale' ? (
                    <>
                      <Check className="h-4 w-4" />
                      Causale copiata
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copia causale
                    </>
                  )}
                </button>
              </div>

              {/* Secondary quick copy all */}
              <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(buildCopyAllText(amount, activeCausale), 'all')
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFD1B2] bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-[#F7F2E7] transition-colors whitespace-nowrap"
                >
                  {copiedField === 'all' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0284C7]" />
                      Tutti i dati copiati
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copia tutti i dati insieme
                    </>
                  )}
                </button>

                <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
                  <ShieldCheck className="h-4 w-4 text-[#0284C7] shrink-0" />
                  100% destinato alla causa scelta
                </span>
              </div>
            </div>

            {/* Confirmation CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              <p className="text-xs text-gray-500 text-center sm:text-left">
                Incolla i dati nella tua app bancaria per completare il bonifico in pochi secondi.
              </p>
              <button
                type="button"
                onClick={() => setCompleted(true)}
                className="w-full sm:w-auto h-12 px-6 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
              >
                <CheckCircle2 className="h-4 w-4" />
                Ho effettuato il bonifico
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
