import { TONE_OPTIONS } from '../types/support';
import type { Tone } from '../types/support';

interface ToneSelectorProps {
  value: Tone;
  onChange: (tone: Tone) => void;
  disabled?: boolean;
}

export default function ToneSelector({ value, onChange, disabled = false }: ToneSelectorProps) {
  return (
    <div>
      <span id="response-tone-label" className="mb-3 block text-sm font-semibold text-ink">
        Response Tone
      </span>
      <div role="group" aria-labelledby="response-tone-label" className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {TONE_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = value === option.id;
          return (
            <button
              key={option.id}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              onClick={() => onChange(option.id)}
              className={
                isSelected
                  ? 'relative flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-primary bg-lavender px-2 py-4 text-center shadow-[0_0_0_1px_rgba(112,64,232,0.25)] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60'
                  : 'relative flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-line bg-surface px-2 py-4 text-center transition-all duration-200 hover:border-primary/40 hover:bg-lavender/50 disabled:cursor-not-allowed disabled:opacity-60'
              }
            >
              {isSelected && (
                <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              )}
              <span
                className={
                  isSelected
                    ? 'flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary'
                    : 'flex h-9 w-9 items-center justify-center rounded-xl bg-background text-muted'
                }
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2.1} />
              </span>
              <span className={isSelected ? 'text-[13px] font-semibold text-primary-dark' : 'text-[13px] font-semibold text-ink'}>
                {option.label}
              </span>
              <span className="hidden text-[11px] leading-snug text-muted sm:block">{option.description}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
