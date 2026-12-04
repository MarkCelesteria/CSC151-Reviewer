import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface CustomSelectOption {
  value: string;
  label: string;
  sublabel?: string;
  meta?: string;
  group?: string;
  badge?: string;
}

interface CustomSelectProps {
  id?: string;
  label?: string;
  ariaLabel?: string;
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  compact?: boolean;
  align?: 'left' | 'right';
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  id,
  label,
  ariaLabel,
  value,
  options,
  onChange,
  compact = false,
  align = 'left',
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const buttonId = id || `select-${generatedId}`;

  const selectedOption = useMemo(
    () => options.find((o) => o.value === value) || options[0],
    [options, value]
  );

  // Preserve group appearance order
  const groupedSections = useMemo(() => {
    const sections: { group?: string; items: CustomSelectOption[] }[] = [];
    const groupMap = new Map<string, CustomSelectOption[]>();

    options.forEach((opt) => {
      if (!opt.group) {
        const last = sections[sections.length - 1];
        if (last && !last.group) {
          last.items.push(opt);
        } else {
          sections.push({ items: [opt] });
        }
      } else {
        let bucket = groupMap.get(opt.group);
        if (!bucket) {
          bucket = [];
          groupMap.set(opt.group, bucket);
          sections.push({ group: opt.group, items: bucket });
        }
        bucket.push(opt);
      }
    });

    return sections;
  }, [options]);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const curIdx = options.findIndex((o) => o.value === value);
        const delta = e.key === 'ArrowDown' ? 1 : -1;
        const nextIdx = (curIdx + delta + options.length) % options.length;
        if (options[nextIdx]) {
          onChange(options[nextIdx].value);
        }
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKeyDown);

    // Scroll active item smoothly into view inside menu
    requestAnimationFrame(() => {
      const activeEl = listRef.current?.querySelector('[data-selected="true"]');
      if (activeEl instanceof HTMLElement) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    });

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, options, value, onChange]);

  return (
    <div ref={rootRef} className="relative min-w-0">
      {label && (
        <label
          htmlFor={buttonId}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
        >
          {label}
        </label>
      )}

      <button
        id={buttonId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full min-w-0 items-center justify-between gap-2.5 rounded-lg border text-left transition-colors focus:outline-none ${
          compact
            ? 'px-2.5 py-1 text-xs font-medium'
            : 'px-3.5 py-2.5 text-sm font-medium'
        } ${
          open
            ? 'border-sky-600 bg-white text-slate-900 ring-2 ring-sky-500/20 dark:border-sky-400 dark:bg-slate-900 dark:text-slate-50 dark:ring-sky-400/20'
            : 'border-slate-300 bg-white text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="truncate font-semibold leading-snug">
            {selectedOption?.label ?? 'Select...'}
          </div>
          {!compact && selectedOption?.sublabel && (
            <div className="mt-0.5 truncate text-xs font-normal text-slate-500 dark:text-slate-400">
              {selectedOption.sublabel}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {selectedOption?.badge && (
            <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              {selectedOption.badge}
            </span>
          )}
          <ChevronDown
            className={`shrink-0 text-slate-400 transition-transform duration-150 dark:text-slate-500 ${
              compact ? 'h-3.5 w-3.5' : 'h-4 w-4'
            } ${open ? 'rotate-180 text-sky-600 dark:text-sky-400' : ''}`}
          />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={listRef}
            role="listbox"
            aria-labelledby={buttonId}
            initial={{ opacity: 0, y: -4, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99 }}
            transition={{ duration: 0.14 }}
            className={`absolute z-40 mt-1.5 max-h-80 overflow-y-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/40 ${
              compact
                ? `min-w-[140px] ${align === 'right' ? 'right-0' : 'left-0'}`
                : 'left-0 right-0 w-full'
            }`}
          >
            {groupedSections.map((sec, sIdx) => (
              <div
                key={sec.group || `sec-${sIdx}`}
                className={sIdx > 0 ? 'mt-1.5 border-t border-slate-100 pt-1.5 dark:border-slate-800' : ''}
              >
                {sec.group && (
                  <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {sec.group}
                  </div>
                )}

                <div className="space-y-1">
                  {sec.items.map((opt) => {
                    const isSelected = opt.value === value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        data-selected={isSelected ? 'true' : 'false'}
                        onClick={() => {
                          onChange(opt.value);
                          setOpen(false);
                        }}
                        className={`flex w-full items-start justify-between gap-2.5 rounded-md text-left transition-colors ${
                          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2.5 text-sm'
                        } ${
                          isSelected
                            ? 'bg-sky-50 text-sky-950 dark:bg-sky-950/70 dark:text-sky-100'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-slate-50'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div
                            className={`break-words leading-snug ${
                              isSelected ? 'font-semibold' : 'font-medium'
                            }`}
                          >
                            {opt.label}
                          </div>
                          {opt.sublabel && (
                            <div className="mt-0.5 break-words text-xs text-slate-500 dark:text-slate-400">
                              {opt.sublabel}
                            </div>
                          )}
                        </div>

                        <div className="mt-0.5 flex shrink-0 items-center gap-2">
                          {opt.meta && (
                            <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                              {opt.meta}
                            </span>
                          )}
                          {opt.badge && (
                            <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                              {opt.badge}
                            </span>
                          )}
                          {isSelected && (
                            <Check className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
