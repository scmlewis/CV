import type { CVData, ExperienceItem, RoleLens } from '../types/cv';

/** Convert YYYY-MM or 'present' into month index for arithmetic */
export function parseMonthValue(ym: string): number {
  if (!ym || ym === 'present') {
    // Anchor 'present' to current year-month if an item uses it
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const parts = ym.split('-');
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1] || '1', 10) - 1;
  if (Number.isNaN(year) || Number.isNaN(month)) return 0;
  return year * 12 + month;
}

export function formatDuration(startDate: string, endDate: string): string {
  const start = parseMonthValue(startDate);
  const end = parseMonthValue(endDate);
  const totalMonths = Math.max(1, end - start + 1);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0 && months > 0) {
    return `${years} yr${years > 1 ? 's' : ''} ${months} mo${months > 1 ? 's' : ''}`;
  }
  if (years > 0) {
    return `${years} yr${years > 1 ? 's' : ''}`;
  }
  return `${months} mo${months > 1 ? 's' : ''}`;
}

export function computeTotalExperienceYears(items: ExperienceItem[]): string {
  const visible = items.filter((i) => i.visible);
  if (visible.length === 0) return '0 yrs';
  const starts = visible.map((i) => parseMonthValue(i.startDate)).filter((n) => n > 0);
  const ends = visible.map((i) => parseMonthValue(i.endDate)).filter((n) => n > 0);
  if (starts.length === 0 || ends.length === 0) return '0 yrs';
  const spanMonths = Math.max(1, Math.max(...ends) - Math.min(...starts) + 1);
  const years = spanMonths / 12;
  const roundedHalf = Math.floor(years * 2) / 2;
  return `${roundedHalf % 1 === 0 ? roundedHalf.toFixed(0) : roundedHalf.toFixed(1)}+`;
}

export function getUniqueSectors(items: ExperienceItem[]): string[] {
  const set = new Set<string>();
  items.forEach((item) => {
    if (!item.visible) return;
    item.sectors.forEach((s) => set.add(s));
  });
  return Array.from(set).sort();
}

export function matchesLens(lenses: Exclude<RoleLens, 'all'>[], activeLens: RoleLens): boolean {
  if (activeLens === 'all') return true;
  return lenses.includes(activeLens);
}

export function matchesSearch(item: ExperienceItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    item.title,
    item.company,
    item.summary,
    item.dateLabel,
    ...item.highlights,
    ...item.sectors,
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(q);
}

/** Generate clean ATS-friendly Markdown version of the CV respecting visibility & active lens */
export function generateMarkdownCV(data: CVData, lens: RoleLens = 'all', filterOnly = false): string {
  const { profile } = data;
  const summary = profile.lensSummaries[lens] || profile.leadSummary;

  const lines: string[] = [];
  lines.push(`# ${profile.name}`);
  lines.push(`${profile.disciplines.join(' · ')}`);
  lines.push(
    `${profile.location} | ${profile.email} | ${profile.linkedinLabel} | ${profile.githubLabel}`
  );
  lines.push('');
  lines.push('## Summary');
  lines.push(summary);
  lines.push('');
  lines.push(profile.extendedBio);
  lines.push('');

  const exps = data.experience.filter(
    (e) => e.visible && (!filterOnly || matchesLens(e.lenses, lens))
  );
  if (exps.length > 0) {
    lines.push('## Professional Experience');
    exps.forEach((e) => {
      lines.push(`### ${e.title} — ${e.company}`);
      lines.push(`*${e.dateLabel} | ${e.sectors.join(', ')}*`);
      lines.push('');
      lines.push(e.summary);
      e.highlights.forEach((h) => lines.push(`- ${h}`));
      lines.push('');
    });
  }

  const edus = data.education.filter((e) => e.visible);
  if (edus.length > 0) {
    lines.push('## Education');
    edus.forEach((e) => {
      lines.push(`### ${e.degree} — ${e.institution}`);
      lines.push(`*${e.grade} | ${e.focus}*`);
      e.details.forEach((d) => lines.push(`- ${d}`));
      lines.push('');
    });
  }

  const comps = data.competencies.filter(
    (c) => c.visible && (!filterOnly || matchesLens(c.lenses, lens))
  );
  if (comps.length > 0) {
    lines.push('## Core Competencies');
    lines.push(comps.map((c) => c.name).join(' · '));
    lines.push('');
  }

  const skillGroups = data.skills.filter(
    (s) => s.visible && (!filterOnly || matchesLens(s.lenses, lens))
  );
  if (skillGroups.length > 0) {
    lines.push('## Technical Skills & Platforms');
    skillGroups.forEach((s) => {
      lines.push(`- **${s.category}:** ${s.items.join(', ')}`);
    });
    lines.push('');
  }

  const certs = data.certifications.filter(
    (c) => c.visible && (!filterOnly || matchesLens(c.lenses, lens))
  );
  if (certs.length > 0) {
    lines.push('## Licenses & Certifications');
    certs.forEach((c) => {
      lines.push(`- ${c.name} — ${c.issuer}`);
    });
    lines.push('');
  }

  const langs = data.languages.filter((l) => l.visible);
  if (langs.length > 0) {
    lines.push('## Languages');
    lines.push(langs.map((l) => `${l.language} (${l.proficiency})`).join(' · '));
    lines.push('');
  }

  return lines.join('\n');
}

export function generateIntroPitch(data: CVData, lens: RoleLens): string {
  const { profile } = data;
  const summary = profile.lensSummaries[lens] || profile.leadSummary;
  return `${profile.name} — ${profile.eyebrow} (${profile.location})\n\n${summary}\n\nContact: ${profile.email} | ${profile.linkedinUrl}`;
}

export function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function isValidCVData(raw: unknown): raw is CVData {
  if (!raw || typeof raw !== 'object') return false;
  const candidate = raw as Partial<CVData>;
  return (
    Boolean(candidate.profile && typeof candidate.profile.name === 'string') &&
    Array.isArray(candidate.experience) &&
    Array.isArray(candidate.education) &&
    Array.isArray(candidate.skills) &&
    Array.isArray(candidate.certifications)
  );
}
