import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface StickySectionHeaderProps {
  kicker: string;
  title: string;
  icon?: LucideIcon;
  tone?: 'base' | 'band';
  rightSlot?: ReactNode;
}

export function StickySectionHeader({
  kicker,
  title,
  icon: Icon,
  tone = 'base',
  rightSlot,
}: StickySectionHeaderProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    let rafId = 0;

    const checkStuck = () => {
      const rawVar = getComputedStyle(document.documentElement)
        .getPropertyValue('--site-header-h')
        .trim();
      const headerHeight = parseFloat(rawVar) || 57;
      const rect = el.getBoundingClientRect();
      // Only mark stuck while pinned at top edge and section is still active
      setIsStuck(rect.top <= headerHeight + 1 && rect.bottom > headerHeight);
    };

    const handleScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkStuck);
    };

    checkStuck();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, []);

  const stuckBgClass =
    tone === 'band'
      ? 'bg-[#ECE8DE]/95 dark:bg-[#171816]/95 backdrop-blur-md shadow-[0_12px_28px_-20px_rgba(0,0,0,0.45)] dark:shadow-[0_14px_30px_-18px_rgba(0,0,0,0.85)]'
      : 'bg-[#F4F1EA]/95 dark:bg-[#111211]/95 backdrop-blur-md shadow-[0_12px_28px_-20px_rgba(0,0,0,0.45)] dark:shadow-[0_14px_30px_-18px_rgba(0,0,0,0.85)]';

  return (
    <div
      ref={wrapperRef}
      className={`sticky top-[var(--site-header-h,57px)] z-20 w-full transition-[background-color,box-shadow] duration-200 ${
        isStuck ? stuckBgClass : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-2 md:gap-6 pt-2.5 pb-2.5 md:pt-4 md:pb-3.5 transition-[border-color] duration-200 border-b-2 ${
            isStuck
              ? 'border-[#111211]/85 dark:border-[#F2EFE9]/85'
              : 'border-[#111211] dark:border-[#F2EFE9]'
          }`}
        >
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] md:text-xs text-[#C83E25] dark:text-[#E04F33] font-medium leading-tight">
              {Icon ? <Icon className="h-3 w-3 md:h-3.5 md:w-3.5 shrink-0" aria-hidden="true" /> : null}
              <span>{kicker}</span>
            </p>
            <h2 className="mt-0.5 font-display-grotesk text-[22px] sm:text-3xl md:text-[38px] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#111211] dark:text-[#F2EFE9]">
              {title}
            </h2>
          </div>

          {rightSlot ? (
            <div className="min-w-0 max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {rightSlot}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
