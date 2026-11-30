'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState, type ReactNode } from 'react';

export function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
    >
      <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pill({ children, color = '#5bc0be' }: { children: ReactNode; color?: string }) {
  return (
    <span
      className="mono inline-flex items-center rounded-full border px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wider"
      style={{ color, borderColor: `${color}55`, background: `${color}1f` }}
    >
      {children}
    </span>
  );
}

export interface AccordionItem {
  id: string;
  title: string;
  short?: string;
  detail: ReactNode;
}

/** Click-to-expand list. One item open at a time. */
export function Accordion({
  items,
  accent = '#5bc0be',
  defaultOpen = null,
  onChange,
}: {
  items: AccordionItem[];
  accent?: string;
  defaultOpen?: string | null;
  onChange?: (id: string | null) => void;
}) {
  const [open, setOpen] = useState<string | null>(defaultOpen);
  return (
    <ul className="flex flex-col gap-3">
      {items.map((it) => {
        const isOpen = open === it.id;
        return (
          <motion.li
            key={it.id}
            layout
            className="glass overflow-hidden rounded-2xl border"
            style={{ borderColor: isOpen ? `${accent}88` : 'rgba(255,255,255,0.09)' }}
            whileHover={{ scale: 1.012 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                const next = isOpen ? null : it.id;
                setOpen(next);
                onChange?.(next);
              }}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span>
                <span className="block text-[1.02rem] font-semibold text-white">{it.title}</span>
                {it.short && <span className="mt-0.5 block text-sm text-muted">{it.short}</span>}
              </span>
              <span style={{ color: accent }}>
                <Chevron open={isOpen} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="border-t border-white/10 px-5 pb-5 pt-4 text-[0.97rem] leading-relaxed text-slate-200">
                    {it.detail}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </ul>
  );
}

/** Segmented control. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  accent = '#5bc0be',
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  accent?: string;
}) {
  return (
    <div role="tablist" className="glass inline-flex rounded-full border border-white/10 p-1">
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            role="tab"
            aria-selected={on}
            type="button"
            onClick={() => onChange(o.id)}
            className="relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold"
            style={{ color: on ? '#060b18' : '#cbd5e1' }}
          >
            {on && (
              <motion.span
                layoutId="seg-pill"
                className="absolute inset-0 rounded-full"
                style={{ background: accent }}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
