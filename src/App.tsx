import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { PatternModal } from './components/PatternModal';
import { RightSidebar } from './components/RightSidebar';
import { TopNav } from './components/TopNav';
import { PATTERNS, PHASE_OPTIONS, toPersianDigits } from './data/patterns';
import { PatternPhase } from './types';
import { downloadStandaloneHtml } from './utils/exportStandaloneHtml';

const TOP_STATS = [
  { value: '۱۲', label: '۱۲ الگوی طراحی منتخب' },
  { value: '۹', label: '۹ بخش تحلیلی برای هر الگو' },
  { value: '۱۰۸', label: '۱۰۸ صفحه محتوایی در نسخه فعلی' },
];

const VIEWED_STORAGE_KEY = 'enterprise-doc-patterns-viewed-v1';

export default function App() {
  const [selectedPhase, setSelectedPhase] = useState<'all' | PatternPhase>('all');
  const [activePatternId, setActivePatternId] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);
  const [viewedIds, setViewedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(VIEWED_STORAGE_KEY);
      if (!saved) return [];
      const parsed: unknown = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(VIEWED_STORAGE_KEY, JSON.stringify(viewedIds));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [viewedIds]);

  const handleOpenPattern = (patternId: string) => {
    setActivePatternId(patternId);
    setViewedIds((prev) => (prev.includes(patternId) ? prev : [...prev, patternId]));
  };

  const filteredPatterns = useMemo(() => {
    if (selectedPhase === 'all') return PATTERNS;
    return PATTERNS.filter((pattern) => pattern.phase === selectedPhase);
  }, [selectedPhase]);

  const activeIndex = useMemo(() => {
    if (!activePatternId) return -1;
    return PATTERNS.findIndex((pattern) => pattern.id === activePatternId);
  }, [activePatternId]);

  const activePattern = activeIndex >= 0 ? PATTERNS[activeIndex] : null;

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (activeIndex < 0) return;
    const nextIndex = direction === 'prev' ? activeIndex - 1 : activeIndex + 1;
    if (nextIndex >= 0 && nextIndex < PATTERNS.length) {
      handleOpenPattern(PATTERNS[nextIndex].id);
    }
  };

  const handleDownload = () => {
    downloadStandaloneHtml();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <TopNav
        onSelectPattern={handleOpenPattern}
        onDownload={handleDownload}
        downloaded={downloaded}
      />

      <div className="mx-auto max-w-[1440px] md:grid md:grid-cols-[288px_minmax(0,1fr)]">
        <RightSidebar
          activePatternId={activePatternId}
          selectedPhase={selectedPhase}
          viewedIds={viewedIds}
          onSelectPhase={setSelectedPhase}
          onSelectPattern={handleOpenPattern}
          onResetViewed={() => setViewedIds([])}
        />

        <div className="min-w-0">
          <main>
        <section className="border-b border-border-hairline py-14 md:py-20">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
            <h1 className="max-w-[26ch] text-[clamp(1.9rem,3.6vw,2.85rem)] font-bold leading-[1.3] tracking-tight text-ink [text-wrap:balance]">
              سامانه هوشمند تحلیل اسناد و استخراج دانش سازمانی
            </h1>
            <p className="mt-5 max-w-[70ch] text-[16px] leading-[1.9] text-ink-secondary sm:text-[17px]">
              محیطی برای مطالعه، طراحی و ارزیابی الگوهای نرم‌افزاری در یک مسئله واقعی؛ سامانه‌ای که
              با اتکا به اسناد معتبر سازمانی، اطلاعات کلیدی را استخراج می‌کند، به پرسش‌ها پاسخ مستند
              می‌دهد و دانش پراکنده در اسناد مختلف را به هم مرتبط می‌سازد.
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-border-hairline pt-8 sm:grid-cols-3 sm:gap-8">
              {TOP_STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-[14px] font-medium text-ink-secondary">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-sans text-[34px] font-bold leading-none tabular-nums text-forest">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="patterns"
          aria-labelledby="patterns-heading"
          className="py-16 md:py-20"
        >
          <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="patterns-heading"
                  className="text-2xl font-bold tracking-tight text-ink sm:text-[28px]"
                >
                  الگوهای طراحی نرم‌افزار
                </h2>
                <p className="mt-2 text-[15px] text-ink-secondary">
                  برای مشاهده معرفی، معماری و تحلیل هر الگو، روی کارت آن کلیک کنید.
                </p>
              </div>

              <span className="text-[13px] font-semibold text-forest whitespace-nowrap shrink-0">
                {selectedPhase === 'all'
                  ? '۱۲ الگوی منتخب'
                  : `${toPersianDigits(filteredPatterns.length)} الگو در این مرحله`}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="فیلتر الگوها بر اساس مرحله معماری"
              className="mt-7 flex flex-wrap items-center gap-1 rounded-lg bg-surface-muted p-1 sm:inline-flex"
            >
              {PHASE_OPTIONS.map((option) => {
                const isActive = selectedPhase === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedPhase(option.id)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                      isActive
                        ? 'bg-surface text-forest shadow-[0_1px_2px_rgba(30,38,35,0.08)]'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {filteredPatterns.map((pattern) => (
                <button
                  key={pattern.id}
                  type="button"
                  onClick={() => handleOpenPattern(pattern.id)}
                  className="group flex h-full flex-col justify-between rounded-xl border border-border-hairline bg-surface p-5 text-right shadow-[0_2px_8px_rgba(0,0,0,0.22)] transition-[border-color,transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-forest hover:shadow-[0_12px_28px_rgba(0,0,0,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[12px] text-ink-muted">
                      <span className="font-mono font-medium tabular-nums text-forest">
                        {toPersianDigits(pattern.number, true)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{pattern.phaseLabel}</span>
                    </div>

                    <h3
                      dir="ltr"
                      className="mt-3 text-right text-[18px] font-bold leading-snug text-ink transition-colors duration-150 group-hover:text-forest"
                    >
                      {pattern.name}
                    </h3>

                    <p className="mt-2 text-[14px] leading-relaxed text-ink-secondary">
                      {pattern.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-forest">
                    <span>مطالعه ۹ بخش تحلیلی</span>
                    <ArrowLeft
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <ArchitectureDiagram onSelectPattern={handleOpenPattern} />
      </main>

          <footer className="border-t border-border-hairline bg-canvas py-8">
            <div className="mx-auto flex max-w-[1220px] flex-col gap-2 px-5 text-[13px] text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <span>سامانه هوشمند تحلیل اسناد و استخراج دانش سازمانی</span>
              <span>۱۲ الگوی طراحی · ۹ بخش تحلیلی · ۱۰۸ صفحه محتوایی</span>
            </div>
          </footer>
        </div>
      </div>

      <PatternModal
        pattern={activePattern}
        onClose={() => setActivePatternId(null)}
        onNavigate={handleNavigate}
        hasPrev={activeIndex > 0}
        hasNext={activeIndex >= 0 && activeIndex < PATTERNS.length - 1}
      />
    </div>
  );
}
