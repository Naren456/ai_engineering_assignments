import { API_BASE_URL, MODEL_NAME } from '../services/interview.api';

interface SettingsProps {
  historyCount: number;
  onClearHistory: () => void;
}

const cardClassName =
  'rounded-2xl border border-violet-100 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900';

const valueClassName =
  'mt-2 break-all rounded-xl bg-slate-50 px-4 py-3 font-mono text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100';

export default function Settings({
  historyCount,
  onClearHistory,
}: SettingsProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
        Settings
      </h2>
      <p className="mt-1 text-sm text-muted dark:text-slate-400">
        Backend connection and saved data.
      </p>

      <div className="mt-5 max-w-2xl space-y-4">
        <div className={cardClassName}>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Backend API
          </p>
          <p className={valueClassName}>{API_BASE_URL}</p>
          <p className="mt-2 text-xs text-muted dark:text-slate-400">
            Set via VITE_API_URL in Frontend/.env
          </p>
        </div>

        <div className={cardClassName}>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            AI Model
          </p>
          <p className={valueClassName}>{MODEL_NAME}</p>
          <p className="mt-2 text-xs text-muted dark:text-slate-400">
            Set via NVIDIA_MODEL in Backend/.env (mirrored here by
            VITE_MODEL_NAME)
          </p>
        </div>

        <div className={cardClassName}>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Saved history
          </p>
          <p className="mt-1 text-sm text-muted dark:text-slate-400">
            {historyCount} saved evaluation{historyCount === 1 ? '' : 's'}{' '}
            stored in this browser.
          </p>
          <button
            type="button"
            disabled={historyCount === 0}
            onClick={onClearHistory}
            className="mt-4 rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-500/40 dark:text-rose-300 dark:hover:bg-rose-500/10"
          >
            Clear history
          </button>
        </div>
      </div>
    </div>
  );
}
