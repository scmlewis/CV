import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Printer, X } from 'lucide-react';
import type { SectionConfig } from '../types/cv';

interface HeaderProps {
  name: string;
  sections: SectionConfig[];
  onOpenPrint: () => void;
}

const NAV_LABELS: Record<string, string> = {
  about: 'About',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  certifications: 'Credentials',
};

export function Header({ name, sections, onOpenPrint }: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showHeaderCta, setShowHeaderCta] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');

  // Keep --site-header-h synced so sticky section headers sit pixel-flush below
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const updateHeight = () => {
      document.documentElement.style.setProperty(
        '--site-header-h',
        `${el.offsetHeight}px`
      );
    };

    updateHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateHeight);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', updateHeight, { passive: true });
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  const navItems = useMemo(
    () =>
      sections
        .filter((s) => s.visible)
        .slice(0, 5)
        .map((s) => ({
          id: s.key,
          href: `#${s.key}`,
          label: NAV_LABELS[s.key] || s.label,
        })),
    [sections]
  );

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowHeaderCta(y > 260);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setScrollProgress(ratio);

      // Scroll-spy: determine which visible section currently anchors the viewport
      const headerHeight = headerRef.current?.offsetHeight ?? 57;
      const activationLine = y + headerHeight + 80;
      let current = '';

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (activationLine >= top) {
          current = item.id;
        }
      }

      // Snap to last section when scrolled near the bottom of the page
      if (docHeight > 0 && y >= docHeight - 60 && navItems.length > 0) {
        current = navItems[navItems.length - 1].id;
      }

      setActiveId(current);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [navItems]);

  const activeLabel = navItems.find((item) => item.id === activeId)?.label;

  return (
    <header
      ref={headerRef}
      className={`no-print sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#111211]/20 dark:border-[#F2EFE9]/15 bg-[#F4F1EA]/96 dark:bg-[#111211]/96 backdrop-blur-md'
          : 'border-b border-[#111211]/12 dark:border-[#F2EFE9]/12 bg-[#F4F1EA]/85 dark:bg-[#111211]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-2.5 md:py-3">
        {/* Zone 1: Single stark wordmark (switches cleanly to active section cue on mobile scroll) */}
        <a
          href="#top"
          className="text-base font-extrabold tracking-[-0.03em] text-[#111211] dark:text-[#F2EFE9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E04F33]"
        >
          <span className="md:inline">
            {scrolled && activeLabel ? (
              <span className="md:hidden">
                {activeLabel}
              </span>
            ) : null}
            <span className={scrolled && activeLabel ? 'hidden md:inline' : 'inline'}>
              {name}
            </span>
          </span>
        </a>

        {/* Zone 2: Scroll-spy active typographic navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E04F33] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#C83E25] dark:after:bg-[#E04F33] after:transition-transform after:duration-200 after:origin-left after:w-full ${
                  isActive
                    ? 'text-[#111211] dark:text-[#F2EFE9] font-semibold after:scale-x-100'
                    : 'text-[#5B564D] dark:text-[#9D988C] hover:text-[#111211] dark:hover:text-[#F2EFE9] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Sharp single primary action (appears once scrolled past hero CTA) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPrint}
            tabIndex={showHeaderCta ? 0 : -1}
            aria-hidden={!showHeaderCta}
            className={`inline-flex items-center gap-2 rounded-none bg-[#F2EFE9] px-4 py-2 text-xs font-semibold text-[#111211] transition-all duration-200 hover:bg-[#E04F33] hover:text-[#F2EFE9] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E04F33] ${
              showHeaderCta
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 -translate-y-1 pointer-events-none'
            }`}
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-none border border-[#111211]/25 dark:border-[#F2EFE9]/25 text-[#111211] dark:text-[#F2EFE9] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Razor-thin reading progress hairline along bottom edge of sticky header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1.5px] overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-[#C83E25] dark:bg-[#E04F33] transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#111211]/15 dark:border-[#F2EFE9]/15 bg-[#F4F1EA] dark:bg-[#161715] px-4 sm:px-6 py-2"
        >
          <div className="flex flex-col divide-y divide-[#111211]/10 dark:divide-[#F2EFE9]/10">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#C83E25] dark:text-[#E04F33] font-semibold'
                      : 'text-[#111211] dark:text-[#F2EFE9] hover:text-[#C83E25] dark:hover:text-[#E04F33]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
