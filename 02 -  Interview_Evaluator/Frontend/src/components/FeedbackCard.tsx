import type { ReactNode } from 'react';
import {
  AlertCircle,
  BookOpen,
  Bot,
  HelpCircle,
  Loader2,
  Sparkles,
  Target,
  ThumbsUp,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { VERDICT_CLASSES } from '../types/interview';
import type { InterviewFeedback } from '../types/interview';

interface SectionProps {
  title: string;
  icon: LucideIcon;
  iconClassName: string;
  boxClassName: string;
  children: ReactNode;
}

function Section({
  title,
  icon: Icon,
  iconClassName,
  boxClassName,
  children,
}: SectionProps) {
  return (
    <div className={`rounded-2xl p-4 sm:p-5 ${boxClassName}`}>
      <h3 className="flex items-center gap-2.5 text-base font-bold text-slate-900 dark:text-white">
        <Icon className={`h-5 w-5 shrink-0 ${iconClassName}`} />
        {title}
      </h3>
      <div className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
        {children}
      </div>
    </div>
  );
}

function Bullet({ text }: { text: string }) {
  const colonIndex = text.indexOf(': ');
  if (colonIndex > 0 && colonIndex < 60) {
    return (
      <li>
        <strong className="font-semibold text-slate-900 dark:text-white">
          {text.slice(0, colonIndex + 1)}
        </strong>
        {text.slice(colonIndex + 1)}
      </li>
    );
  }
  return <li>{text}</li>;
}

interface FeedbackCardProps {
  feedback: InterviewFeedback | null;
  loading: boolean;
  error: string | null;
}

export default function FeedbackCard({
  feedback,
  loading,
  error,
}: FeedbackCardProps) {
  return (
    <section className="h-full rounded-3xl border border-violet-100 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-violet-100 p-2.5 dark:bg-violet-500/15">
            <Sparkles className="h-5 w-5 text-violet-600 dark:text-violet-300" />
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            AI Feedback
          </h2>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
          <Bot className="h-4 w-4" />
          Evaluated by AI
        </span>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Loader2 className="h-10 w-10 animate-spin text-violet-600 dark:text-violet-300" />
            <p className="mt-4 font-semibold text-slate-800 dark:text-slate-100">
              Evaluating your answer...
            </p>
            <p className="mt-1 text-sm text-muted dark:text-slate-400">
              This usually takes a few seconds.
            </p>
          </div>
        ) : error ? (
          <div className="flex gap-3 rounded-2xl bg-rose-50 p-5 dark:bg-rose-500/10">
            <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-500" />
            <div>
              <p className="font-bold text-rose-700 dark:text-rose-300">
                Could not evaluate
              </p>
              <p className="mt-1 text-sm leading-relaxed text-rose-600 dark:text-rose-200">
                {error}
              </p>
            </div>
          </div>
        ) : !feedback ? (
          <div className="flex flex-col items-center py-16 text-center">
            <span className="rounded-full bg-violet-100 p-5 dark:bg-violet-500/15">
              <Sparkles className="h-10 w-10 text-violet-600 dark:text-violet-300" />
            </span>
            <p className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
              No feedback yet
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted dark:text-slate-400">
              Enter a question and your answer, then click Get AI Feedback to
              see your score, strengths, and suggestions here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 divide-x divide-violet-200/70 rounded-2xl bg-violet-50 py-5 text-center dark:divide-slate-700 dark:bg-violet-500/10">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Score
                </p>
                <p className="mt-1">
                  <span className="text-4xl font-extrabold text-violet-600 dark:text-violet-300">
                    {feedback.score}
                  </span>
                  <span className="ml-1 text-2xl font-bold text-violet-400">
                    /10
                  </span>
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Verdict
                </p>
                <span
                  className={`mt-2 inline-block rounded-full px-4 py-1.5 font-semibold ${VERDICT_CLASSES[feedback.verdict]}`}
                >
                  {feedback.verdict}
                </span>
              </div>
            </div>

            {feedback.strengths.length > 0 && (
              <Section
                title="Strengths"
                icon={ThumbsUp}
                iconClassName="text-emerald-600 dark:text-emerald-400"
                boxClassName="bg-emerald-50 dark:bg-emerald-500/10"
              >
                <ul className="list-disc space-y-1.5 pl-5">
                  {feedback.strengths.map((item, index) => (
                    <Bullet key={index} text={item} />
                  ))}
                </ul>
              </Section>
            )}

            {feedback.missingConcepts.length > 0 && (
              <Section
                title="Missing Concepts"
                icon={Target}
                iconClassName="text-rose-500"
                boxClassName="bg-rose-50 dark:bg-rose-500/10"
              >
                <ul className="list-disc space-y-1.5 pl-5">
                  {feedback.missingConcepts.map((item, index) => (
                    <Bullet key={index} text={item} />
                  ))}
                </ul>
              </Section>
            )}

            {feedback.improvedAnswer && (
              <Section
                title="Improved Answer"
                icon={BookOpen}
                iconClassName="text-blue-500"
                boxClassName="bg-blue-50 dark:bg-blue-500/10"
              >
                <p className="rounded-xl border border-blue-100 bg-white/70 p-3.5 italic dark:border-slate-700 dark:bg-slate-900/60">
                  {feedback.improvedAnswer}
                </p>
              </Section>
            )}

            {feedback.followUpQuestion && (
              <Section
                title="Follow-up Question"
                icon={HelpCircle}
                iconClassName="text-violet-600 dark:text-violet-300"
                boxClassName="bg-violet-50 dark:bg-violet-500/10"
              >
                <p>{feedback.followUpQuestion}</p>
              </Section>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
