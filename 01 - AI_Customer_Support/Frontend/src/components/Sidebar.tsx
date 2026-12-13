import { LayoutGrid, Settings, ShieldCheck, Sparkles, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import headphoneLogo from '../assets/headphone.png';
import chatBot from '../assets/chat-bot.png';
import type { Page } from '../types/support';

interface NavItem {
  id: Page;
  label: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Generate Reply', icon: Sparkles },
  { id: 'examples', label: 'Examples', icon: LayoutGrid },
  { id: 'policies', label: 'Company Policies', icon: ShieldCheck },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  appName: string;
  activePage: Page;
  onNavigate: (page: Page) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarContent({ appName, activePage, onNavigate }: Omit<SidebarProps, 'mobileOpen' | 'onCloseMobile'>) {
  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 pb-2 pt-6">
        <img
          src={headphoneLogo}
          alt={`${appName} logo`}
          className="h-11 w-11 shrink-0 object-contain"
        />
        <span className="text-xl font-bold tracking-tight text-white">{appName}</span>
      </div>

      {/* Navigation */}
      <nav aria-label="Primary" className="mt-6 flex-1 space-y-1.5 px-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activePage;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={
                isActive
                  ? 'flex w-full items-center gap-3 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(112,64,232,0.7)] transition-all duration-200'
                  : 'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white'
              }
            >
              <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Mascot + promo card */}
      <div className="px-4 pb-6 pt-4">
        <div className="relative mt-10 rounded-2xl border border-white/10 bg-white/[0.07] px-4 pb-4 pt-2 text-center">
          <img
            src={chatBot}
            alt="SupportAI robot assistant"
            className="absolute -top-14 left-1/2 h-28 w-auto -translate-x-1/2 object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.35)]"
          />
          <div className="mt-14">
            <p className="text-sm font-bold leading-snug text-white">
              AI-Powered
              <br />
              Support Replies
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/60">
              Generate polite, policy-compliant responses in seconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({
  appName,
  activePage,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleNavigate = (page: Page) => {
    onNavigate(page);
    onCloseMobile();
  };

  return (
    <>
      {/* Desktop: fixed sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] shrink-0 bg-gradient-to-b from-primary-dark via-[#33236b] to-primary-deep lg:block">
        <SidebarContent appName={appName} activePage={activePage} onNavigate={handleNavigate} />
      </aside>

      {/* Mobile: drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${mobileOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={onCloseMobile}
          className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`absolute inset-y-0 left-0 w-[272px] max-w-[85vw] bg-gradient-to-b from-primary-dark via-[#33236b] to-primary-deep shadow-pop transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="absolute right-3 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <SidebarContent appName={appName} activePage={activePage} onNavigate={handleNavigate} />
        </aside>
      </div>
    </>
  );
}
