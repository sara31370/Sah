import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  GitBranch,
  LayoutDashboard,
  RotateCcw,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { PATTERNS, PHASE_OPTIONS, toPersianDigits } from '../data/patterns';
import { PatternPhase } from '../types';

interface RightSidebarProps {
  activePatternId: string | null;
  selectedPhase: 'all' | PatternPhase;
  viewedIds: string[];
  onSelectPhase: (phase: 'all' | PatternPhase) => void;
  onSelectPattern: (patternId: string) => void;
  onResetViewed: () => void;
}

const PHASE_COUNTS = PHASE_OPTIONS.filter(
  (opt): opt is { id: PatternPhase; label: string } => opt.id !== 'all'
).map((opt) => ({
  ...opt,
  count: PATTERNS.filter((p) => p.phase === opt.id).length,
}));

const ARCH_STAGES = [
  { label: 'دریافت و آماده‌سازی', steps: 'گام ۱ تا ۵', patternId: 'document-ingestion' },
  { label: 'دانش و بازیابی', steps: 'گام ۶ تا ۹', patternId: 'rag' },
  { label: 'تولید و قالب‌بندی', steps: 'گام ۱۰ تا ۱۲', patternId: 'structured-output' },
  { label: 'کنترل و بازبینی', steps: 'گام ۱۳ تا ۱۵', patternId: 'human-in-the-loop' },
];

export function RightSidebar({
  activePatternId,
  selectedPhase,
  viewedIds,
  onSelectPhase,
  onSelectPattern,
  onResetViewed,
}: RightSidebarProps) {
  const [query, setQuery] = useState('');
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const visiblePatterns = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return PATTERNS.filter((pattern) => {
      const matchesPhase =
        selectedPhase === 'all' || pattern.phase === selectedPhase;
      const matchesQuery =
        !trimmed ||
        pattern.name.toLowerCase().includes(trimmed) ||
        pattern.shortDesc.toLowerCase().includes(trimmed) ||
        pattern.phaseLabel.toLowerCase().includes(trimmed);
      return matchesPhase && matchesQuery;
    });
  }, [query, selectedPhase]);

  const viewedCount = viewedIds.length;
  const progressPct = Math.round((viewedCount / PATTERNS.length) * 100);

  const dashboardBody = (
    <div className="space-y-6 px-4 py-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="h-4 w-4 text-forest shrink-0" aria-hidden="true" />
          <h2 className="text-[14px] font-bold text-ink">داشبورد الگوها و معماری</h2>
        </div>
        {mobileExpanded && (
          <button
            type="button"
            onClick={() => setMobileExpanded(false)}
            aria-label="بستن داشبورد"
            className="rounded-md p-1 text-ink-muted hover:bg-surface-muted hover:text-ink md:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="rounded-xl border border-border-hairline bg-surface p-3.5">
        <div className="grid grid-cols-3 divide-x divide-x-reverse divide-border-hairline text-center">
          <div className="px-1">
            <div className="text-[18px] font-bold tabular-nums text-forest">۱۲</div>
            <div className="text-[11px] text-ink-muted">الگو</div>
          </div>
          <div className="px-1">
            <div className="text-[18px] font-bold tabular-nums text-ink">۹</div>
            <div className="text-[11px] text-ink-muted">بخش</div>
          </div>
          <div className="px-1">
            <div className="text-[18px] font-bold tabular-nums text-ink">۱۵</div>
            <div className="text-[11px] text-ink-muted">گام</div>
          </div>
        </div>

        <div className="mt-3.5 border-t border-border-hairline pt-3">
          <div className="mb-1.5 flex items-center justify-between gap-2 text-[11.5px]">
            <span className="text-ink-secondary">
              مطالعه‌شده: {toPersianDigits(viewedCount)} از ۱۲ الگو
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono tabular-nums text-forest">
                {toPersianDigits(progressPct)}٪
              </span>
              {viewedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetViewed}
                  aria-label="بازنشانی وضعیت مطالعه"
                  title="بازنشانی وضعیت مطالعه"
                  className="text-ink-muted transition-colors hover:text-ink"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
            role="progressbar"
            aria-valuenow={viewedCount}
            aria-valuemin={0}
            aria-valuemax={PATTERNS.length}
            aria-label="پیشرفت مطالعه الگوها"
          >
            <div
              className="h-full rounded-full bg-forest transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <section aria-label="توزیع الگوها بر اساس مرحله">
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-[12px] font-semibold text-ink-muted">
            مراحل معماری
          </h3>
          {selectedPhase !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectPhase('all')}
              className="text-[11px] font-medium text-forest hover:underline"
            >
              نمایش همه
            </button>
          )}
        </div>
        <div className="space-y-1.5">
          {PHASE_COUNTS.map((phase) => {
            const isActive = selectedPhase === phase.id;
            const barWidth = Math.round((phase.count / PATTERNS.length) * 100);
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() =>
                  onSelectPhase(isActive ? 'all' : phase.id)
                }
                className={`w-full rounded-lg border px-3 py-2 text-right transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                  isActive
                    ? 'border-forest-border bg-forest-soft'
                    : 'border-border-hairline bg-surface hover:border-border-strong'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className={isActive ? 'font-semibold text-forest' : 'text-ink-secondary'}>
                    {phase.label}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                    {toPersianDigits(phase.count)} الگو
                  </span>
                </div>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className={`h-full rounded-full ${
                      isActive ? 'bg-forest' : 'bg-forest/55'
                    }`}
                    style={{ width: `${Math.max(barWidth * 2.2, 22)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="فهرست و جستجوی الگوها" className="border-t border-border-hairline pt-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h3 className="text-[12px] font-semibold text-ink-muted">
            الگوهای طراحی
          </h3>
          <span className="font-mono text-[11px] tabular-nums text-ink-muted">
            {toPersianDigits(visiblePatterns.length)} مورد
          </span>
        </div>

        <div className="relative mb-2.5">
          <Search
            className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در الگوها..."
            aria-label="جستجو در الگوها"
            className="h-9 w-full rounded-lg border border-border-hairline bg-surface pl-3 pr-8 text-[12.5px] text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
          />
        </div>

        <ul className="space-y-1">
          {visiblePatterns.length === 0 ? (
            <li className="rounded-lg border border-dashed border-border-hairline px-3 py-4 text-center text-[12px] text-ink-muted">
              الگویی با این عبارت پیدا نشد.
            </li>
          ) : (
            visiblePatterns.map((pattern) => {
              const isSelected = activePatternId === pattern.id;
              const isViewed = viewedIds.includes(pattern.id);
              return (
                <li key={pattern.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileExpanded(false);
                      onSelectPattern(pattern.id);
                    }}
                    className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-right transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                      isSelected
                        ? 'bg-forest-soft text-forest'
                        : 'hover:bg-surface-muted/80'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-medium tabular-nums text-forest shrink-0">
                          {toPersianDigits(pattern.number, true)}
                        </span>
                        <span
                          dir="ltr"
                          className={`truncate text-left text-[12.5px] font-semibold ${
                            isSelected ? 'text-forest' : 'text-ink'
                          }`}
                        >
                          {pattern.name}
                        </span>
                      </div>
                      <div className="mt-0.5 line-clamp-1 text-[11px] text-ink-muted">
                        {pattern.shortDesc}
                      </div>
                    </div>
                    {isViewed && (
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest"
                        aria-label="مطالعه‌شده"
                      />
                    )}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </section>

      <section aria-label="خلاصه معماری جریان" className="border-t border-border-hairline pt-5">
        <div className="mb-2.5 flex items-center gap-2">
          <GitBranch className="h-3.5 w-3.5 text-forest shrink-0" aria-hidden="true" />
          <h3 className="text-[12px] font-semibold text-ink-muted">
            معماری سامانه
          </h3>
        </div>

        <div className="rounded-xl border border-border-hairline bg-surface p-3">
          <ol className="space-y-1.5">
            {ARCH_STAGES.map((stage, idx) => (
              <li key={stage.label}>
                <button
                  type="button"
                  onClick={() => {
                    setMobileExpanded(false);
                    onSelectPattern(stage.patternId);
                  }}
                  className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-right transition-colors hover:bg-forest-soft/70"
                >
                  <span className="flex items-center gap-2 text-[12px] text-ink">
                    <span className="font-mono text-[10.5px] tabular-nums text-forest">
                      {toPersianDigits(idx + 1)}
                    </span>
                    <span>{stage.label}</span>
                  </span>
                  <span className="text-[10.5px] text-ink-muted whitespace-nowrap">
                    {stage.steps}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="mt-2.5 flex flex-col gap-1.5 border-t border-border-hairline pt-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileExpanded(false);
                onSelectPattern('fallback');
              }}
              className="flex w-full items-center justify-between gap-2 rounded-md border border-border-hairline bg-canvas px-2.5 py-1.5 text-[12px] text-ink-secondary transition-colors hover:border-forest hover:text-ink"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                <span dir="ltr" className="font-semibold text-ink">
                  Fallback
                </span>
              </span>
              <span className="text-[11px]">مسیر جایگزین</span>
            </button>

            <a
              href="#architecture"
              onClick={() => setMobileExpanded(false)}
              className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-[12px] font-medium text-forest transition-colors hover:bg-forest-soft/70"
            >
              <span>مشاهده دیاگرام ۱۵ گامی</span>
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <>
      <div className="border-b border-border-hairline bg-surface/50 px-5 py-3 md:hidden">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          aria-expanded={mobileExpanded}
          className="flex w-full min-h-[42px] items-center justify-between rounded-lg border border-border-hairline bg-surface px-3.5 py-2 text-[13px] font-medium text-ink"
        >
          <span className="inline-flex items-center gap-2">
            <LayoutDashboard className="h-4 w-4 text-forest" aria-hidden="true" />
            <span>داشبورد الگوها و معماری</span>
          </span>
          <span className="text-[11.5px] text-forest">
            {mobileExpanded ? 'بستن' : `${toPersianDigits(viewedCount)}/${toPersianDigits(PATTERNS.length)} مطالعه`}
          </span>
        </button>

        {mobileExpanded && (
          <div className="mt-3 rounded-xl border border-border-hairline bg-canvas">
            {dashboardBody}
          </div>
        )}
      </div>

      <aside
        aria-label="داشبورد سمت راست الگوها و معماری"
        className="hidden border-l border-border-hairline bg-surface/40 md:sticky md:top-16 md:flex md:h-[calc(100vh-4rem)] md:flex-col md:overflow-y-auto"
      >
        {dashboardBody}
      </aside>
    </>
  );
}
