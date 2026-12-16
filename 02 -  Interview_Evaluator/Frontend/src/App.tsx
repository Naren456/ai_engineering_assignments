import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import Sidebar from './components/Sidebar';
import EvaluateForm from './components/EvaluateForm';
import FeedbackCard from './components/FeedbackCard';
import History from './pages/History';
import QuestionBank from './pages/QuestionBank';
import Tips from './pages/Tips';
import Settings from './pages/Settings';
import { evaluateAnswer } from './services/interview.api';
import type {
  BankQuestion,
  EvaluateRequest,
  HistoryItem,
  InterviewFeedback,
  Page,
} from './types/interview';

interface Prefill {
  topic: string;
  difficulty: EvaluateRequest['difficulty'];
  question: string;
  answer: string;
}

const MOBILE_NAV: { id: Page; label: string }[] = [
  { id: 'practice', label: 'Practice' },
  { id: 'history', label: 'History' },
  { id: 'question-bank', label: 'Question Bank' },
  { id: 'tips', label: 'Tips & Guides' },
  { id: 'settings', label: 'Settings' },
];

const HISTORY_STORAGE_KEY = 'interview-history';

export default function App() {
  const [page, setPage] = useState<Page>('practice');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);
  const [prefill, setPrefill] = useState<Prefill>({
    topic: 'JavaScript',
    difficulty: 'Beginner',
    question: '',
    answer: '',
  });
  const [prefillKey, setPrefillKey] = useState(0);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as HistoryItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(historyItems));
  }, [historyItems]);

  const handleSubmit = async (input: EvaluateRequest) => {
    setLoading(true);
    setError(null);
    try {
      const result = await evaluateAnswer(input);
      setFeedback(result);
      setHistoryItems((previous) => [
        {
          id: String(Date.now()),
          date: new Date().toISOString(),
          topic: input.topic,
          difficulty: input.difficulty,
          question: input.question.trim(),
          answer: input.answer.trim(),
          feedback: result,
        },
        ...previous,
      ]);
    } catch (err) {
      setFeedback(null);
      setError(
        err instanceof Error
          ? err.message
          : 'Something unexpected went wrong. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const openPractice = (
    nextPrefill: Prefill,
    nextFeedback: InterviewFeedback | null,
  ) => {
    setPrefill(nextPrefill);
    setPrefillKey((key) => key + 1);
    setFeedback(nextFeedback);
    setError(null);
    setPage('practice');
  };

  const handleBankPractice = (question: BankQuestion) =>
    openPractice(
      {
        topic: question.topic,
        difficulty: question.difficulty,
        question: question.question,
        answer: '',
      },
      null,
    );

  const handleHistorySelect = (item: HistoryItem) =>
    openPractice(
      {
        topic: item.topic,
        difficulty: item.difficulty,
        question: item.question,
        answer: item.answer,
      },
      item.feedback,
    );

  return (
    <div>
      <div className="flex min-h-screen bg-background text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Sidebar page={page} onNavigate={setPage} />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <header className="flex items-start justify-between gap-4">
            <div>
              <h1 className="flex items-center gap-2.5 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                <Sparkles className="h-7 w-7 shrink-0 text-violet-600 dark:text-violet-300" />
                AI Interview Feedback
              </h1>
              <p className="mt-1.5 text-sm text-muted dark:text-slate-400">
                Get instant, constructive feedback on your technical interview
                answers.
              </p>
            </div>
          </header>

          <div className="nice-scroll mt-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {MOBILE_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPage(item.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition ${
                  page === item.id
                    ? 'border-violet-600 bg-violet-600 text-white'
                    : 'border-violet-100 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {page === 'practice' && (
            <div className="mt-6 grid items-start gap-6 xl:grid-cols-[430px_1fr]">
              <EvaluateForm
                key={prefillKey}
                initialTopic={prefill.topic}
                initialDifficulty={prefill.difficulty}
                initialQuestion={prefill.question}
                initialAnswer={prefill.answer}
                loading={loading}
                onSubmit={handleSubmit}
              />
              <FeedbackCard
                feedback={feedback}
                loading={loading}
                error={error}
              />
            </div>
          )}

          {page === 'history' && (
            <div className="mt-6">
              <History items={historyItems} onSelect={handleHistorySelect} />
            </div>
          )}

          {page === 'question-bank' && (
            <div className="mt-6">
              <QuestionBank onPractice={handleBankPractice} />
            </div>
          )}

          {page === 'tips' && (
            <div className="mt-6">
              <Tips />
            </div>
          )}

          {page === 'settings' && (
            <div className="mt-6">
              <Settings
                historyCount={historyItems.length}
                onClearHistory={() => setHistoryItems([])}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
