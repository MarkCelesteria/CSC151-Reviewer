import React from 'react';
import { ClipboardCheck, Moon, Sun } from 'lucide-react';

export type NavSection =
  | 'overview'
  | 'lessons'
  | 'quiz'
  | 'scheduling'
  | 'essay'
  | 'formulas'
  | 'mock';

interface HeaderProps {
  active: NavSection;
  onNavigate: (section: NavSection) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: Exclude<NavSection, 'mock'>; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'quiz', label: 'Concept Quiz' },
  { id: 'scheduling', label: 'CPU Scheduling' },
  { id: 'essay', label: 'Essay Prompts' },
  { id: 'formulas', label: 'Formulas' },
];

export const Header: React.FC<HeaderProps> = ({
  active,
  onNavigate,
  theme,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      {/* Desktop: strict 3-zone single row | Mobile: brand + theme + primary CTA */}
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="min-w-0 truncate text-left font-display text-sm font-bold tracking-tight text-slate-900 transition-colors hover:text-sky-700 sm:text-base dark:text-slate-100 dark:hover:text-sky-400"
        >
          CSC155 Study &amp; Exam
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:h-9 sm:w-9 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('mock')}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
              active === 'mock'
                ? 'bg-sky-700 text-white ring-2 ring-sky-200 dark:bg-sky-500 dark:text-slate-950 dark:ring-sky-900'
                : 'bg-sky-600 text-white hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-500'
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="sm:hidden">Mock Exam</span>
            <span className="hidden sm:inline">Start Mock Exam</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation strip (< md) */}
      <nav
        aria-label="Mobile navigation"
        className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-slate-100 bg-slate-50/80 px-3 py-1.5 md:hidden dark:border-slate-800 dark:bg-slate-900/90"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
