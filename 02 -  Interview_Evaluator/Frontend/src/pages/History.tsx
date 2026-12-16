import { Clock } from 'lucide-react';
import { VERDICT_CLASSES } from '../types/interview';
import type { HistoryItem } from '../types/interview';

interface HistoryProps {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
}

export default function History({ items, onSelect }: HistoryProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
        History
      </h2>
      <p className="mt-1 text-sm text-muted dark:text-slate-400">
        Your past evaluations, saved in this browser.
      </p>

      {items.length === 0 ? (
        <div className="mt-5 flex flex-col items-center rounded-3xl border border-violet-100 bg-white px-6 py-14 text-center shadow-card dark:border-slate-800 dark:bg-slate-900">
          <span className="rounded-full bg-violet-100 p-4 dark:bg-violet-500/15">
            <Clock className="h-8 w-8 text-violet-600 dark:text-violet-300" />
          </span>
          <p className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
            No evaluations yet
          </p>
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted dark:text-slate-400">
            Your evaluated answers will appear here. Practice a question first!
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className="block w-full rounded-2xl border border-violet-100 bg-white p-4 text-left shadow-card transition hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-500/50"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                  {item.topic}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.difficulty}
                </span>
                <span className="ml-auto text-xs text-muted dark:text-slate-400">
                  {new Date(item.date).toLocaleDateString(undefined, {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <p className="mt-2.5 font-semibold text-slate-900 dark:text-white">
                {item.question}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-extrabold text-violet-600 dark:text-violet-300">
                  Score {item.feedback.score}/10
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${VERDICT_CLASSES[item.feedback.verdict]}`}
                >
                  {item.feedback.verdict}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
