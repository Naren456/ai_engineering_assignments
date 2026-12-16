import { useState } from 'react';
import { Briefcase } from 'lucide-react';
import CareerForm from './components/CareerForm';
import ResultCard from './components/ResultCard';
import { analyzeCareer } from './services/career.api';
import type { CareerRequest } from './types/career';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<string | null>(null);

  const handleSubmit = async (input: CareerRequest) => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeCareer(input);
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
            <Briefcase className="h-7 w-7 text-white" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              AI Career Research Assistant
            </h1>
            <p className="mt-1 text-sm text-muted">
              Research current job requirements, compare them with your
              skills, and get a practical learning roadmap.
            </p>
          </div>
        </header>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[430px_1fr]">
          <CareerForm loading={loading} onSubmit={handleSubmit} />
          <ResultCard response={response} loading={loading} error={error} />
        </div>

        <p className="mt-8 text-center text-xs text-muted">
          Recommendations are grounded in the live sources listed in your
          roadmap — always open them to verify before you rely on a claim.
        </p>
      </main>
    </div>
  );
}
