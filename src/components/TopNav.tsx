import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Download, Menu, X } from 'lucide-react';
import { PATTERNS, toPersianDigits } from '../data/patterns';

interface TopNavProps {
  onSelectPattern: (patternId: string) => void;
  onDownload: () => void;
  downloaded: boolean;
}

const NAV_ITEMS = [
  { href: '#top', label: 'معرفی سامانه' },
  { href: '#patterns', label: 'الگوهای طراحی' },
  { href: '#architecture', label: 'معماری جریان' },
];

export function TopNav({ onSelectPattern, onDownload, downloaded }: TopNavProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleOpenPattern = (patternId: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectPattern(patternId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="text-[16px] font-bold tracking-tight text-ink whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
        >
          تحلیل اسناد سازمانی
        </a>

        <nav
          aria-label="ناوبری اصلی"
          className="hidden items-center gap-6 text-[14px] font-medium text-ink-secondary md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-150 hover:text-forest whitespace-nowrap shrink-0 underline-offset-8 hover:underline"
            >
              {item.label}
            </a>
          ))}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-forest whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
            >
              <span>فهرست الگوها</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180 text-forest' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="فهرست سریع ۱۲ الگو"
                className="absolute left-1/2 top-full mt-3 grid w-[520px] max-w-[92vw] -translate-x-1/2 grid-cols-2 gap-1 rounded-xl border border-border-hairline bg-surface p-2.5 shadow-[0_20px_48px_rgba(0,0,0,0.48)]"
              >
                {PATTERNS.map((pattern) => (
                  <button
                    key={pattern.id}
                    type="button"
                    role="menuitem"
                    onClick={() => handleOpenPattern(pattern.id)}
                    className="flex flex-col items-start rounded-lg px-3 py-2 text-right transition-colors duration-150 hover:bg-forest-soft/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                  >
                    <div className="flex w-full items-center gap-2">
                      <span className="font-mono text-[11px] font-medium tabular-nums text-forest">
                        {toPersianDigits(pattern.number, true)}
                      </span>
                      <span
                        dir="ltr"
                        className="truncate text-[13px] font-semibold text-ink"
                      >
                        {pattern.name}
                      </span>
                    </div>
                    <span className="mt-0.5 line-clamp-1 text-[11.5px] text-ink-secondary">
                      {pattern.shortDesc}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onDownload}
            className="hidden min-h-[40px] items-center gap-2 rounded-lg bg-forest-solid px-4 py-2 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-forest-solid-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas whitespace-nowrap shrink-0 sm:inline-flex"
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>فایل دریافت شد</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>دریافت HTML مستقل</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-3 py-2 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-forest hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest md:hidden whitespace-nowrap shrink-0"
          >
            {mobileOpen ? (
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>منو</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-border-hairline bg-surface px-5 py-4 shadow-[0_18px_36px_rgba(0,0,0,0.42)] md:hidden"
        >
          <nav aria-label="منوی موبایل" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[14px] font-medium text-ink transition-colors hover:bg-forest-soft/60 hover:text-forest"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 border-t border-border-hairline pt-3">
            <div className="mb-2 px-3 text-[12px] font-semibold text-ink-muted">
              دسترسی مستقیم به ۱۲ الگو
            </div>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {PATTERNS.map((pattern) => (
                <button
                  key={pattern.id}
                  type="button"
                  onClick={() => handleOpenPattern(pattern.id)}
                  className="flex min-h-[42px] items-center justify-between gap-2 rounded-lg px-3 py-2 text-right transition-colors hover:bg-forest-soft/60"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] font-medium tabular-nums text-forest shrink-0">
                      {toPersianDigits(pattern.number, true)}
                    </span>
                    <span
                      dir="ltr"
                      className="truncate text-[13px] font-semibold text-ink"
                    >
                      {pattern.name}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 border-t border-border-hairline pt-4 sm:hidden">
            <button
              type="button"
              onClick={() => {
                onDownload();
                setMobileOpen(false);
              }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-forest-solid px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-forest-solid-hover"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{downloaded ? 'فایل دریافت شد' : 'دریافت HTML مستقل'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
