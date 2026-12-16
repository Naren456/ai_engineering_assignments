import { useState } from 'react';
import { Loader2, MessageCircle, Sparkles } from 'lucide-react';
import { EXAMPLE_PROMPTS } from '../types/chat';

const textareaClassName =
  'w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100';

interface ChatFormProps {
  loading: boolean;
  onSubmit: (prompt: string) => void;
}

export default function ChatForm({ loading, onSubmit }: ChatFormProps) {
  const [prompt, setPrompt] = useState('');

  const canSubmit = prompt.trim() !== '' && !loading;

  return (
    <section className="rounded-3xl border border-violet-100 bg-white p-6 shadow-card">
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-violet-100 p-2.5">
          <MessageCircle className="h-5 w-5 text-violet-600" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-slate-900">Ask a Question</h2>
          <p className="mt-0.5 text-sm text-muted">
            Type your question — or tap an example below.
          </p>
        </div>
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (canSubmit) onSubmit(prompt.trim());
        }}
      >
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          rows={4}
          placeholder="Ask about your spending, e.g. How much did I spend on food?"
          className={textareaClassName}
        />

        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => setPrompt(example)}
              className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700 transition hover:bg-violet-100"
            >
              {example}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 py-3.5 text-base font-semibold text-white shadow-pop transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Thinking...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Ask About Expenses
            </>
          )}
        </button>
      </form>
    </section>
  );
}
