import ResponseCard from '../components/ResponseCard';
import SupportForm from '../components/SupportForm';
import type { ResponseStatus, Tone } from '../types/support';

interface DashboardProps {
  customerName: string;
  complaint: string;
  tone: Tone;
  nameError?: string;
  complaintError?: string;
  status: ResponseStatus;
  response: string;
  errorMessage: string;
  onCustomerNameChange: (value: string) => void;
  onComplaintChange: (value: string) => void;
  onToneChange: (tone: Tone) => void;
  onGenerate: () => void;
}

export default function Dashboard({
  customerName,
  complaint,
  tone,
  nameError,
  complaintError,
  status,
  response,
  errorMessage,
  onCustomerNameChange,
  onComplaintChange,
  onToneChange,
  onGenerate,
}: DashboardProps) {
  const isLoading = status === 'loading';
  const canRegenerate = customerName.trim() !== '' && complaint.trim() !== '' && !isLoading;

  return (
    <div className="grid items-stretch gap-5 xl:grid-cols-2 xl:gap-6">
      <SupportForm
        customerName={customerName}
        complaint={complaint}
        tone={tone}
        nameError={nameError}
        complaintError={complaintError}
        isLoading={isLoading}
        onCustomerNameChange={onCustomerNameChange}
        onComplaintChange={onComplaintChange}
        onToneChange={onToneChange}
        onSubmit={onGenerate}
      />
      <ResponseCard
        status={status}
        response={response}
        errorMessage={errorMessage}
        canRegenerate={canRegenerate}
        onRegenerate={onGenerate}
      />
    </div>
  );
}
