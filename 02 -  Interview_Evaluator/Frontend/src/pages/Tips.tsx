import { Lightbulb } from 'lucide-react';
import { TIPS } from '../types/interview';

export default function Tips() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
        Tips & Guides
      </h2>
      <p className="mt-1 text-sm text-muted dark:text-slate-400">
        Small habits that turn partial answers into full marks.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {TIPS.map((tip) => (
          <div
            key={tip.title}
            className="rounded-2xl border border-violet-100 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="inline-block rounded-xl bg-violet-100 p-2.5 dark:bg-violet-500/15">
              <Lightbulb className="h-5 w-5 text-violet-600 dark:text-violet-300" />
            </span>
            <h3 className="mt-4 font-bold text-slate-900 dark:text-white">
              {tip.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted dark:text-slate-400">
              {tip.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
