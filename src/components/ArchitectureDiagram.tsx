import { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, ShieldAlert } from 'lucide-react';
import { DIAGRAM_CAPTION, FLOW_NODES, PLANNING_NOTE, toPersianDigits } from '../data/patterns';
import { FlowNode } from '../types';

interface ArchitectureDiagramProps {
  onSelectPattern: (patternId: string) => void;
}

export function ArchitectureDiagram({ onSelectPattern }: ArchitectureDiagramProps) {
  const [showPlanningNote, setShowPlanningNote] = useState(false);

  const handleNodeClick = (node: FlowNode) => {
    if (node.kind === 'pattern' && node.patternId) {
      setShowPlanningNote(false);
      onSelectPattern(node.patternId);
    } else if (node.kind === 'orchestrator') {
      setShowPlanningNote((prev) => !prev);
    }
  };

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-t border-border-hairline py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="architecture-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-[28px]"
            >
              نمای کلی ارتباط الگوها در معماری سامانه
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-ink-secondary">
              جریان پردازش از ثبت پرسش یا بارگذاری سند تا تحویل پاسخ مستند؛ برای مطالعه تحلیل هر
              الگو، روی گره مربوط به آن کلیک کنید.
            </p>
          </div>
          <div className="hidden items-center gap-1.5 text-xs text-ink-muted sm:flex whitespace-nowrap shrink-0">
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>پیمایش افقی دیاگرام</span>
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
        </div>

        <div className="rounded-xl border border-border-hairline bg-surface p-5 sm:p-7 shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
          <div className="diagram-scroll overflow-x-auto pb-4 pt-1">
            <ol
              aria-label="دیاگرام جریان افقی معماری سامانه"
              className="flex min-w-max items-stretch gap-2.5"
            >
              {FLOW_NODES.map((node, idx) => {
                const isClickable = node.kind === 'pattern' || node.kind === 'orchestrator';
                const isLast = idx === FLOW_NODES.length - 1;

                const baseClasses =
                  'flex w-[166px] shrink-0 flex-col justify-between rounded-lg px-3.5 py-3 text-right transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-surface';

                const variantClasses =
                  node.kind === 'actor'
                    ? 'border border-border-strong bg-surface-muted text-ink'
                    : node.kind === 'orchestrator'
                      ? showPlanningNote
                        ? 'cursor-pointer border border-forest bg-forest-soft text-ink'
                        : 'cursor-pointer border border-dashed border-forest-border bg-forest-soft/55 text-ink hover:border-forest hover:bg-forest-soft'
                      : 'cursor-pointer border border-border-hairline bg-surface text-ink hover:border-forest hover:bg-forest-soft/45';

                return (
                  <li key={node.id} className="flex items-center gap-2.5">
                    {isClickable ? (
                      <button
                        type="button"
                        onClick={() => handleNodeClick(node)}
                        className={`${baseClasses} ${variantClasses}`}
                        aria-expanded={node.kind === 'orchestrator' ? showPlanningNote : undefined}
                      >
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium tabular-nums text-ink-muted">
                            {toPersianDigits(idx + 1, true)}
                          </span>
                          <span className="text-[11px] text-forest">
                            {node.kind === 'orchestrator' ? 'هماهنگ‌ساز' : 'الگو'}
                          </span>
                        </div>
                        <div dir="ltr" className="text-right text-[13px] font-semibold leading-snug text-ink">
                          {node.title}
                        </div>
                        <div className="mt-1 text-[12px] leading-relaxed text-ink-secondary">
                          {node.subtitle}
                        </div>
                      </button>
                    ) : (
                      <div className={`${baseClasses} ${variantClasses}`}>
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium tabular-nums text-ink-muted">
                            {toPersianDigits(idx + 1, true)}
                          </span>
                          <span className="text-[11px] text-ink-muted">کاربر</span>
                        </div>
                        <div className="text-[13px] font-semibold leading-snug text-ink">
                          {node.title}
                        </div>
                        <div className="mt-1 text-[12px] leading-relaxed text-ink-secondary">
                          {node.subtitle}
                        </div>
                      </div>
                    )}

                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="flex shrink-0 items-center justify-center text-forest"
                      >
                        <ArrowLeft className="h-4 w-4" strokeWidth={2} />
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-3 flex flex-col gap-3 border-t border-dashed border-border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => onSelectPattern('fallback')}
              className="group inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-border-hairline bg-canvas px-3.5 py-2 text-right text-[13px] text-ink transition-colors duration-150 hover:border-forest hover:bg-forest-soft/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
            >
              <ShieldAlert className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              <span className="font-semibold" dir="ltr">
                Fallback
              </span>
              <span aria-hidden="true" className="text-ink-muted">
                ·
              </span>
              <span className="text-ink-secondary group-hover:text-ink">
                لایه پشتیبان عرضی برای مدیریت شکست مراحل
              </span>
            </button>

            <span className="text-[12px] text-ink-muted">
              مسیر جریان: راست به چپ · ۱۵ گام معماری
            </span>
          </div>

          {showPlanningNote && (
            <div className="mt-4 rounded-lg border border-forest-border bg-forest-soft/50 px-4 py-3.5 text-[14px] leading-relaxed text-ink">
              <div className="mb-1 flex items-center justify-between gap-4">
                <span className="font-semibold text-forest">
                  نقش لایه هماهنگی (Planning)
                </span>
                <button
                  type="button"
                  onClick={() => setShowPlanningNote(false)}
                  className="text-xs font-medium text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
                >
                  بستن
                </button>
              </div>
              <p className="text-ink-secondary">{PLANNING_NOTE}</p>
            </div>
          )}
        </div>

        <p className="mt-5 max-w-4xl text-[14px] leading-relaxed text-ink-secondary">
          {DIAGRAM_CAPTION}
        </p>
      </div>
    </section>
  );
}
