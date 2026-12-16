import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import ChatForm from './components/ChatForm';
import AnswerCard from './components/AnswerCard';
import { askAssistant } from './services/helpdesk.api';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<string | null>(null);

  const handleSubmit = async (prompt: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await askAssistant({ prompt });
      setResponse(result);
    } catch (err) {
      setResponse(null);
      setError(
        err instanceof Error
          ? err.message
          : 'Something unexpected went wrong. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-slate-900">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex items-center gap-3.5">
          <span className="rounded-2xl bg-violet-600 p-3 shadow-pop">
            <GraduationCap className="h-7 w-7 text-white" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              AI University Helpdesk
            </h1>
            <p className="mt-1 text-sm text-muted">
              Ask about deadlines, attendance, fees, library hours, and policies — answered from official university information.
            </p>
          </div>
        </header>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[430px_1fr]">
          <ChatForm loading={loading} onSubmit={handleSubmit} />
          <AnswerCard response={response} loading={loading} error={error} />
        </div>
      </main>
    </div>
  );
}
