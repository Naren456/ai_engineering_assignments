import { useEffect, useRef } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, FileText, Loader2, Sparkles } from 'lucide-react';
import ToneSelector from './ToneSelector';
import type { Tone } from '../types/support';

export const MAX_COMPLAINT_LENGTH = 2000;

interface SupportFormProps {
  customerName: string;
  complaint: string;
  tone: Tone;
  nameError?: string;
  complaintError?: string;
  isLoading: boolean;
  onCustomerNameChange: (value: string) => void;
  onComplaintChange: (value: string) => void;
  onToneChange: (tone: Tone) => void;
  onSubmit: () => void;
}

const inputClasses =
  'w-full rounded-xl border border-line bg-background/60 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-all duration-200 focus:border-primary focus:bg-surface focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60';

export default function SupportForm({
  customerName,
  complaint,
  tone,
  nameError,
  complaintError,
  isLoading,
  onCustomerNameChange,
  onComplaintChange,
  onToneChange,
  onSubmit,
}: SupportFormProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize the complaint textarea to fit its content (capped).
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 320)}px`;
  }, [complaint]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  const isNearLimit = complaint.length >= MAX_COMPLAINT_LENGTH - 100;

  return (
    <section
      aria-labelledby="complaint-form-heading"
      className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card"
    >
      <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender text-primary">
          <FileText className="h-[18px] w-[18px]" strokeWidth={2.1} />
        </span>
        <div>
          <h2 id="complaint-form-heading" className="text-base font-bold text-ink sm:text-lg">
            Customer Complaint
          </h2>
          <p className="text-xs text-muted">Tell us what the customer reported.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5 px-5 py-5 sm:px-6 sm:py-6">
        <div>
          <label htmlFor="customer-name" className="mb-2 block text-sm font-semibold text-ink">
            Customer Name <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <input
            id="customer-name"
            type="text"
            value={customerName}
            onChange={(event) => onCustomerNameChange(event.target.value)}
            placeholder="Enter customer name"
            autoComplete="name"
            disabled={isLoading}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? 'customer-name-error' : undefined}
            className={`${inputClasses} ${nameError ? 'border-danger focus:border-danger focus:ring-danger/10' : ''}`}
          />
          {nameError && (
            <p id="customer-name-error" role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-danger">
              <AlertCircle className="h-4 w-4 shrink-0" /> {nameError}
            </p>
          )}
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between gap-3">
            <label htmlFor="customer-complaint" className="text-sm font-semibold text-ink">
              Customer Complaint <span className="text-danger" aria-hidden="true">*</span>
            </label>
            <span
              className={`text-xs tabular-nums ${isNearLimit ? 'font-semibold text-danger' : 'text-muted'}`}
              aria-label={`${complaint.length} of ${MAX_COMPLAINT_LENGTH} characters used`}
            >
              {complaint.length}/{MAX_COMPLAINT_LENGTH}
            </span>
          </div>
          <textarea
            id="customer-complaint"
            ref={textareaRef}
            value={complaint}
            onChange={(event) => onComplaintChange(event.target.value)}
            placeholder="Describe the customer's issue here..."
            rows={4}
            maxLength={MAX_COMPLAINT_LENGTH}
            disabled={isLoading}
            aria-invalid={Boolean(complaintError)}
            aria-describedby={complaintError ? 'customer-complaint-error' : undefined}
            className={`${inputClasses} nice-scroll min-h-[104px] resize-none overflow-y-auto leading-relaxed ${
              complaintError ? 'border-danger focus:border-danger focus:ring-danger/10' : ''
            }`}
          />
          {complaintError && (
            <p id="customer-complaint-error" role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-danger">
              <AlertCircle className="h-4 w-4 shrink-0" /> {complaintError}
            </p>
          )}
        </div>

        <ToneSelector value={tone} onChange={onToneChange} disabled={isLoading} />

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-[#8b5cf6] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(112,64,232,0.65)] transition-all duration-200 hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-70 disabled:shadow-none sm:text-[15px]"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2.4} />
              Generating your response...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" strokeWidth={2.2} />
              Generate Reply
            </>
          )}
        </button>
      </form>
    </section>
  );
}
