import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SECTION_DEFS, toPersianDigits } from '../data/patterns';
import { DesignPattern } from '../types';

interface PatternModalProps {
  pattern: DesignPattern | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function PatternModal({
  pattern,
  onClose,
  onNavigate,
  hasPrev,
  hasNext,
}: PatternModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!pattern) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasNext) {
        onNavigate('next');
      } else if (event.key === 'ArrowRight' && hasPrev) {
        onNavigate('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [pattern, onClose, onNavigate, hasPrev, hasNext]);

  useEffect(() => {
    if (pattern && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [pattern]);

  if (!pattern) return null;

  const jumpToSection = (sectionKey: string) => {
    const target = document.getElementById(`modal-section-${sectionKey}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060908]/75 p-3 backdrop-blur-[3px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pattern-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-xl border border-border-hairline bg-surface shadow-[0_28px_70px_rgba(0,0,0,0.58)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-hairline bg-canvas px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[12px] text-ink-muted">
              <span className="font-mono font-medium tabular-nums text-forest">
                الگوی {toPersianDigits(pattern.number, true)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{pattern.phaseLabel}</span>
              <span aria-hidden="true">·</span>
              <span>۹ بخش تحلیلی</span>
            </div>
            <h2
              id="pattern-modal-title"
              dir="ltr"
              className="mt-1 text-right text-xl font-bold tracking-tight text-ink sm:text-2xl"
            >
              {pattern.name}
            </h2>
            <p className="mt-1 text-[14px] text-ink-secondary">{pattern.shortDesc}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-hairline bg-surface text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[248px_1fr]">
          <aside className="hidden overflow-y-auto border-l border-border-hairline bg-canvas/60 px-4 py-5 lg:block">
            <div className="mb-3 px-2.5 text-[12px] font-semibold text-ink-muted">
              فهرست بخش‌های تحلیلی
            </div>
            <nav aria-label="بخش‌های تحلیلی الگو" className="space-y-0.5">
              {SECTION_DEFS.map((sec) => (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => jumpToSection(sec.key)}
                  className="flex w-full items-baseline gap-2.5 rounded-md px-2.5 py-2 text-right text-[13px] leading-snug text-ink-secondary transition-colors duration-150 hover:bg-surface hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                    {toPersianDigits(sec.number)}
                  </span>
                  <span>{sec.title}</span>
                </button>
              ))}
            </nav>
          </aside>

          <div
            ref={scrollContainerRef}
            className="min-h-0 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7"
          >
            <div className="mb-6 flex gap-1.5 overflow-x-auto pb-2 lg:hidden">
              {SECTION_DEFS.map((sec) => (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => jumpToSection(sec.key)}
                  className="whitespace-nowrap shrink-0 rounded-md border border-border-hairline bg-canvas px-2.5 py-1.5 text-[12px] text-ink-secondary hover:border-forest hover:text-forest"
                >
                  {toPersianDigits(sec.number)}. {sec.title}
                </button>
              ))}
            </div>

            <div className="max-w-[72ch] divide-y divide-border-hairline">
              {SECTION_DEFS.map((sec) => {
                if (sec.key === 'tradeoffs') {
                  const tradeoffs = pattern.sections.tradeoffs;
                  return (
                    <article
                      key={sec.key}
                      id={`modal-section-${sec.key}`}
                      className="scroll-mt-6 py-6 first:pt-0 last:pb-2"
                    >
                      <h3 className="flex items-baseline gap-2.5 text-[17px] font-bold text-ink">
                        <span className="font-mono text-[13px] tabular-nums text-forest">
                          {toPersianDigits(sec.number)}.
                        </span>
                        <span>{sec.title}</span>
                      </h3>
                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-lg border border-forest-border/80 bg-forest-soft/40 p-4">
                          <h4 className="mb-2.5 text-[14px] font-semibold text-forest">
                            مزایا
                          </h4>
                          <ul className="space-y-2 text-[14px] leading-relaxed text-ink-secondary">
                            {tradeoffs.pros.map((item, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span aria-hidden="true" className="text-forest">
                                  +
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-lg border border-border-hairline bg-canvas p-4">
                          <h4 className="mb-2.5 text-[14px] font-semibold text-ink">
                            معایب و چالش‌ها
                          </h4>
                          <ul className="space-y-2 text-[14px] leading-relaxed text-ink-secondary">
                            {tradeoffs.cons.map((item, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span aria-hidden="true" className="text-ink-muted">
                                  −
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  );
                }

                const content = pattern.sections[sec.key];
                return (
                  <article
                    key={sec.key}
                    id={`modal-section-${sec.key}`}
                    className="scroll-mt-6 py-6 first:pt-0 last:pb-2"
                  >
                    <h3 className="flex items-baseline gap-2.5 text-[17px] font-bold text-ink">
                      <span className="font-mono text-[13px] tabular-nums text-forest">
                        {toPersianDigits(sec.number)}.
                      </span>
                      <span>{sec.title}</span>
                    </h3>
                    <p
                      className={`mt-3 text-[15px] leading-[1.85] text-ink-secondary ${
                        sec.key === 'example'
                          ? 'rounded-lg border border-border-hairline bg-canvas px-4 py-3.5 text-ink'
                          : ''
                      }`}
                    >
                      {content.summary}
                    </p>
                    {content.items && content.items.length > 0 && (
                      <ul className="mt-3.5 space-y-2.5 text-[14.5px] leading-[1.8] text-ink-secondary">
                        {content.items.map((item, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-forest/70"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border-hairline bg-canvas px-5 py-3.5 sm:px-7">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => onNavigate('prev')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-3.5 py-2 text-[13px] font-medium text-ink transition-colors hover:border-forest hover:text-forest disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border-hairline disabled:hover:text-ink whitespace-nowrap shrink-0"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span>الگوی قبلی</span>
          </button>

          <span className="hidden text-[12px] text-ink-muted sm:inline">
            برای بستن: کلیک بیرون از پنجره یا کلید Esc
          </span>

          <button
            type="button"
            disabled={!hasNext}
            onClick={() => onNavigate('next')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-3.5 py-2 text-[13px] font-medium text-ink transition-colors hover:border-forest hover:text-forest disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border-hairline disabled:hover:text-ink whitespace-nowrap shrink-0"
          >
            <span>الگوی بعدی</span>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
