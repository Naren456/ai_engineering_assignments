import {
  AlertCircle,
  Compass,
  Loader2,
  Sparkles,
} from 'lucide-react';

function renderLine(line: string, key: number) {
  const isHeading = /^\d+\.\s/.test(line);
  const parts = line.split(/(https?:\/\/[^\s)]+)/g);

  return (
    <p
      key={key}
      className={
        isHeading
          ? 'mt-5 text-base font-bold text-slate-900 first:mt-0'
          : 'leading-relaxed'
      }
    >
      {parts.map((part, index) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noreferrer"
            className="break-all font-medium text-violet-600 underline"
          >
            {part}
          </a>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

interface AnswerCardProps {
  response: string | null;
  loading: boolean;
  error: string | null;
}

export default function AnswerCard({ response, loading, error }: AnswerCardProps) {
  return (
    <section className="h-full rounded-3xl border border-violet-100 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-violet-100 p-2.5">
            <Sparkles className="h-5 w-5 text-violet-600" />
          </span>
          <h2 className="text-xl font-bold text-slate-900">Recommendation</h2>
        </div>
        <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
          Store + web
        </span>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Loader2 className="h-10 w-10 animate-spin text-violet-600" />
            <p className="mt-4 font-semibold text-slate-800">
              Thinking...
            </p>
            <p className="mt-1 text-sm text-muted">
              This usually takes a few seconds.
            </p>
          </div>
        ) : error ? (
          <div className="flex gap-3 rounded-2xl bg-rose-50 p-5">
            <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-500" />
            <div>
              <p className="font-bold text-rose-700">Could not answer</p>
              <p className="mt-1 text-sm leading-relaxed text-rose-600">
                {error}
              </p>
            </div>
          </div>
        ) : !response ? (
          <div className="flex flex-col items-center py-16 text-center">
            <span className="rounded-full bg-violet-100 p-5">
              <Compass className="h-10 w-10 text-violet-600" />
            </span>
            <p className="mt-5 text-lg font-bold text-slate-900">No recommendation yet</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Ask for a product or recommendation above — store prices and stock come from the catalogue, web comparison only when you ask.
            </p>
          </div>
        ) : (
          <div className="nice-scroll max-h-[72vh] space-y-2 overflow-y-auto pr-2 text-sm text-slate-700">
            {response
              .split('\n')
              .map((line, index) =>
                line.trim() ? (
                  renderLine(line, index)
                ) : (
                  <div key={index} className="h-2" />
                ),
              )}
          </div>
        )}
      </div>
    </section>
  );
}
