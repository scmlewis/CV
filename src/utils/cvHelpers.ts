import type { CVData } from '../types/cv';

/** Convert YYYY-MM or 'present' into month index for arithmetic */
export function parseMonthValue(ym: string): number {
  if (!ym || ym === 'present') {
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

/** Generate clean ATS-friendly Markdown version of the CV */
export function generateMarkdownCV(data: CVData): string {
  const { profile } = data;

  const lines: string[] = [];
  lines.push(`# ${profile.name}`);
  lines.push(`${profile.disciplines.join(' · ')}`);
  lines.push(
    `${profile.location} | ${profile.email} | ${profile.linkedinLabel} | ${profile.githubLabel}`
  );
  lines.push('');
  lines.push('## Summary');
  lines.push(profile.leadSummary);
  lines.push('');
  lines.push(profile.extendedBio);
  lines.push('');

  const exps = data.experience.filter((e) => e.visible);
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

  const comps = data.competencies.filter((c) => c.visible);
  if (comps.length > 0) {
    lines.push('## Core Competencies');
    lines.push(comps.map((c) => c.name).join(' · '));
    lines.push('');
  }

  const skillGroups = data.skills.filter((s) => s.visible);
  if (skillGroups.length > 0) {
    lines.push('## Technical Skills & Platforms');
    skillGroups.forEach((s) => {
      lines.push(`- **${s.category}:** ${s.items.join(', ')}`);
    });
    lines.push('');
  }

  const certs = data.certifications.filter((c) => c.visible);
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
