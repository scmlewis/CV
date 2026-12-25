import { useEffect, useRef, useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import type { CVData, PrintSettings } from '../types/cv';

interface PrintResumeModalProps {
  open: boolean;
  data: CVData;
  onClose: () => void;
  onExportMarkdown: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function PrintResumeModal({
  open,
  data,
  onClose,
  onExportMarkdown,
}: PrintResumeModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [settings, setSettings] = useState<PrintSettings>({
    template: 'editorial',
    density: 'standard',
    showLanguages: true,
    showCertifications: true,
    showCompetencies: true,
    showGrade: true,
    showLinks: true,
    showAvatar: true,
  });

  useEffect(() => {
    const cleanup = () => {
      document.body.classList.remove('printing-resume');
    };
    window.addEventListener('afterprint', cleanup);
    return () => {
      window.removeEventListener('afterprint', cleanup);
      cleanup();
    };
  }, []);

  // Lock background scroll, manage focus entry/restore, and trap Tab inside modal
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const handlePrint = () => {
    document.body.classList.add('printing-resume');
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  const summary = data.profile.leadSummary;
  const exps = data.experience.filter((e) => e.visible);
  const edus = data.education.filter((e) => e.visible);
  const comps = data.competencies.filter((c) => c.visible);
  const skills = data.skills.filter((s) => s.visible);
  const certs = data.certifications.filter((c) => c.visible);
  const langs = data.languages.filter((l) => l.visible);

  const isCompact = settings.density === 'compact';
  const isEditorial = settings.template === 'editorial';

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-studio-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#0A0B0A]/85 backdrop-blur-xs overflow-hidden"
    >
      {/* Controls Header (hidden when printing) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#F2EFE9]/15 bg-[#111211] px-4 sm:px-6 py-3 text-[#F2EFE9] shrink-0">
        <div className="flex flex-wrap items-center gap-4">
          <h2 id="print-studio-title" className="text-sm font-bold tracking-[-0.01em]">
            Print &amp; PDF Studio
          </h2>

          <div className="flex items-center rounded-none bg-[#1B1C19] p-0.5 text-xs border border-[#F2EFE9]/15">
            <button
              type="button"
              onClick={() => setSettings((s) => ({ ...s, template: 'editorial' }))}
              className={`rounded-none px-2.5 py-1 font-medium cursor-pointer ${
                isEditorial ? 'bg-[#F2EFE9] text-[#111211]' : 'text-[#A39E93] hover:text-[#F2EFE9]'
              }`}
            >
              Editorial Serif
            </button>
            <button
              type="button"
              onClick={() => setSettings((s) => ({ ...s, template: 'swiss' }))}
              className={`rounded-none px-2.5 py-1 font-medium cursor-pointer ${
                !isEditorial ? 'bg-[#F2EFE9] text-[#111211]' : 'text-[#A39E93] hover:text-[#F2EFE9]'
              }`}
            >
              Modern Swiss
            </button>
          </div>

          <div className="flex items-center rounded-none bg-[#1B1C19] p-0.5 text-xs border border-[#F2EFE9]/15">
            <button
              type="button"
              onClick={() => setSettings((s) => ({ ...s, density: 'standard' }))}
              className={`rounded-none px-2.5 py-1 font-medium cursor-pointer ${
                !isCompact ? 'bg-[#F2EFE9] text-[#111211]' : 'text-[#A39E93] hover:text-[#F2EFE9]'
              }`}
            >
              Standard
            </button>
            <button
              type="button"
              onClick={() => setSettings((s) => ({ ...s, density: 'compact' }))}
              className={`rounded-none px-2.5 py-1 font-medium cursor-pointer ${
                isCompact ? 'bg-[#F2EFE9] text-[#111211]' : 'text-[#A39E93] hover:text-[#F2EFE9]'
              }`}
            >
              Compact
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onExportMarkdown}
            className="inline-flex items-center gap-1.5 rounded-none border border-[#F2EFE9]/25 px-3 py-1.5 text-xs font-medium text-[#F2EFE9] hover:bg-[#F2EFE9]/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E04F33]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Markdown</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-none bg-[#E04F33] px-4 py-1.5 text-xs font-semibold text-[#F2EFE9] hover:bg-[#F05E41] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EFE9]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close print preview"
            className="inline-flex h-8 w-8 items-center justify-center rounded-none text-[#A39E93] hover:bg-[#F2EFE9]/10 hover:text-[#F2EFE9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E04F33]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Split: Toggle Options Sidebar + Live A4 Paper Sheet */}
      <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row">
        {/* Sidebar Options (hidden when printing) */}
        <aside className="no-print w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-[#F2EFE9]/15 bg-[#161715] p-5 text-[#F2EFE9] space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] font-medium text-[#8C877C]">Include on Resume</p>

          <div className="space-y-2.5 text-xs">
            <ToggleRow
              label="Core competencies"
              checked={settings.showCompetencies}
              onChange={(v) => setSettings((s) => ({ ...s, showCompetencies: v }))}
            />
            <ToggleRow
              label="Certifications"
              checked={settings.showCertifications}
              onChange={(v) => setSettings((s) => ({ ...s, showCertifications: v }))}
            />
            <ToggleRow
              label="Languages"
              checked={settings.showLanguages}
              onChange={(v) => setSettings((s) => ({ ...s, showLanguages: v }))}
            />
            <ToggleRow
              label="Grades & honours"
              checked={settings.showGrade}
              onChange={(v) => setSettings((s) => ({ ...s, showGrade: v }))}
            />
            <ToggleRow
              label="LinkedIn & GitHub links"
              checked={settings.showLinks}
              onChange={(v) => setSettings((s) => ({ ...s, showLinks: v }))}
            />
            {data.profile.avatarDataUrl && (
              <ToggleRow
                label="Uploaded headshot"
                checked={settings.showAvatar}
                onChange={(v) => setSettings((s) => ({ ...s, showAvatar: v }))}
              />
            )}
          </div>

          <p className="pt-4 border-t border-[#F2EFE9]/12 text-[11px] leading-relaxed text-[#8C877C]">
            In your browser’s print dialog, choose <strong className="text-[#F2EFE9]">Save as PDF</strong> and paper size <strong className="text-[#F2EFE9]">A4</strong> for the cleanest layout.
          </p>
        </aside>

        {/* Live A4 Sheet */}
        <div
          className="flex-1 bg-[#1B1C19] p-4 sm:p-8 overflow-y-auto flex justify-center items-start"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div
            id="print-resume-root"
            className={`w-full max-w-[210mm] bg-white text-slate-900 shadow-2xl ${
              isCompact ? 'p-7 sm:p-9 text-[11px] leading-[1.42]' : 'p-8 sm:p-12 text-[12.5px] leading-[1.52]'
            }`}
          >
            {/* Resume Header */}
            <header
              className={`border-b-2 border-slate-900 ${
                isCompact ? 'pb-3 mb-4' : 'pb-5 mb-6'
              } flex items-start justify-between gap-6`}
            >
              <div className="space-y-1.5">
                <h1
                  className={`${
                    isEditorial ? 'font-editorial-serif' : 'font-display-grotesk tracking-tight'
                  } ${
                    isCompact ? 'text-2xl' : 'text-3xl'
                  } font-semibold text-slate-950 leading-tight`}
                >
                  {data.profile.name}
                </h1>
                <p className="text-xs font-medium text-slate-600">
                  {data.profile.disciplines.join(' · ')}
                </p>
                <p className="text-[11px] text-slate-600 pt-0.5">
                  {data.profile.location}
                  <span className="mx-1.5 text-slate-300">|</span>
                  {data.profile.email}
                  {settings.showLinks && (
                    <>
                      <span className="mx-1.5 text-slate-300">|</span>
                      {data.profile.linkedinLabel}
                      <span className="mx-1.5 text-slate-300">|</span>
                      {data.profile.githubLabel}
                    </>
                  )}
                </p>
              </div>
              {settings.showAvatar && data.profile.avatarDataUrl && (
                <img
                  src={data.profile.avatarDataUrl}
                  alt={data.profile.name}
                  className={`${
                    isCompact ? 'h-16 w-16' : 'h-20 w-20'
                  } rounded-md object-cover object-top border border-slate-200 shrink-0`}
                />
              )}
            </header>

            {/* Summary */}
            <section className={isCompact ? 'mb-4' : 'mb-6'}>
              <p className="text-slate-700">{summary}</p>
            </section>

            {/* Experience */}
            {exps.length > 0 && (
              <section className={isCompact ? 'mb-4' : 'mb-6'}>
                <ResumeHeading title="Professional Experience" editorial={isEditorial} compact={isCompact} />
                <div className={isCompact ? 'space-y-3' : 'space-y-4'}>
                  {exps.map((exp) => (
                    <div key={exp.id} className="print-avoid-break">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-semibold text-slate-950">
                          {exp.title}
                          <span className="font-normal text-slate-500"> · </span>
                          <span className="font-medium text-slate-800">{exp.company}</span>
                        </h3>
                        <span className="font-mono text-[10.5px] text-slate-500 tabular-nums">
                          {exp.dateLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-slate-700">{exp.summary}</p>
                      <ul className={`mt-1 space-y-0.5 list-disc pl-4 text-slate-600 ${isCompact ? 'text-[10.5px]' : ''}`}>
                        {(isCompact ? exp.highlights.slice(0, 2) : exp.highlights).map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {edus.length > 0 && (
              <section className={isCompact ? 'mb-4' : 'mb-6'}>
                <ResumeHeading title="Education" editorial={isEditorial} compact={isCompact} />
                <div className={isCompact ? 'space-y-2' : 'space-y-3'}>
                  {edus.map((edu) => (
                    <div key={edu.id} className="print-avoid-break">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-semibold text-slate-950">{edu.degree}</h3>
                        {settings.showGrade && (
                          <span className="font-mono text-[10.5px] font-medium text-slate-700">
                            {edu.grade}
                          </span>
                        )}
                      </div>
                      <p className="text-slate-700">
                        {edu.institution} — <span className="italic text-slate-600">{edu.focus}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Competencies & Skills */}
            <section className={`print-avoid-break ${isCompact ? 'mb-4' : 'mb-6'}`}>
              <ResumeHeading title="Skills & Capabilities" editorial={isEditorial} compact={isCompact} />
              <div className="space-y-1.5">
                {settings.showCompetencies && comps.length > 0 && (
                  <p>
                    <strong className="text-slate-900">Core Competencies: </strong>
                    <span className="text-slate-700">{comps.map((c) => c.name).join(' · ')}</span>
                  </p>
                )}
                {skills.map((group) => (
                  <p key={group.id}>
                    <strong className="text-slate-900">{group.category}: </strong>
                    <span className="text-slate-700">{group.items.join(', ')}</span>
                  </p>
                ))}
              </div>
            </section>

            {/* Certifications */}
            {settings.showCertifications && certs.length > 0 && (
              <section className={`print-avoid-break ${isCompact ? 'mb-4' : 'mb-5'}`}>
                <ResumeHeading title="Licenses & Certifications" editorial={isEditorial} compact={isCompact} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-slate-700">
                  {certs.map((c) => (
                    <p key={c.id}>
                      <span className="font-medium text-slate-900">{c.name}</span>
                      <span className="text-slate-500"> — {c.issuer}</span>
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* Languages */}
            {settings.showLanguages && langs.length > 0 && (
              <section className="print-avoid-break">
                <ResumeHeading title="Languages" editorial={isEditorial} compact={isCompact} />
                <p className="text-slate-700">
                  {langs.map((l) => `${l.language} (${l.proficiency})`).join(' · ')}
                </p>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ResumeHeading({
  title,
  editorial,
  compact,
}: {
  title: string;
  editorial: boolean;
  compact: boolean;
}) {
  return (
    <h2
      className={`${
        editorial ? 'font-editorial-serif' : 'font-display-grotesk'
      } border-b border-slate-300 text-slate-950 font-semibold ${
        compact ? 'text-[12px] pb-0.5 mb-2' : 'text-[13.5px] pb-1 mb-3'
      }`}
    >
      {title}
    </h2>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer select-none">
      <span className="text-[#D5D0C6]">{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-3.5 w-3.5 accent-[#E04F33] cursor-pointer"
      />
    </label>
  );
}
