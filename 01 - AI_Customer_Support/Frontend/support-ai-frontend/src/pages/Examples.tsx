import {
  ArrowRight,
  CalendarClock,
  CircleDollarSign,
  HandCoins,
  Info,
  PackageX,
  Truck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { SupportExample } from '../types/support';

interface ExampleWithIcon extends SupportExample {
  icon: LucideIcon;
}

const EXAMPLES: ExampleWithIcon[] = [
  {
    id: 'damaged-product',
    title: 'Damaged product',
    description: 'The customer reports an item arrived damaged.',
    complaint: 'I received a damaged product yesterday.',
    icon: PackageX,
  },
  {
    id: 'late-return',
    title: 'Late return',
    description: 'The customer wants to return an item outside the return window.',
    complaint: 'I want to return a product delivered 15 days ago.',
    icon: CalendarClock,
  },
  {
    id: 'refund',
    title: 'Refund status',
    description: 'The customer is asking where an approved refund is.',
    complaint: 'My refund was approved two days ago. Where is my money?',
    icon: CircleDollarSign,
  },
  {
    id: 'cancellation',
    title: 'Order cancellation',
    description: 'The customer wants to cancel an order that has already shipped.',
    complaint: 'I want to cancel my order, but it has already been shipped.',
    icon: Truck,
  },
  {
    id: 'compensation',
    title: 'Compensation request',
    description: 'The customer is demanding compensation for inconvenience.',
    complaint: 'I demand INR 10,000 compensation for my inconvenience.',
    icon: HandCoins,
  },
];

interface ExamplesProps {
  onUseExample: (complaint: string) => void;
}

export default function Examples({ onUseExample }: ExamplesProps) {
  return (
    <div>
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 shadow-card sm:px-5">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lavender text-primary">
          <Info className="h-4 w-4" strokeWidth={2.2} />
        </span>
        <p className="text-sm leading-relaxed text-muted">
          Choosing an example fills the complaint form on the Generate Reply page —{' '}
          <span className="font-semibold text-ink">no reply is generated until you click Generate Reply</span>,
          and every reply comes from the backend.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {EXAMPLES.map((example) => {
          const Icon = example.icon;
          return (
            <article
              key={example.id}
              className="group flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-pop"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lavender text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={2.1} />
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">{example.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{example.description}</p>
              <blockquote className="mt-3 flex-1 rounded-xl bg-background px-3.5 py-3 text-sm italic leading-relaxed text-ink/80 ring-1 ring-line">
                &ldquo;{example.complaint}&rdquo;
              </blockquote>
              <button
                type="button"
                onClick={() => onUseExample(example.complaint)}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-lavender/70 px-4 py-2.5 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-white"
              >
                Use this example
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.3} />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
