import { useEffect, useState } from 'react';
import { Heart, Snowflake } from 'lucide-react';
import {
  ALL_ILLUSTRATION_PATHS,
  CAUSE_CONFIGS,
  type CauseId,
} from '../utils/donation';

interface IllustrationStageProps {
  cause: CauseId;
  tierIndex: number;
  totalTiers: number;
  tierName: string;
  visualScale: number;
}

export function IllustrationStage({
  cause,
  tierIndex,
  totalTiers,
  tierName,
  visualScale,
}: IllustrationStageProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const config = CAUSE_CONFIGS[cause];

  // Preload all food & cold illustrations once so dragging feels instantaneous
  useEffect(() => {
    ALL_ILLUSTRATION_PATHS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const handleImgError = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <div
      className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 px-4 pt-3 pb-2.5"
      data-testid="illustration-stage"
      data-cause={cause}
      data-tier={tierIndex}
    >
      {/* Pure white zero-reflow stacked illustration viewport */}
      <div className="relative mx-auto h-44 sm:h-48 w-full max-w-md flex items-center justify-center bg-white">
        {config.tiers.map((tier, idx) => {
          const isActive = idx === tierIndex;
          const isFailed = failedSrcs[tier.src];

          return (
            <div
              key={tier.src}
              aria-hidden={!isActive}
              className="absolute inset-0 flex items-center justify-center will-change-transform transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                opacity: isActive ? 1 : 0,
                transform: isActive
                  ? `scale(${visualScale}) translateY(0px)`
                  : `scale(${idx < tierIndex ? 0.92 : 1.05}) translateY(3px)`,
                pointerEvents: isActive ? 'auto' : 'none',
              }}
            >
              {isFailed ? (
                <div className="flex flex-col items-center justify-center gap-2 text-gray-500">
                  {cause === 'food' ? (
                    <Heart className="h-10 w-10 text-[#0284C7]" />
                  ) : (
                    <Snowflake className="h-10 w-10 text-[#2563EB]" />
                  )}
                  <span className="text-sm font-medium">{tier.label}</span>
                </div>
              ) : (
                <img
                  src={tier.src}
                  alt={tier.alt}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  loading="eager"
                  onError={() => handleImgError(tier.src)}
                  className="max-h-full max-w-full object-contain select-none mix-blend-multiply"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Subtle tier step bar */}
      <div className="mt-2 flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
        <span className="text-xs font-medium text-gray-500 truncate">
          {tierName}
        </span>
        <div
          className="flex items-center gap-1 shrink-0"
          aria-label={`Livello di impatto ${tierIndex + 1} di ${totalTiers}`}
        >
          {config.tiers.map((t, step) => (
            <span
              key={t.src}
              className="h-1.5 rounded-full transition-all duration-200"
              style={{
                width: step === tierIndex ? '18px' : '6px',
                backgroundColor:
                  step <= tierIndex ? config.accentTrackHex : '#E5E7EB',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
