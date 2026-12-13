import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({ message = 'Generating your response...' }: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className="flex h-full flex-col items-center justify-center px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lavender">
        <Loader2 className="h-7 w-7 animate-spin text-primary" strokeWidth={2.2} />
      </span>
      <p className="mt-5 text-sm font-semibold text-ink">{message}</p>
      <p className="mt-1 max-w-xs text-[13px] leading-relaxed text-muted">
        The model is drafting a policy-compliant reply. This usually takes a few seconds.
      </p>

      <div className="mt-8 w-full max-w-sm space-y-2.5" aria-hidden="true">
        <div className="h-3 w-3/4 animate-pulse rounded-full bg-line" />
        <div className="h-3 w-full animate-pulse rounded-full bg-line" />
        <div className="h-3 w-5/6 animate-pulse rounded-full bg-line" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-line" />
      </div>
    </div>
  );
}
