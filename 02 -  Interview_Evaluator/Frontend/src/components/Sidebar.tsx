import {
  BookOpen,
  CodeXml,
  History,
  Home,
  Lightbulb,
  Settings,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Page } from '../types/interview';
import interviewBoy from '../assets/interview-boy.png';

const NAV_ITEMS: { id: Page; label: string; icon: LucideIcon }[] = [
  { id: 'practice', label: 'Practice', icon: Home },
  { id: 'history', label: 'History', icon: History },
  { id: 'question-bank', label: 'Question Bank', icon: BookOpen },
  { id: 'tips', label: 'Tips & Guides', icon: Lightbulb },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  page: Page;
  onNavigate: (page: Page) => void;
}

export default function Sidebar({ page, onNavigate }: SidebarProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-line bg-white/80 px-5 py-6 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 lg:flex">
      <div className="flex items-center gap-3 px-1">
        <span className="rounded-xl bg-violet-600 p-2.5 shadow-pop">
          <CodeXml className="h-6 w-6 text-white" />
        </span>
        <div>
          <p className="text-lg leading-tight font-extrabold text-slate-900 dark:text-white">
            InterviewAI
          </p>
          <p className="text-xs text-muted dark:text-slate-400">
            Practice • Evaluate • Improve
          </p>
        </div>
      </div>

      <nav className="mt-9 space-y-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = page === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                active
                  ? 'bg-violet-100 font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                  : 'font-medium text-slate-600 hover:bg-violet-50 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="relative mt-auto hidden lg:block">
        <div className="absolute bottom-0 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full bg-violet-100 dark:bg-violet-500/15" />
        <img
          src={interviewBoy}
          alt="Student practicing interview answers on a laptop"
          className="relative mx-auto w-full max-w-[230px]"
        />
      </div>
    </aside>
  );
}
