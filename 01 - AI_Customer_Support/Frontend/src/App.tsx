import { useCallback, useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Examples from './pages/Examples';
import Policies from './pages/Policies';
import Settings from './pages/Settings';
import { generateSupportReply } from './services/support.api';
import type { Page, ResponseStatus, Tone } from './types/support';

const PAGE_HEADINGS: Record<Page, { title: string; subtitle: string; showProviderBadge: boolean }> = {
  dashboard: {
    title: 'AI Customer Support Assistant',
    subtitle: 'Turn customer complaints into professional, policy-compliant responses using AI.',
    showProviderBadge: true,
  },
  examples: {
    title: 'Examples',
    subtitle: 'Sample customer complaints — pick one to fill the Generate Reply form.',
    showProviderBadge: false,
  },
  policies: {
    title: 'Company Policies',
    subtitle: 'The policies every generated draft is checked against.',
    showProviderBadge: false,
  },
  settings: {
    title: 'Settings',
    subtitle: 'Application and backend connection settings.',
    showProviderBadge: false,
  },
};

export default function App() {
  const [page, setPage] = useState<Page>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [appName, setAppName] = useState('SupportAI');

  const [customerName, setCustomerName] = useState('');
  const [complaint, setComplaint] = useState('');
  const [tone, setTone] = useState<Tone>('professional');
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [complaintError, setComplaintError] = useState<string | undefined>(undefined);

  const [status, setStatus] = useState<ResponseStatus>('idle');
  const [response, setResponse] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleNavigate = useCallback((nextPage: Page) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCustomerNameChange = useCallback((value: string) => {
    setCustomerName(value);
    if (value.trim() !== '') setNameError(undefined);
  }, []);

  const handleComplaintChange = useCallback((value: string) => {
    setComplaint(value);
    if (value.trim() !== '') setComplaintError(undefined);
  }, []);

  const resetResponse = useCallback(() => {
    setStatus('idle');
    setResponse('');
    setErrorMessage('');
  }, []);

  const handleGenerate = useCallback(async () => {
    if (status === 'loading') return;

    const trimmedName = customerName.trim();
    const trimmedComplaint = complaint.trim();
    const nextNameError =
      trimmedName === '' ? 'Customer name is required.' : undefined;
    const nextComplaintError =
      trimmedComplaint === '' ? 'Complaint cannot be empty.' : undefined;

    setNameError(nextNameError);
    setComplaintError(nextComplaintError);

    if (nextNameError || nextComplaintError) {
      resetResponse();
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const reply = await generateSupportReply({
        customerName: trimmedName,
        complaint: trimmedComplaint,
        tone,
      });
      setResponse(reply);
      setStatus('success');
    } catch (error) {
      setResponse('');
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Something unexpected went wrong while generating the reply. Please try again.',
      );
      setStatus('error');
    }
  }, [complaint, customerName, resetResponse, status, tone]);

  const handleUseExample = useCallback(
    (exampleComplaint: string) => {
      setComplaint(exampleComplaint);
      setComplaintError(undefined);
      resetResponse();
      handleNavigate('dashboard');
    },
    [handleNavigate, resetResponse],
  );

  const heading = PAGE_HEADINGS[page];

  return (
    <div className="min-h-screen bg-background font-sans text-ink">
      <Sidebar
        appName={appName.trim() === '' ? 'SupportAI' : appName}
        activePage={page}
        onNavigate={handleNavigate}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="lg:pl-[260px]">
        <main className="mx-auto w-full max-w-[1280px] px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
          <Header
            onOpenMobileNav={() => setMobileNavOpen(true)}
            title={heading.title}
            subtitle={heading.subtitle}
            showProviderBadge={heading.showProviderBadge}
          />

          {page === 'dashboard' && (
            <Dashboard
              customerName={customerName}
              complaint={complaint}
              tone={tone}
              nameError={nameError}
              complaintError={complaintError}
              status={status}
              response={response}
              errorMessage={errorMessage}
              onCustomerNameChange={handleCustomerNameChange}
              onComplaintChange={handleComplaintChange}
              onToneChange={setTone}
              onGenerate={() => void handleGenerate()}
            />
          )}

          {page === 'examples' && <Examples onUseExample={handleUseExample} />}
          {page === 'policies' && <Policies />}
          {page === 'settings' && (
            <Settings
              appName={appName}
              onAppNameChange={setAppName}
              defaultTone={tone}
              onDefaultToneChange={setTone}
            />
          )}

          <footer className="mt-10 border-t border-line pt-5 text-center text-xs leading-relaxed text-muted">
            SupportAI generates drafts only — it never approves refunds, replacements, or compensation on behalf of
            the company. Always review the reply before sending it to the customer.
          </footer>
        </main>
      </div>
    </div>
  );
}
