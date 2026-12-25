import { useMemo, useRef, useState } from 'react';
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
} from 'lucide-react';
import type { ExperienceItem, ExperienceViewMode } from '../types/cv';
import { formatDuration, parseMonthValue } from '../utils/cvHelpers';
import { StickySectionHeader } from './StickySectionHeader';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  const [viewMode, setViewMode] = useState<ExperienceViewMode>('editorial');
  const [selectedTimelineId, setSelectedTimelineId] = useState<string | null>(
    experience[0]?.id ?? null
  );
  const timelineBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleItems = useMemo(
    () => experience.filter((item) => item.visible),
    [experience]
  );

  const timelineBounds = useMemo(() => {
    const starts = visibleItems.map((i) => parseMonthValue(i.startDate)).filter((n) => n > 0);
    const ends = visibleItems.map((i) => parseMonthValue(i.endDate)).filter((n) => n > 0);
    if (starts.length === 0 || ends.length === 0) {
      return { minMonth: 2016 * 12, maxMonth: 2027 * 12, years: [2016, 2018, 2020, 2022, 2024, 2026] };
    }
    const minYear = Math.floor(Math.min(...starts) / 12);
    const maxYear = Math.ceil((Math.max(...ends) + 1) / 12);
    const years: number[] = [];
    for (let y = minYear; y <= maxYear; y++) {
      years.push(y);
    }
    return {
      minMonth: minYear * 12,
      maxMonth: maxYear * 12,
      years,
    };
  }, [visibleItems]);

  const activeTimelineItem =
    visibleItems.find((i) => i.id === selectedTimelineId) ||
    visibleItems[0] ||
    null;

  return (
    <section
      id="experience"
      className="pt-6 md:pt-10 pb-12 md:pb-14 scroll-mt-[var(--site-header-h,57px)]"
    >
      <StickySectionHeader
        kicker="02. Work History"
        title="Professional Experience"
        tone="base"
        rightSlot={
          <div
            role="tablist"
            aria-label="Experience view layout"
            className="inline-flex items-center gap-4 md:gap-5 flex-nowrap"
          >
            {(
              [
                ['editorial', 'Detailed', List],
                ['compact', 'Compact', LayoutGrid],
                ['timeline', 'Timeline', SlidersHorizontal],
              ] as const
            ).map(([id, label, Icon]) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(id)}
                  className={`inline-flex items-center gap-1.5 pb-1 text-xs font-semibold border-b-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'border-[#C83E25] dark:border-[#E04F33] text-[#111211] dark:text-[#F2EFE9]'
                      : 'border-transparent text-[#6E6A61] dark:text-[#8C877C] hover:text-[#111211] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        }
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {viewMode === 'editorial' ? (
          <div className="divide-y divide-[#111211]/15 dark:divide-[#F2EFE9]/15 border-b border-[#111211]/20 dark:border-[#F2EFE9]/20">
            {visibleItems.map((item) => {
              const startYear = item.startDate.slice(0, 4);

              return (
                <article key={item.id} className="py-6 md:py-10">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-8 items-start">
                    {/* Left Year Anchor & Dates (compact horizontal row on mobile) */}
                    <div className="md:col-span-3 flex flex-wrap md:flex-col items-baseline md:items-start justify-between gap-x-4 gap-y-1 md:space-y-1.5">
                      <p className="hidden md:block font-display-grotesk text-4xl md:text-5xl font-bold leading-none tracking-[-0.04em] text-[#F2EFE9]/20 tabular-nums">
                        {startYear}
                      </p>
                      <p className="font-mono text-[11.5px] md:text-xs text-[#B2ADA2] tabular-nums">
                        {item.dateLabel}
                      </p>
                      <p className="text-[11.5px] md:text-xs text-[#8C877C]">
                        {item.location}
                      </p>
                    </div>

                    {/* Role Details & Outcomes */}
                    <div className="md:col-span-7">
                      <div>
                        <h3 className="font-display-grotesk text-xl sm:text-2xl md:text-[26px] font-bold tracking-[-0.03em] text-[#F2EFE9] leading-tight">
                          {item.company}
                        </h3>
                        <p className="mt-1 text-[13.5px] md:text-sm font-semibold text-[#E04F33]">
                          {item.title}
                        </p>
                        <p className="mt-1 font-mono text-[10.5px] md:text-[11px] text-[#8C877C]">
                          {item.sectors.join(' · ')}
                        </p>
                      </div>

                      <p className="mt-3.5 md:mt-4 font-editorial-serif text-[15px] md:text-[15.5px] leading-[1.65] text-[#2A2926] dark:text-[#DDD8CE] max-w-xl">
                        {item.summary}
                      </p>

                      {item.highlights.length > 0 && (
                        <ul className="mt-3.5 md:mt-4 space-y-2.5 pt-3 border-t border-[#111211]/12 dark:border-[#F2EFE9]/10 max-w-xl">
                          {item.highlights.map((bullet, idx) => (
                            <li
                              key={idx}
                              className="flex gap-2.5 md:gap-3 text-[13.5px] md:text-sm leading-relaxed text-[#4A4741] dark:text-[#B2ADA2]"
                            >
                              <span
                                aria-hidden="true"
                                className="font-mono text-[11px] text-[#C83E25] dark:text-[#E04F33] pt-0.5 shrink-0 tabular-nums"
                              >
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Right Key Figure Callout */}
                    {item.keyMetric ? (
                      <div className="md:col-span-2 flex md:block items-baseline gap-2.5 pt-3 md:pt-1 mt-1 md:mt-0 border-t md:border-t-0 border-[#F2EFE9]/10 md:text-right">
                        <p className="font-display-grotesk text-xl md:text-3xl font-bold tracking-[-0.03em] text-[#F2EFE9] tabular-nums">
                          {item.keyMetric.value}
                        </p>
                        <p className="md:mt-1 text-[11px] leading-snug text-[#8C877C]">
                          {item.keyMetric.label}
                        </p>
                      </div>
                    ) : item.endDate === 'present' ? (
                      <div className="md:col-span-2 flex md:flex-col md:items-end items-center gap-2 pt-3 md:pt-1.5 mt-1 md:mt-0 border-t md:border-t-0 border-[#F2EFE9]/10 md:text-right">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] font-medium text-[#E04F33]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#E04F33] shrink-0" aria-hidden="true" />
                          <span>Current</span>
                        </span>
                        <p className="text-[11px] leading-snug text-[#8C877C]">
                          Enterprise CX
                        </p>
                      </div>
                    ) : (
                      <div className="hidden md:block md:col-span-2" />
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : viewMode === 'compact' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#111211]/20 dark:border-[#F2EFE9]/20 divide-y md:divide-y-0">
            {visibleItems.map((item, idx) => (
              <article
                key={item.id}
                className={`py-5 md:py-7 flex flex-col justify-between border-b border-[#111211]/12 dark:border-[#F2EFE9]/12 ${
                  idx % 2 === 0 ? 'md:pr-8 md:border-r md:border-[#111211]/12 md:dark:border-[#F2EFE9]/12' : 'md:pl-8'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#8C877C] tabular-nums">
                    <span>{item.dateLabel}</span>
                    <span>{item.location}</span>
                  </div>
                  <h3 className="mt-2 font-display-grotesk text-lg sm:text-xl font-bold tracking-[-0.025em] text-[#F2EFE9]">
                    {item.company}
                  </h3>
                  <p className="text-xs font-semibold text-[#E04F33]">
                    {item.title}
                  </p>
                  <p className="mt-2.5 md:mt-3 font-editorial-serif text-sm leading-relaxed text-[#B2ADA2]">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-4 md:mt-5 flex items-baseline justify-between gap-3 font-mono text-[11px] text-[#8C877C]">
                  <span className="truncate">{item.sectors.join(' · ')}</span>
                  {item.keyMetric ? (
                    <span className="font-sans text-sm font-bold text-[#F2EFE9] shrink-0 tabular-nums">
                      {item.keyMetric.value}
                    </span>
                  ) : item.endDate === 'present' ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#E04F33] shrink-0">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E04F33]" aria-hidden="true" />
                      <span>Current</span>
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-6 md:space-y-8 pt-5 md:pt-6 border-b border-[#111211]/20 dark:border-[#F2EFE9]/20 pb-8 md:pb-10">
            <p className="md:hidden font-mono text-[10.5px] text-[#6E6A61] dark:text-[#8C877C]">
              Scroll horizontally to explore timeline →
            </p>
            <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="min-w-[540px]">
                <div className="grid grid-cols-12 pb-3 border-b border-[#111211]/25 dark:border-[#F2EFE9]/25">
                  <div className="col-span-3 font-mono text-[11px] font-medium text-[#6E6A61] dark:text-[#8C877C]">
                    Employer
                  </div>
                  <div className="col-span-9 relative h-4">
                    {timelineBounds.years.map((year) => {
                      const pct =
                        ((year * 12 - timelineBounds.minMonth) /
                          Math.max(1, timelineBounds.maxMonth - timelineBounds.minMonth)) *
                        100;
                      return (
                        <span
                          key={year}
                          style={{ left: `${pct}%` }}
                          className="absolute -translate-x-1/2 font-mono text-[10.5px] sm:text-[11px] text-[#6E6A61] dark:text-[#8C877C] tabular-nums"
                        >
                          {year}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="divide-y divide-[#111211]/10 dark:divide-[#F2EFE9]/10">
                  {visibleItems.map((item, idx) => {
                    const start = parseMonthValue(item.startDate);
                    const end = parseMonthValue(item.endDate) + 1;
                    const span = Math.max(1, timelineBounds.maxMonth - timelineBounds.minMonth);
                    const leftPct = Math.max(0, ((start - timelineBounds.minMonth) / span) * 100);
                    const widthPct = Math.max(2.5, ((end - start) / span) * 100);
                    const isSelected = activeTimelineItem?.id === item.id;
                    const duration = formatDuration(item.startDate, item.endDate);

                    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
                      let nextIdx = -1;
                      if (e.key === 'ArrowDown') nextIdx = Math.min(visibleItems.length - 1, idx + 1);
                      else if (e.key === 'ArrowUp') nextIdx = Math.max(0, idx - 1);
                      else if (e.key === 'Home') nextIdx = 0;
                      else if (e.key === 'End') nextIdx = visibleItems.length - 1;
                      if (nextIdx !== -1 && nextIdx !== idx) {
                        e.preventDefault();
                        setSelectedTimelineId(visibleItems[nextIdx].id);
                        timelineBtnRefs.current[nextIdx]?.focus();
                      }
                    };

                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          timelineBtnRefs.current[idx] = el;
                        }}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTimelineId(item.id)}
                        onKeyDown={handleKeyDown}
                        className={`grid w-full grid-cols-12 items-center py-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E04F33] ${
                          isSelected
                            ? 'bg-[#111211]/[0.05] dark:bg-[#F2EFE9]/[0.05]'
                            : 'hover:bg-[#111211]/[0.03] dark:hover:bg-[#F2EFE9]/[0.03]'
                        }`}
                      >
                        <div className="col-span-3 pr-3 pl-1.5">
                          <p className="text-[13px] sm:text-sm font-bold text-[#111211] dark:text-[#F2EFE9] truncate">
                            {item.company}
                          </p>
                          <p className="font-mono text-[10px] text-[#6E6A61] dark:text-[#8C877C] truncate tabular-nums">
                            {item.startDate.slice(0, 4)} · {duration}
                          </p>
                        </div>
                        <div className="col-span-9 relative h-6">
                          {timelineBounds.years.map((year) => {
                            const pct =
                              ((year * 12 - timelineBounds.minMonth) / span) * 100;
                            return (
                              <span
                                key={year}
                                style={{ left: `${pct}%` }}
                                className="absolute top-0 bottom-0 w-px bg-[#111211]/10 dark:bg-[#F2EFE9]/10"
                                aria-hidden="true"
                              />
                            );
                          })}
                          <div
                            style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                            className={`absolute top-1.5 h-3 transition-colors ${
                              isSelected
                                ? 'bg-[#C83E25] dark:bg-[#E04F33]'
                                : 'bg-[#111211]/70 dark:bg-[#F2EFE9]/55'
                            }`}
                            title={`${item.company}: ${item.dateLabel} (${duration})`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {activeTimelineItem && (
              <div className="pt-5 md:pt-6 border-t-2 border-[#111211] dark:border-[#F2EFE9] grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 animate-fade-up">
                <div className="md:col-span-4 space-y-1.5">
                  <p className="font-mono text-xs text-[#C83E25] dark:text-[#E04F33] tabular-nums">
                    {activeTimelineItem.dateLabel} · {formatDuration(activeTimelineItem.startDate, activeTimelineItem.endDate)}
                  </p>
                  <h3 className="font-display-grotesk text-xl md:text-2xl font-bold tracking-[-0.03em] text-[#111211] dark:text-[#F2EFE9]">
                    {activeTimelineItem.company}
                  </h3>
                  <p className="text-sm font-semibold text-[#4A4741] dark:text-[#B2ADA2]">
                    {activeTimelineItem.title}
                  </p>
                  {activeTimelineItem.keyMetric && (
                    <div className="pt-2 md:pt-3 flex md:block items-baseline gap-2">
                      <p className="font-display-grotesk text-2xl md:text-3xl font-bold text-[#111211] dark:text-[#F2EFE9] tabular-nums">
                        {activeTimelineItem.keyMetric.value}
                      </p>
                      <p className="text-xs text-[#6E6A61] dark:text-[#8C877C]">
                        {activeTimelineItem.keyMetric.label}
                      </p>
                    </div>
                  )}
                </div>

                <div className="md:col-span-8 space-y-3.5 md:space-y-4">
                  <p className="font-editorial-serif text-[15px] md:text-base leading-relaxed text-[#2A2926] dark:text-[#DDD8CE]">
                    {activeTimelineItem.summary}
                  </p>
                  <ul className="space-y-2">
                    {activeTimelineItem.highlights.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2.5 md:gap-3 text-[13.5px] md:text-sm leading-relaxed text-[#4A4741] dark:text-[#B2ADA2]"
                      >
                        <span
                          aria-hidden="true"
                          className="font-mono text-[11px] text-[#C83E25] dark:text-[#E04F33] pt-0.5 shrink-0 tabular-nums"
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
