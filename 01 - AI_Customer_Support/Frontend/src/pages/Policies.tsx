import { Ban, CircleDollarSign, Info, PackageCheck, Undo2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import PolicyCard from '../components/PolicyCard';

interface PolicyWithIcon {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const POLICIES: PolicyWithIcon[] = [
  {
    id: 'returns',
    title: 'Returns',
    description: 'Returns are accepted within seven days of delivery.',
    icon: Undo2,
  },
  {
    id: 'refunds',
    title: 'Refunds',
    description: 'Refunds take five to seven business days after approval.',
    icon: CircleDollarSign,
  },
  {
    id: 'damaged-products',
    title: 'Damaged Products',
    description: 'Damaged products are eligible for replacement after verification.',
    icon: PackageCheck,
  },
  {
    id: 'order-cancellation',
    title: 'Order Cancellation',
    description: 'Orders may be cancelled only before shipment.',
    icon: Ban,
  },
];

export default function Policies() {
  return (
    <div>
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 shadow-card sm:px-5">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lavender text-primary">
          <Info className="h-4 w-4" strokeWidth={2.2} />
        </span>
        <p className="text-sm leading-relaxed text-muted">
          These policies are <span className="font-semibold text-ink">reference-only</span> in SupportAI. They are
          sent to the model with each request so generated drafts stay aligned with company policy — they cannot be
          edited here.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {POLICIES.map((policy) => (
          <PolicyCard
            key={policy.id}
            icon={policy.icon}
            title={policy.title}
            description={policy.description}
          />
        ))}
      </div>
    </div>
  );
}
