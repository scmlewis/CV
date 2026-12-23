import { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Check,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Printer,
  Sun,
  Target,
} from 'lucide-react';
import type { ProfileData } from '../types/cv';
import { HERO_IMAGE_PATH } from '../data/defaultCv';

interface HeroSectionProps {
  profile: ProfileData;
  companies: string[];
  onOpenPrint: () => void;
  onExportMarkdown: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function HeroSection({
  profile,
  companies,
  onOpenPrint,
  onExportMarkdown,
  onCopyEmail,
  emailCopied,
  isDark,
  onToggleTheme,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const displayImage = profile.avatarDataUrl || HERO_IMAGE_PATH;

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 sm:px-6 pt-5 pb-3 md:pt-12 md:pb-6">
      {/* Top Folio Line */}
      <div className="flex items-center justify-between gap-3 pb-2.5 md:pb-3 border-b border-[#111211] dark:border-[#F2EFE9]/80 text-[11px] sm:text-xs font-mono text-[#5B564D] dark:text-[#A39E93] tabular-nums">
        <span className="truncate">{profile.eyebrow}</span>
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#C83E25] dark:text-[#E04F33] shrink-0" aria-hidden="true" />
            <span>
              {profile.location}
              {profile.availability ? (
                <span className="hidden sm:inline"> · {profile.availability}</span>
              ) : null}
            </span>
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-6 w-6 items-center justify-center text-[#5B564D] dark:text-[#A39E93] hover:text-[#C83E25] dark:hover:text-[#E04F33] cursor-pointer transition-colors"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Monumental Masthead Headline */}
      <div className="py-4 md:py-7 border-b-2 border-[#111211] dark:border-[#F2EFE9]">
        <h1 className="font-display-grotesk text-[clamp(3.2rem,14vw,9.25rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-[#111211] dark:text-[#F2EFE9]">
          {profile.name}
        </h1>
      </div>

      {/* Asymmetric 3-Column Executive Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#111211]/20 dark:border-[#F2EFE9]/15 items-stretch">
        {/* Column 1: Core Focus */}
        <div className="lg:col-span-3 py-5 md:py-7 lg:pr-7 lg:border-r border-b lg:border-b-0 border-[#111211]/15 dark:border-[#F2EFE9]/12 flex flex-col justify-between gap-5 md:gap-6">
          <div className="space-y-2.5 md:space-y-3">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#C83E25] dark:text-[#E04F33]">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Core Focus</span>
            </p>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-1.5 text-[13px] sm:text-sm font-semibold tracking-[-0.01em] text-[#111211] dark:text-[#F2EFE9]">
              {profile.disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-1 gap-2 lg:gap-0 lg:space-y-1.5 text-xs pt-2 lg:pt-0 border-t lg:border-t-0 border-[#111211]/12 dark:border-[#F2EFE9]/10">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              title="Send email"
              className="flex items-center justify-center lg:justify-between py-2 lg:py-1.5 border border-[#111211]/15 lg:border-0 lg:border-t lg:border-[#111211]/12 dark:border-[#F2EFE9]/15 lg:dark:border-[#F2EFE9]/10 text-[#4A4741] dark:text-[#B2ADA2] hover:text-[#C83E25] dark:hover:text-[#E04F33] transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 lg:gap-2">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </span>
              <ArrowUpRight className="hidden lg:block h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center lg:justify-between py-2 lg:py-1.5 border border-[#111211]/15 lg:border-0 lg:border-t lg:border-[#111211]/12 dark:border-[#F2EFE9]/15 lg:dark:border-[#F2EFE9]/10 text-[#4A4741] dark:text-[#B2ADA2] hover:text-[#C83E25] dark:hover:text-[#E04F33] transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 lg:gap-2">
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight className="hidden lg:block h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center lg:justify-between py-2 lg:py-1.5 border border-[#111211]/15 lg:border-0 lg:border-t lg:border-[#111211]/12 dark:border-[#F2EFE9]/15 lg:dark:border-[#F2EFE9]/10 text-[#4A4741] dark:text-[#B2ADA2] hover:text-[#C83E25] dark:hover:text-[#E04F33] transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 lg:gap-2">
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="hidden lg:block h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Column 2: Summary & Clean Direct Actions */}
        <div className="lg:col-span-5 py-6 md:py-7 lg:px-8 lg:border-r border-b lg:border-b-0 border-[#111211]/15 dark:border-[#F2EFE9]/12 flex flex-col justify-between gap-6 md:gap-7">
          <p className="font-editorial-serif text-[16px] sm:text-lg md:text-[19px] leading-[1.62] text-[#1E1E1C] dark:text-[#EAE6DE]">
            {profile.leadSummary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenPrint}
              className="inline-flex items-center gap-2 rounded-none bg-[#C83E25] dark:bg-[#E04F33] px-5 py-2.5 text-xs font-semibold text-[#F2EFE9] transition-colors hover:bg-[#A6311C] dark:hover:bg-[#F05E41] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EFE9]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onExportMarkdown}
              className="inline-flex items-center gap-1.5 border border-[#111211]/25 dark:border-[#F2EFE9]/25 px-3.5 py-2.5 text-xs font-medium text-[#111211] dark:text-[#F2EFE9] transition-colors hover:border-[#C83E25] hover:text-[#C83E25] dark:hover:border-[#E04F33] dark:hover:text-[#E04F33] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Markdown</span>
            </button>

            <button
              type="button"
              onClick={onCopyEmail}
              aria-label={emailCopied ? 'Email address copied' : 'Copy email address'}
              title={emailCopied ? 'Email address copied' : 'Copy email address'}
              className={`inline-flex h-[34px] w-[34px] items-center justify-center border transition-colors shrink-0 cursor-pointer ${
                emailCopied
                  ? 'border-[#C83E25] dark:border-[#E04F33] text-[#C83E25] dark:text-[#E04F33]'
                  : 'border-[#111211]/25 dark:border-[#F2EFE9]/25 text-[#111211] dark:text-[#F2EFE9] hover:border-[#C83E25] hover:text-[#C83E25] dark:hover:border-[#E04F33] dark:hover:text-[#E04F33]'
              }`}
            >
              {emailCopied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Column 3: Monochrome Visual Frame */}
        <div className="lg:col-span-4 py-5 md:py-7 lg:pl-7 flex flex-col">
          <div className="relative flex-1 min-h-[190px] sm:min-h-[240px] lg:min-h-0 overflow-hidden bg-[#1D1E1B]">
            {!imageError ? (
              <img
                src={displayImage}
                alt={
                  profile.avatarDataUrl
                    ? `${profile.name} portrait`
                    : 'Executive desk overlooking Hong Kong financial district'
                }
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className={`h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03] ${
                  profile.avatarDataUrl
                    ? 'object-top'
                    : 'object-center grayscale contrast-[1.12] brightness-[0.88]'
                }`}
              />
            ) : (
              <div className="flex h-full min-h-[240px] items-end bg-[#1B1C19] p-6">
                <p className="font-mono text-xs text-[#A39E93] tabular-nums">
                  {profile.location}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grounded Employer Track-Record Line */}
      {companies.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 py-4 border-b border-[#111211]/15 dark:border-[#F2EFE9]/12">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#6E6A61] dark:text-[#8C877C] whitespace-nowrap shrink-0">
            <Building2 className="h-3.5 w-3.5 text-[#C83E25] dark:text-[#E04F33]" aria-hidden="true" />
            <span>Experience across</span>
          </span>
          <p className="text-xs sm:text-[13px] font-semibold tracking-[-0.01em] text-[#2A2926] dark:text-[#D5D0C6] leading-relaxed">
            {companies.join('  ·  ')}
          </p>
        </div>
      )}
    </section>
  );
}
