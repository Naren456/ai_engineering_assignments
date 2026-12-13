import type { LucideIcon } from 'lucide-react';

interface PolicyCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function PolicyCard({ icon: Icon, title, description }: PolicyCardProps) {
  return (
    <article className="group rounded-2xl border border-line bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-pop sm:p-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lavender text-primary transition-colors group-hover:bg-primary group-hover:text-white">
        <Icon className="h-5 w-5" strokeWidth={2.1} />
      </span>
      <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
    </article>
  );
}
