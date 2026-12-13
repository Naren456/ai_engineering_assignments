import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import LoadingState from './LoadingState';
import { MODEL_NAME } from '../services/support.api';
import chatBot from '../assets/chat-bot.png';
import type { ResponseStatus } from '../types/support';

interface ResponseCardProps {
  status: ResponseStatus;
  response: string;
  errorMessage: string;
  canRegenerate: boolean;
  onRegenerate: () => void;
}

function StatusBadge({ status }: { status: ResponseStatus }) {
  switch (status) {
    case 'loading':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1 text-xs font-semibold text-primary">
          <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2.6} />
          Generating
        </span>
      );
    case 'success':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-3 py-1 text-xs font-semibold text-success">
          <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.4} />
          Generated
        </span>
      );
    case 'error':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-danger-bg px-3 py-1 text-xs font-semibold text-danger">
          <XCircle className="h-3.5 w-3.5" strokeWidth={2.4} />
          Failed
        </span>
      );
    case 'idle':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-semibold text-muted ring-1 ring-line">
          Waiting for input
        </span>
      );
  }
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers/contexts where the Clipboard API is unavailable.
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

export default function ResponseCard({
  status,
  response,
  errorMessage,
  canRegenerate,
  onRegenerate,
}: ResponseCardProps) {
  // "Copied!" feedback is tied to the exact response text that was copied,
  // so it resets automatically when a new reply arrives.
  const [copiedResponse, setCopiedResponse] = useState<string | null>(null);
  const copyResetTimer = useRef<number | undefined>(undefined);
  const copied = copiedResponse !== null && copiedResponse === response && status === 'success';

  useEffect(() => {
    return () => {
      if (copyResetTimer.current !== undefined) {
        window.clearTimeout(copyResetTimer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (status !== 'success' || !response) return;
    const ok = await copyToClipboard(response);
    if (!ok) return;
    setCopiedResponse(response);
    if (copyResetTimer.current !== undefined) {
      window.clearTimeout(copyResetTimer.current);
    }
    copyResetTimer.current = window.setTimeout(() => setCopiedResponse(null), 2000);
  };

  const isLoading = status === 'loading';
  const paragraphs = response
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section
      aria-labelledby="generated-reply-heading"
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender text-primary">
            <Sparkles className="h-[18px] w-[18px]" strokeWidth={2.1} />
          </span>
          <div>
            <h2 id="generated-reply-heading" className="text-base font-bold text-ink sm:text-lg">
              AI Generated Reply
            </h2>
            <p className="text-xs text-muted">Draft via {MODEL_NAME}.</p>
          </div>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="nice-scroll min-h-[280px] flex-1 overflow-y-auto lg:max-h-[520px]">
        {status === 'idle' && (
          <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center">
            <img
              src={chatBot}
              alt="SupportAI robot waiting for a complaint"
              className="h-36 w-auto object-contain sm:h-44"
            />
            <h3 className="mt-4 text-base font-bold text-ink">Your AI reply will appear here</h3>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">
              Fill in the customer complaint, pick a tone, and click{' '}
              <span className="font-semibold text-ink">Generate Reply</span>. Nothing is shown until the
              backend responds.
            </p>
          </div>
        )}

        {status === 'loading' && <LoadingState />}

        {status === 'error' && (
          <div role="alert" className="flex h-full flex-col items-center justify-center px-6 py-12 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-danger-bg text-danger">
              <AlertTriangle className="h-7 w-7" strokeWidth={2.1} />
            </span>
            <h3 className="mt-5 text-base font-bold text-ink">Couldn&apos;t generate a reply</h3>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">{errorMessage}</p>
            <button
              type="button"
              onClick={onRegenerate}
              disabled={!canRegenerate || isLoading}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-lavender px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw className="h-4 w-4" strokeWidth={2.3} />
              Try again
            </button>
          </div>
        )}

        {status === 'success' && (
          <div className="px-5 py-5 sm:px-6 sm:py-6">
            <div className="space-y-4 text-[15px] leading-[1.75] text-ink/90">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="mt-6 flex items-start gap-2 rounded-xl bg-background px-3.5 py-3 text-xs leading-relaxed text-muted ring-1 ring-line">
              <Info className="mt-px h-4 w-4 shrink-0 text-primary" strokeWidth={2.2} />
              AI-generated draft. Please review before sending to the customer.
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-line px-5 py-4 sm:px-6">
        <button
          type="button"
          onClick={handleCopy}
          disabled={status !== 'success'}
          className={
            copied
              ? 'flex items-center justify-center gap-2 rounded-xl bg-success px-4 py-3 text-sm font-bold text-white transition-all duration-200'
              : 'flex items-center justify-center gap-2 rounded-xl border border-line bg-lavender/60 px-4 py-3 text-sm font-semibold text-primary-dark transition-all duration-200 hover:border-primary/40 hover:bg-lavender disabled:cursor-not-allowed disabled:opacity-50'
          }
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" strokeWidth={2.6} /> Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" strokeWidth={2.2} /> Copy Reply
            </>
          )}
        </button>
        <button
          type="button"
          onClick={onRegenerate}
          disabled={!canRegenerate || isLoading}
          className="flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.4} />
          ) : (
            <RefreshCw className="h-4 w-4" strokeWidth={2.2} />
          )}
          Regenerate
        </button>
      </div>
    </section>
  );
}
