import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  LineChart,
  Mail,
  MapPin,
  MessageSquare,
  PieChart,
  Presentation,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ARCHITECTURE_IMAGE_PATH } from '../data/defaultCv';
import { StickySectionHeader } from './StickySectionHeader';
import type {
  CertificationItem,
  CompetencyItem,
  EducationItem,
  LanguageItem,
  ProfileData,
  SkillGroup,
} from '../types/cv';

function getCompetencyIcon(name: string): LucideIcon {
  const s = name.toLowerCase();
  if (s.includes('voice') || s.includes('voc') || s.includes('feedback') || s.includes('cx') || s.includes('experience')) {
    return MessageSquare;
  }
  if (s.includes('research') || s.includes('survey') || s.includes('qualitative') || s.includes('market')) {
    return Search;
  }
  if (s.includes('bi') || s.includes('dashboard') || s.includes('visual') || s.includes('reporting')) {
    return PieChart;
  }
  if (s.includes('data') || s.includes('sql') || s.includes('pipeline') || s.includes('etl')) {
    return Database;
  }
  if (s.includes('ai') || s.includes('machine') || s.includes('automation') || s.includes('nlp')) {
    return Sparkles;
  }
  if (s.includes('stakeholder') || s.includes('cross') || s.includes('leadership') || s.includes('team')) {
    return Users;
  }
  if (s.includes('strategy') || s.includes('segmentation') || s.includes('target')) {
    return Target;
  }
  if (s.includes('growth') || s.includes('commercial') || s.includes('kpi') || s.includes('performance')) {
    return TrendingUp;
  }
  if (s.includes('story') || s.includes('executive') || s.includes('present')) {
    return Presentation;
  }
  if (s.includes('statistic') || s.includes('analytics') || s.includes('predictive') || s.includes('model')) {
    return LineChart;
  }
  return BarChart3;
}

function getSkillIcon(category: string): LucideIcon {
  const s = category.toLowerCase();
  if (s.includes('program') || s.includes('code') || s.includes('script') || s.includes('query') || s.includes('data')) {
    return Code2;
  }
  if (s.includes('ai') || s.includes('machine') || s.includes('llm') || s.includes('automation')) {
    return Cpu;
  }
  if (s.includes('research') || s.includes('survey') || s.includes('voc') || s.includes('qualitative')) {
    return Search;
  }
  if (s.includes('bi') || s.includes('visual') || s.includes('dashboard') || s.includes('analytics')) {
    return BarChart3;
  }
  return Layers;
}

function getCertIcon(group?: string): LucideIcon {
  switch (group) {
    case 'analytics':
      return Cpu;
    case 'research':
      return Search;
    case 'executive':
      return Briefcase;
    case 'insurance':
      return ShieldCheck;
    default:
      return BadgeCheck;
  }
}

interface AboutSectionProps {
  profile: ProfileData;
  competencies: CompetencyItem[];
  languages: LanguageItem[];
}

export function AboutSection({
  profile,
  competencies,
  languages,
}: AboutSectionProps) {
  const visibleCompetencies = competencies.filter((c) => c.visible);
  const visibleLanguages = languages.filter((l) => l.visible);

  return (
    <section
      id="about"
      className="pt-6 md:pt-10 pb-12 md:pb-14 scroll-mt-[var(--site-header-h,57px)] bg-[#ECE8DE]/55 dark:bg-[#171816]/75 border-y border-[#111211]/10 dark:border-[#F2EFE9]/8"
    >
      <StickySectionHeader
        kicker="02. Executive Summary"
        title="Profile & Capabilities"
        icon={UserRound}
        tone="band"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#111211]/20 dark:border-[#F2EFE9]/20">
          <div className="lg:col-span-6 py-6 md:py-9 lg:pr-10 lg:border-r border-b lg:border-b-0 border-[#111211]/15 dark:border-[#F2EFE9]/15 flex flex-col justify-between gap-6 md:gap-8">
            <p className="font-editorial-serif text-[17px] sm:text-xl md:text-[23px] leading-[1.56] text-[#111211] dark:text-[#F2EFE9]">
              {profile.extendedBio}
            </p>

            {visibleLanguages.length > 0 && (
              <div className="pt-4 md:pt-5 border-t border-[#111211]/12 dark:border-[#F2EFE9]/12 flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#C83E25] dark:text-[#E04F33] w-full sm:w-auto">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Languages</span>
                </span>
                {visibleLanguages.map((lang) => (
                  <div key={lang.id} className="text-xs">
                    <span className="font-bold text-[#111211] dark:text-[#F2EFE9]">
                      {lang.language}
                    </span>
                    <span className="mx-1.5 text-[#8C877C]">/</span>
                    <span className="font-mono text-[#6E6A61] dark:text-[#9D988C]">
                      {lang.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 py-6 md:py-9 lg:pl-10">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#6E6A61] dark:text-[#8C877C] mb-3 md:mb-4">
              <Layers className="h-3.5 w-3.5 text-[#C83E25] dark:text-[#E04F33]" aria-hidden="true" />
              <span>Core Competencies</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#111211]/15 dark:border-[#F2EFE9]/15">
              {visibleCompetencies.map((comp) => {
                const CompIcon = getCompetencyIcon(comp.name);
                return (
                  <div
                    key={comp.id}
                    className="flex items-center gap-2.5 py-2.5 md:py-3 pr-3 border-b border-[#111211]/12 dark:border-[#F2EFE9]/10 text-[13.5px] md:text-sm font-semibold tracking-[-0.01em] text-[#111211] dark:text-[#F2EFE9]"
                  >
                    <CompIcon
                      className="h-3.5 w-3.5 text-[#C83E25] dark:text-[#E04F33] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{comp.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface EducationSectionProps {
  education: EducationItem[];
}

export function EducationSection({ education }: EducationSectionProps) {
  const visibleEdu = education.filter((e) => e.visible);
  if (visibleEdu.length === 0) return null;

  return (
    <section
      id="education"
      className="pt-6 md:pt-10 pb-12 md:pb-14 scroll-mt-[var(--site-header-h,57px)]"
    >
      <StickySectionHeader
        kicker="03. Academic Foundation"
        title="Education"
        icon={GraduationCap}
        tone="base"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#111211]/20 dark:border-[#F2EFE9]/20 divide-y md:divide-y-0 md:divide-x divide-[#111211]/15 dark:divide-[#F2EFE9]/15">
          {visibleEdu.map((edu, idx) => {
            const bigStat = edu.grade.includes('3.83')
              ? '3.83'
              : edu.grade.toLowerCase().includes('first')
                ? '1st'
                : edu.grade;

            return (
              <article
                key={edu.id}
                className={`py-6 md:py-9 flex flex-col justify-between gap-5 md:gap-6 ${
                  idx === 0 ? 'md:pr-10' : 'md:pl-10'
                }`}
              >
                <div className="space-y-3.5 md:space-y-4">
                  <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                    <span className="font-display-grotesk text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] leading-none text-[#C83E25] dark:text-[#E04F33] tabular-nums">
                      {bigStat}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#6E6A61] dark:text-[#8C877C] pb-0.5 sm:pb-1">
                      <Award className="h-3.5 w-3.5 text-[#C83E25] dark:text-[#E04F33] shrink-0" aria-hidden="true" />
                      <span>{edu.grade}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="flex items-start gap-2 md:gap-2.5 font-display-grotesk text-xl md:text-2xl font-bold tracking-[-0.025em] text-[#111211] dark:text-[#F2EFE9] leading-snug">
                      <GraduationCap className="h-4.5 w-4.5 md:h-5 md:w-5 mt-1 text-[#8C877C] dark:text-[#787368] shrink-0" aria-hidden="true" />
                      <span>{edu.degree}</span>
                    </h3>
                    <p className="mt-1.5 pl-0 md:pl-[30px] text-[13.5px] md:text-sm font-semibold text-[#4A4741] dark:text-[#B2ADA2]">
                      {edu.institution}
                    </p>
                  </div>

                  <p className="flex items-start gap-2 font-editorial-serif italic text-[14.5px] md:text-[15px] text-[#5B564D] dark:text-[#A39E93]">
                    <BookOpen className="h-3.5 w-3.5 mt-1 text-[#8C877C] shrink-0 not-italic" aria-hidden="true" />
                    <span>{edu.focus}</span>
                  </p>
                </div>

                <ul className="space-y-2 pt-3.5 md:pt-4 border-t border-[#111211]/12 dark:border-[#F2EFE9]/12">
                  {edu.details.map((d, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 md:gap-3 text-[13.5px] md:text-sm leading-relaxed text-[#4A4741] dark:text-[#B2ADA2]"
                    >
                      <span aria-hidden="true" className="text-[#C83E25] dark:text-[#E04F33]">—</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface SkillsSectionProps {
  skills: SkillGroup[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const visibleSkills = skills.filter((s) => s.visible);
  if (visibleSkills.length === 0) return null;

  return (
    <section
      id="skills"
      className="pt-6 md:pt-10 pb-12 md:pb-14 scroll-mt-[var(--site-header-h,57px)] bg-[#ECE8DE]/55 dark:bg-[#171816]/75 border-y border-[#111211]/10 dark:border-[#F2EFE9]/8"
    >
      <StickySectionHeader
        kicker="04. Technical Skills"
        title="Skills & Platforms"
        icon={Layers}
        tone="band"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="divide-y divide-[#111211]/15 dark:divide-[#F2EFE9]/15 border-b border-[#111211]/20 dark:border-[#F2EFE9]/20">
          {visibleSkills.map((group, idx) => {
            const SkillIcon = getSkillIcon(group.category);
            return (
              <div
                key={group.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 py-4.5 md:py-6 items-baseline"
              >
                <span className="hidden md:block md:col-span-1 font-mono text-xs text-[#C83E25] dark:text-[#E04F33] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="md:col-span-4 flex items-center gap-2 font-display-grotesk text-base md:text-lg font-bold tracking-[-0.02em] text-[#111211] dark:text-[#F2EFE9]">
                  <span className="md:hidden font-mono text-[11px] text-[#C83E25] dark:text-[#E04F33] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <SkillIcon className="h-4 w-4 text-[#C83E25] dark:text-[#E04F33] shrink-0" aria-hidden="true" />
                  <span>{group.category}</span>
                </h3>
                <p className="md:col-span-7 font-mono text-[12.5px] sm:text-sm leading-relaxed text-[#4A4741] dark:text-[#C4BFB4]">
                  {group.items.join('  /  ')}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface CertificationsSectionProps {
  certifications: CertificationItem[];
}

const CERT_FILTERS = [
  { id: 'all', label: 'All', icon: Award },
  { id: 'analytics', label: 'Analytics & AI', icon: Cpu },
  { id: 'research', label: 'Research', icon: Search },
  { id: 'executive', label: 'Executive', icon: Briefcase },
  { id: 'insurance', label: 'Insurance & CX', icon: ShieldCheck },
] as const;

export function CertificationsSection({ certifications }: CertificationsSectionProps) {
  const [groupFilter, setGroupFilter] = useState<string>('all');

  const filteredCerts = certifications.filter((c) => {
    if (!c.visible) return false;
    if (groupFilter !== 'all' && c.credentialGroup !== groupFilter) return false;
    return true;
  });

  return (
    <section
      id="certifications"
      className="pt-6 md:pt-10 pb-12 md:pb-14 scroll-mt-[var(--site-header-h,57px)]"
    >
      <StickySectionHeader
        kicker="05. Qualifications"
        title="Licenses & Certifications"
        icon={Award}
        tone="base"
        rightSlot={
          <div className="flex items-center gap-4 md:gap-5 flex-nowrap">
            {CERT_FILTERS.map((tab) => {
              const active = groupFilter === tab.id;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGroupFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 pb-1 text-xs font-semibold border-b-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'border-[#C83E25] dark:border-[#E04F33] text-[#111211] dark:text-[#F2EFE9]'
                      : 'border-transparent text-[#6E6A61] dark:text-[#8C877C] hover:text-[#111211] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  <TabIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        }
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {filteredCerts.length === 0 ? (
          <p className="py-10 text-sm font-editorial-serif text-[#6E6A61] dark:text-[#8C877C]">
            No credentials in this category.
          </p>
        ) : (
          <div className="divide-y divide-[#111211]/12 dark:divide-[#F2EFE9]/12 border-b border-[#111211]/20 dark:border-[#F2EFE9]/20">
            {filteredCerts.map((cert, idx) => {
              const CertIcon = getCertIcon(cert.credentialGroup);
              return (
                <div
                  key={cert.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-8 py-3.5 md:py-4 items-baseline"
                >
                  <span className="hidden md:block md:col-span-1 font-mono text-xs text-[#6E6A61] dark:text-[#8C877C] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="md:col-span-7 flex items-start gap-2.5 text-[14px] md:text-[15px] font-semibold text-[#111211] dark:text-[#F2EFE9] leading-snug">
                    <CertIcon
                      className="h-4 w-4 mt-0.5 text-[#C83E25] dark:text-[#E04F33] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{cert.name}</span>
                  </p>
                  <p className="md:col-span-4 pl-[26px] md:pl-0 md:text-right font-mono text-[11.5px] md:text-xs text-[#5B564D] dark:text-[#A39E93]">
                    {cert.issuer}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

interface ContactFooterProps {
  profile: ProfileData;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onOpenPrint: () => void;
}

export function ContactFooter({
  profile,
  onCopyEmail,
  emailCopied,
  onOpenPrint,
}: ContactFooterProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <footer className="no-print mt-10 md:mt-12 border-t-2 border-[#111211] dark:border-[#F2EFE9] bg-[#EAE6DC] dark:bg-[#0B0C0B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 md:gap-10">
            <div className="space-y-3 md:space-y-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#C83E25] dark:text-[#E04F33]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Contact</span>
              </p>
              <h2 className="font-display-grotesk text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] text-[#111211] dark:text-[#F2EFE9]">
                {profile.name}
              </h2>
              <p className="flex items-start gap-2 font-editorial-serif text-[15px] md:text-base leading-relaxed text-[#4A4741] dark:text-[#B2ADA2] max-w-lg">
                <MapPin className="h-4 w-4 mt-1 text-[#C83E25] dark:text-[#E04F33] shrink-0" aria-hidden="true" />
                <span>
                  Based in {profile.location}. Open to full-time opportunities in Customer Insights, Business Intelligence, Voice of Customer, and Market Research.
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                title="Send email"
                className="inline-flex items-center justify-center gap-2 rounded-none bg-[#C83E25] dark:bg-[#E04F33] px-5 py-2.5 text-xs font-semibold text-[#F2EFE9] transition-colors hover:bg-[#A6311C] dark:hover:bg-[#F05E41]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                aria-label={emailCopied ? 'Email address copied' : 'Copy email address'}
                title={emailCopied ? 'Email address copied' : 'Copy email address'}
                className={`inline-flex items-center justify-center gap-1.5 border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  emailCopied
                    ? 'border-[#C83E25] dark:border-[#E04F33] text-[#C83E25] dark:text-[#E04F33]'
                    : 'border-[#111211]/25 dark:border-[#F2EFE9]/25 text-[#111211] dark:text-[#F2EFE9] hover:border-[#C83E25] hover:text-[#C83E25] dark:hover:border-[#E04F33] dark:hover:text-[#E04F33]'
                }`}
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-[#111211]/25 dark:border-[#F2EFE9]/25 px-3.5 py-2.5 text-xs font-semibold text-[#111211] dark:text-[#F2EFE9] hover:border-[#C83E25] hover:text-[#C83E25] dark:hover:border-[#E04F33] dark:hover:text-[#E04F33] transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-[#111211]/25 dark:border-[#F2EFE9]/25 px-3.5 py-2.5 text-xs font-semibold text-[#111211] dark:text-[#F2EFE9] hover:border-[#C83E25] hover:text-[#C83E25] dark:hover:border-[#E04F33] dark:hover:text-[#E04F33] transition-colors"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[180px] sm:min-h-[220px] overflow-hidden bg-[#1D1E1B]">
              {!imgError ? (
                <img
                  src={ARCHITECTURE_IMAGE_PATH}
                  alt="Minimalist geometric skyscrapers in Hong Kong"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center grayscale contrast-[1.15] brightness-[0.82]"
                />
              ) : (
                <div className="h-full w-full bg-[#1B1C19]" />
              )}
            </div>
          </div>
        </div>

        {/* Colophon */}
        <div className="mt-10 md:mt-14 pt-5 border-t border-[#111211]/15 dark:border-[#F2EFE9]/15 flex items-center justify-between gap-4 font-mono text-[11px] text-[#5B564D] dark:text-[#8C877C]">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenPrint}
              className="inline-flex items-center gap-1.5 hover:text-[#111211] dark:hover:text-[#F2EFE9] cursor-pointer"
            >
              <Printer className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">Print / Save PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1 hover:text-[#111211] dark:hover:text-[#F2EFE9]"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
