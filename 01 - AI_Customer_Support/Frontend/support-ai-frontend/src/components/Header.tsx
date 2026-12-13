import { Menu } from 'lucide-react';
import NvidiaLogo from './NvidiaLogo';

interface HeaderProps {
  onOpenMobileNav: () => void;
  title?: string;
  subtitle?: string;
  showProviderBadge?: boolean;
}

export default function Header({
  onOpenMobileNav,
  title = 'AI Customer Support Assistant',
  subtitle = 'Turn customer complaints into professional, policy-compliant responses using AI.',
  showProviderBadge = true,
}: HeaderProps) {
  return (
    <header className="mb-6 sm:mb-8">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label="Open navigation"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink shadow-sm transition hover:border-primary/40 hover:text-primary lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-3xl">
              {title}
            </h1>
          </div>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">{subtitle}</p>
        </div>

        {showProviderBadge && (
        <div className="hidden shrink-0 items-center gap-2 rounded-full border border-line bg-surface py-2 pl-3 pr-4 shadow-sm sm:inline-flex">
          <NvidiaLogo className="h-5 w-5 shrink-0" />
          <span className="whitespace-nowrap text-[13px] text-muted">
            Powered by <span className="font-semibold text-ink">NVIDIA</span>
          </span>
        </div>
        )}
      </div>
    </header>
  );
}
