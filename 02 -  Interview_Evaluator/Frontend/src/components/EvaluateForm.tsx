import { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ChevronDown,
  Loader2,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { DIFFICULTIES, TOPICS } from '../types/interview';
import type { Difficulty, EvaluateRequest } from '../types/interview';

const TOPIC_BADGES: Record<string, { text: string; className: string }> = {
  JavaScript: { text: 'JS', className: 'bg-yellow-400 text-yellow-950' },
  TypeScript: { text: 'TS', className: 'bg-blue-500 text-white' },
  React: { text: 'Re', className: 'bg-cyan-400 text-cyan-950' },
  'Node.js': { text: 'N', className: 'bg-green-500 text-white' },
  Python: { text: 'Py', className: 'bg-amber-300 text-amber-950' },
  DSA: { text: 'DSA', className: 'bg-violet-600 text-xs text-white' },
  'System Design': { text: 'SD', className: 'bg-slate-700 text-white' },
};

const selectClassName =
  'w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pr-10 text-sm font-medium text-slate-800 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-violet-500/20';

const inputClassName =
  'w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-violet-500/20';

interface EvaluateFormProps {
  initialTopic: string;
  initialDifficulty: Difficulty;
  initialQuestion: string;
  initialAnswer: string;
  loading: boolean;
  onSubmit: (input: EvaluateRequest) => void;
}

export default function EvaluateForm({
  initialTopic,
  initialDifficulty,
  initialQuestion,
  initialAnswer,
  loading,
  onSubmit,
}: EvaluateFormProps) {
  const [topic, setTopic] = useState(initialTopic);
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [question, setQuestion] = useState(initialQuestion);
  const [answer, setAnswer] = useState(initialAnswer);
  const [referenceAnswer, setReferenceAnswer] = useState('');
  const [showReference, setShowReference] = useState(false);

  const badge = TOPIC_BADGES[topic] ?? {
    text: topic.slice(0, 2).toUpperCase(),
    className: 'bg-slate-200 text-slate-700',
  };

  const canSubmit = question.trim() !== '' && answer.trim() !== '' && !loading;

  return (
    <section className="rounded-3xl border border-violet-100 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-violet-100 p-2.5 dark:bg-violet-500/15">
          <MessageSquare className="h-5 w-5 text-violet-600 dark:text-violet-300" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Evaluate Your Answer
          </h2>
          <p className="mt-0.5 text-sm text-muted dark:text-slate-400">
            Enter an interview question, your answer and get AI-powered feedback.
          </p>
        </div>
      </div>

      <form
        className="mt-6 space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (canSubmit) {
            onSubmit({
              topic,
              difficulty,
              question,
              answer,
              referenceAnswer: showReference ? referenceAnswer : undefined,
            });
          }
        }}
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Topic
            </p>
            <div className="relative mt-2">
              <span
                className={`pointer-events-none absolute top-1/2 left-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-xs font-bold ${badge.className}`}
              >
                {badge.text}
              </span>
              <select
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className={`${selectClassName} pl-12`}
                aria-label="Topic"
              >
                {TOPICS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Difficulty
            </p>
            <div className="relative mt-2">
              <BarChart3 className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-violet-600 dark:text-violet-300" />
              <select
                value={difficulty}
                onChange={(event) =>
                  setDifficulty(event.target.value as Difficulty)
                }
                className={`${selectClassName} pl-11`}
                aria-label="Difficulty"
              >
                {DIFFICULTIES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Interview Question
          </p>
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            rows={3}
            placeholder="e.g. What is a closure in JavaScript?"
            className={inputClassName}
          />
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Your Answer
          </p>
          <textarea
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            rows={4}
            placeholder="Type your answer here..."
            className={inputClassName}
          />
        </div>

        <div>
          <button
            type="button"
            onClick={() => setShowReference((open) => !open)}
            className="flex w-full items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-left transition hover:border-violet-300 dark:border-slate-700 dark:hover:border-violet-500/50"
          >
            <BookOpen className="h-5 w-5 shrink-0 text-violet-600 dark:text-violet-300" />
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Reference Answer{' '}
              <span className="font-normal text-muted dark:text-slate-400">
                (Optional)
              </span>
            </span>
            <ChevronDown
              className={`ml-auto h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                showReference ? 'rotate-180' : ''
              }`}
            />
          </button>
          {showReference && (
            <textarea
              value={referenceAnswer}
              onChange={(event) => setReferenceAnswer(event.target.value)}
              rows={3}
              placeholder="Paste the expected answer to compare against..."
              className={`${inputClassName} mt-3`}
            />
          )}
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 py-3.5 text-base font-semibold text-white shadow-pop transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Evaluating...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Get AI Feedback
            </>
          )}
        </button>
      </form>
    </section>
  );
}
