import { ArrowRight } from 'lucide-react';
import { QUESTION_BANK } from '../types/interview';
import type { BankQuestion } from '../types/interview';

interface QuestionBankProps {
  onPractice: (question: BankQuestion) => void;
}

export default function QuestionBank({ onPractice }: QuestionBankProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
        Question Bank
      </h2>
      <p className="mt-1 text-sm text-muted dark:text-slate-400">
        Pick a question to practice it right away.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {QUESTION_BANK.map((item) => (
          <div
            key={item.question}
            className="flex flex-col rounded-2xl border border-violet-100 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                {item.topic}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.difficulty}
              </span>
            </div>
            <p className="mt-3 flex-1 leading-relaxed font-semibold text-slate-900 dark:text-white">
              {item.question}
            </p>
            <button
              type="button"
              onClick={() => onPractice(item)}
              className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-violet-600 transition-all hover:gap-2.5 dark:text-violet-300"
            >
              Practice this question
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
