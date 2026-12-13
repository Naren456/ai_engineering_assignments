import { useCallback, useEffect, useState } from 'react';
import { Loader2, RefreshCw, ShieldCheck } from 'lucide-react';
import ToneSelector from '../components/ToneSelector';
import { API_BASE_URL, checkBackendConnection } from '../services/support.api';
import type { Tone } from '../types/support';

type ConnectionState = 'checking' | 'connected' | 'unreachable';

interface SettingsProps {
  appName: string;
  onAppNameChange: (name: string) => void;
  defaultTone: Tone;
  onDefaultToneChange: (tone: Tone) => void;
}

const inputClasses =
  'w-full rounded-xl border border-line bg-background/60 px-4 py-3 text-sm text-ink transition-all duration-200 focus:border-primary focus:bg-surface focus:outline-none focus:ring-4 focus:ring-primary/10';

export default function Settings({
  appName,
  onAppNameChange,
  defaultTone,
  onDefaultToneChange,
}: SettingsProps) {
  const [connection, setConnection] = useState<ConnectionState>('checking');

  const probeConnection = useCallback(async () => {
    setConnection('checking');
    const reachable = await checkBackendConnection();
    setConnection(reachable ? 'connected' : 'unreachable');
  }, []);

  useEffect(() => {
    let active = true;
    void checkBackendConnection().then((reachable) => {
      if (active) setConnection(reachable ? 'connected' : 'unreachable');
    });
    return () => {
      active = false;
    };
  }, []);

  const statusMeta =
    connection === 'connected'
      ? { label: 'Connected', dot: 'bg-success', text: 'text-success', ring: 'bg-success-bg' }
      : connection === 'unreachable'
        ? { label: 'Not reachable', dot: 'bg-danger', text: 'text-danger', ring: 'bg-danger-bg' }
        : { label: 'Checking…', dot: 'bg-muted', text: 'text-muted', ring: 'bg-background' };

  return (
    <div className="grid max-w-3xl gap-5">
      {/* Application */}
      <section aria-labelledby="settings-app-heading" className="rounded-3xl border border-line bg-surface shadow-card">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <h2 id="settings-app-heading" className="text-base font-bold text-ink">Application</h2>
          <p className="text-xs text-muted">Shown in the sidebar brand.</p>
        </div>
        <div className="px-5 py-5 sm:px-6">
          <label htmlFor="settings-app-name" className="mb-2 block text-sm font-semibold text-ink">
            Application name
          </label>
          <input
            id="settings-app-name"
            type="text"
            value={appName}
            maxLength={40}
            onChange={(event) => onAppNameChange(event.target.value)}
            placeholder="SupportAI"
            className={inputClasses}
          />
        </div>
      </section>

      {/* Backend connection */}
      <section aria-labelledby="settings-api-heading" className="rounded-3xl border border-line bg-surface shadow-card">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <h2 id="settings-api-heading" className="text-base font-bold text-ink">Backend API</h2>
          <p className="text-xs text-muted">Configured with the VITE_API_URL environment variable.</p>
        </div>
        <div className="space-y-4 px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="block text-sm font-semibold text-ink">API connection status</span>
              <span className={`mt-1 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${statusMeta.ring} ${statusMeta.text}`}>
                <span className={`h-2 w-2 rounded-full ${statusMeta.dot} ${connection === 'checking' ? 'animate-pulse' : ''}`} />
                {statusMeta.label}
              </span>
            </div>
            <button
              type="button"
              onClick={() => void probeConnection()}
              disabled={connection === 'checking'}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-lavender/60 px-4 py-2.5 text-sm font-semibold text-primary-dark transition hover:border-primary/40 hover:bg-lavender disabled:cursor-not-allowed disabled:opacity-60"
            >
              {connection === 'checking' ? (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.4} />
              ) : (
                <RefreshCw className="h-4 w-4" strokeWidth={2.3} />
              )}
              Test connection
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-background px-4 py-3 ring-1 ring-line">
              <span className="block text-xs font-semibold uppercase tracking-wide text-muted">Backend API URL</span>
              <span className="mt-1 block break-all font-mono text-[13px] text-ink">{API_BASE_URL}</span>
            </div>
            <div className="rounded-xl bg-background px-4 py-3 ring-1 ring-line">
              <span className="block text-xs font-semibold uppercase tracking-wide text-muted">Generate endpoint</span>
              <span className="mt-1 block break-all font-mono text-[13px] text-ink">
                POST {API_BASE_URL}/support/reply
              </span>
            </div>
          </div>

          {connection === 'unreachable' && (
            <p role="alert" className="rounded-xl bg-danger-bg px-4 py-3 text-[13px] leading-relaxed text-danger">
              The backend did not respond. Start it with <span className="font-mono font-semibold">npm run dev</span> in
              the Backend folder, then test the connection again.
            </p>
          )}
        </div>
      </section>

      {/* Default tone */}
      <section aria-labelledby="settings-tone-heading" className="rounded-3xl border border-line bg-surface shadow-card">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <h2 id="settings-tone-heading" className="text-base font-bold text-ink">Default response tone</h2>
          <p className="text-xs text-muted">Pre-selected on the Generate Reply form.</p>
        </div>
        <div className="px-5 py-5 sm:px-6">
          <ToneSelector value={defaultTone} onChange={onDefaultToneChange} />
        </div>
      </section>

      {/* Security note */}
      <section className="flex items-start gap-3 rounded-3xl border border-line bg-surface px-5 py-4 shadow-card sm:px-6">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-success-bg text-success">
          <ShieldCheck className="h-[18px] w-[18px]" strokeWidth={2.1} />
        </span>
        <div>
          <h2 className="text-sm font-bold text-ink">No API keys in the frontend</h2>
          <p className="mt-1 text-[13px] leading-relaxed text-muted">
            SupportAI never exposes the NVIDIA API key to the browser. All model calls go through the Express
            backend — the frontend only sends the customer name, complaint, and tone.
          </p>
        </div>
      </section>
    </div>
  );
}
