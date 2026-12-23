import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  CVData,
  CertificationItem,
  ExperienceItem,
  RoleLens,
} from '../types/cv';
import { ROLE_LENSES } from '../data/defaultCv';
import { isValidCVData } from '../utils/cvHelpers';

interface CvEditorDrawerProps {
  open: boolean;
  data: CVData;
  onChange: (next: CVData) => void;
  onClose: () => void;
  onReset: () => void;
  onExportJson: () => void;
}

type EditorTab = 'profile' | 'experience' | 'credentials' | 'layout';

const LENS_KEYS: Exclude<RoleLens, 'all'>[] = [
  'insights',
  'analytics',
  'research',
  'finance',
];

export function CvEditorDrawer({
  open,
  data,
  onChange,
  onClose,
  onReset,
  onExportJson,
}: CvEditorDrawerProps) {
  const [tab, setTab] = useState<EditorTab>('profile');
  const [confirmReset, setConfirmReset] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const updateProfile = (patch: Partial<CVData['profile']>) => {
    onChange({ ...data, profile: { ...data.profile, ...patch } });
  };

  const updateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    onChange({
      ...data,
      experience: data.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    });
  };

  const moveExperience = (index: number, dir: -1 | 1) => {
    const next = [...data.experience];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange({ ...data, experience: next });
  };

  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      title: 'New Role Title',
      company: 'Organization Name',
      startDate: '2025-07',
      endDate: 'present',
      dateLabel: 'Jul 2025 – Present',
      location: data.profile.location,
      summary: 'Brief overview of mandate, team scope, and business outcomes.',
      highlights: ['Key quantified outcome or leadership contribution.'],
      sectors: ['Customer Insights'],
      lenses: ['insights'],
      visible: true,
    };
    onChange({ ...data, experience: [newItem, ...data.experience] });
  };

  const deleteExperience = (id: string) => {
    onChange({
      ...data,
      experience: data.experience.filter((e) => e.id !== id),
    });
  };

  const moveSection = (index: number, dir: -1 | 1) => {
    const next = [...data.sections];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange({ ...data, sections: next });
  };

  const handleImportFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!isValidCVData(parsed)) {
          setImportStatus('Invalid CV JSON format. Missing required sections.');
          return;
        }
        onChange(parsed);
        setImportStatus('CV imported and saved to your browser.');
      } catch {
        setImportStatus('Could not parse JSON file. Please check file contents.');
      }
    };
    reader.readAsText(file);
  };

  const handleAvatarUpload = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      setImportStatus('Please choose a portrait image smaller than 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateProfile({ avatarDataUrl: String(reader.result) });
    };
    reader.readAsDataURL(file);
  };

  const addCertification = () => {
    const cert: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: 'New Certification',
      issuer: 'Issuing Organization',
      credentialGroup: 'analytics',
      lenses: ['analytics'],
      visible: true,
    };
    onChange({ ...data, certifications: [cert, ...data.certifications] });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit CV content"
      className="no-print fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-2xl flex-col bg-[#F4F1EA] dark:bg-[#141513] border-l-2 border-[#111211] dark:border-[#F2EFE9]/25 animate-slide-in-right">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#111211]/15 dark:border-[#F2EFE9]/15 px-6 py-4">
          <div>
            <h2 className="font-display-grotesk text-xl font-bold tracking-[-0.02em] text-[#111211] dark:text-[#F2EFE9]">
              CV Studio
            </h2>
            <p className="text-xs text-[#6E6A61] dark:text-[#8C877C]">
              Changes save automatically in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Editor Tabs */}
        <div className="flex items-center gap-1 border-b border-slate-200 dark:border-slate-800 px-6 py-2.5 overflow-x-auto">
          {(
            [
              ['profile', 'Profile'],
              ['experience', 'Experience'],
              ['credentials', 'Skills & Credentials'],
              ['layout', 'Layout & Backup'],
            ] as [EditorTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setImportStatus(null);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                tab === id
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {tab === 'profile' && (
            <div className="space-y-5">
              {/* Optional Portrait Upload */}
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Hero Photo / Headshot
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Currently using {data.profile.avatarDataUrl ? 'your uploaded portrait' : 'the Hong Kong editorial photo'}.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleAvatarUpload(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    className="rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Upload Photo
                  </button>
                  {data.profile.avatarDataUrl && (
                    <button
                      type="button"
                      onClick={() => updateProfile({ avatarDataUrl: null })}
                      className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-red-600 cursor-pointer"
                    >
                      Use Default
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full Name">
                  <input
                    type="text"
                    value={data.profile.name}
                    onChange={(e) => updateProfile({ name: e.target.value })}
                    className={inputCls}
                  />
                </Field>
                <Field label="Role Eyebrow">
                  <input
                    type="text"
                    value={data.profile.eyebrow}
                    onChange={(e) => updateProfile({ eyebrow: e.target.value })}
                    className={inputCls}
                  />
                </Field>
                <Field label="Location">
                  <input
                    type="text"
                    value={data.profile.location}
                    onChange={(e) => updateProfile({ location: e.target.value })}
                    className={inputCls}
                  />
                </Field>
                <Field label="Availability Line">
                  <input
                    type="text"
                    value={data.profile.availability}
                    onChange={(e) => updateProfile({ availability: e.target.value })}
                    className={inputCls}
                  />
                </Field>
                <Field label="Email">
                  <input
                    type="email"
                    value={data.profile.email}
                    onChange={(e) => updateProfile({ email: e.target.value })}
                    className={inputCls}
                  />
                </Field>
                <Field label="LinkedIn URL">
                  <input
                    type="url"
                    value={data.profile.linkedinUrl}
                    onChange={(e) => updateProfile({ linkedinUrl: e.target.value })}
                    className={inputCls}
                  />
                </Field>
              </div>

              <Field label="Disciplines (comma-separated)">
                <input
                  type="text"
                  value={data.profile.disciplines.join(', ')}
                  onChange={(e) =>
                    updateProfile({
                      disciplines: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className={inputCls}
                />
              </Field>

              <Field label="Primary Lead Summary">
                <textarea
                  rows={3}
                  value={data.profile.leadSummary}
                  onChange={(e) =>
                    updateProfile({
                      leadSummary: e.target.value,
                      lensSummaries: {
                        ...data.profile.lensSummaries,
                        all: e.target.value,
                      },
                    })
                  }
                  className={inputCls}
                />
              </Field>

              <Field label="Extended Bio (About Section)">
                <textarea
                  rows={3}
                  value={data.profile.extendedBio}
                  onChange={(e) => updateProfile({ extendedBio: e.target.value })}
                  className={inputCls}
                />
              </Field>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-4">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Tailored Focus Lens Summaries
                </p>
                {ROLE_LENSES.filter((l) => l.id !== 'all').map((lens) => (
                  <Field key={lens.id} label={lens.label}>
                    <textarea
                      rows={2}
                      value={data.profile.lensSummaries[lens.id]}
                      onChange={(e) =>
                        updateProfile({
                          lensSummaries: {
                            ...data.profile.lensSummaries,
                            [lens.id]: e.target.value,
                          },
                        })
                      }
                      className={inputCls}
                    />
                  </Field>
                ))}
              </div>
            </div>
          )}

          {tab === 'experience' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Hide, reorder, add, or tailor roles for specific applications.
                </p>
                <button
                  type="button"
                  onClick={addExperience}
                  className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 dark:bg-slate-100 px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-900 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Role</span>
                </button>
              </div>

              {data.experience.map((item, idx) => (
                <div
                  key={item.id}
                  className={`rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3 ${
                    item.visible ? 'bg-white dark:bg-[#111827]' : 'bg-slate-50 dark:bg-slate-900/50 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                      {item.company} — {item.title}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveExperience(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move up"
                        className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveExperience(idx, 1)}
                        disabled={idx === data.experience.length - 1}
                        aria-label="Move down"
                        className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateExperience(item.id, { visible: !item.visible })}
                        aria-label={item.visible ? 'Hide role' : 'Show role'}
                        className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                      >
                        {item.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteExperience(item.id)}
                        aria-label="Delete role"
                        className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Job Title">
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => updateExperience(item.id, { title: e.target.value })}
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Company">
                      <input
                        type="text"
                        value={item.company}
                        onChange={(e) => updateExperience(item.id, { company: e.target.value })}
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Display Dates">
                      <input
                        type="text"
                        value={item.dateLabel}
                        onChange={(e) => updateExperience(item.id, { dateLabel: e.target.value })}
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Sectors (comma-separated)">
                      <input
                        type="text"
                        value={item.sectors.join(', ')}
                        onChange={(e) =>
                          updateExperience(item.id, {
                            sectors: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputCls}
                      />
                    </Field>
                  </div>

                  <Field label="Role Summary">
                    <textarea
                      rows={2}
                      value={item.summary}
                      onChange={(e) => updateExperience(item.id, { summary: e.target.value })}
                      className={inputCls}
                    />
                  </Field>

                  <Field label="Key Outcomes (one per line)">
                    <textarea
                      rows={3}
                      value={item.highlights.join('\n')}
                      onChange={(e) =>
                        updateExperience(item.id, {
                          highlights: e.target.value.split('\n').filter((l) => l.trim().length > 0),
                        })
                      }
                      className={inputCls}
                    />
                  </Field>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[11px] font-medium text-slate-500">Focus lenses:</span>
                    {LENS_KEYS.map((lk) => {
                      const active = item.lenses.includes(lk);
                      return (
                        <button
                          key={lk}
                          type="button"
                          onClick={() => {
                            const nextLenses = active
                              ? item.lenses.filter((x) => x !== lk)
                              : [...item.lenses, lk];
                            updateExperience(item.id, { lenses: nextLenses });
                          }}
                          className={`rounded-none px-2 py-0.5 text-[11px] font-medium capitalize border cursor-pointer transition-colors ${
                            active
                              ? 'border-[#C83E25] dark:border-[#E04F33] bg-[#E04F33]/15 text-[#C83E25] dark:text-[#E04F33]'
                              : 'border-[#111211]/20 dark:border-[#F2EFE9]/20 text-[#6E6A61] dark:text-[#8C877C]'
                          }`}
                        >
                          {lk}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'credentials' && (
            <div className="space-y-8">
              {/* Skills */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Skill Categories
                </h3>
                {data.skills.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={group.category}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            skills: data.skills.map((s) =>
                              s.id === group.id ? { ...s, category: e.target.value } : s
                            ),
                          })
                        }
                        className="text-xs font-semibold text-slate-900 dark:text-slate-100 bg-transparent focus:outline-none flex-1"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            skills: data.skills.map((s) =>
                              s.id === group.id ? { ...s, visible: !s.visible } : s
                            ),
                          })
                        }
                        className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                      >
                        {group.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                    <input
                      type="text"
                      value={group.items.join(', ')}
                      onChange={(e) =>
                        onChange({
                          ...data,
                          skills: data.skills.map((s) =>
                            s.id === group.id
                              ? {
                                  ...s,
                                  items: e.target.value
                                    .split(',')
                                    .map((x) => x.trim())
                                    .filter(Boolean),
                                }
                              : s
                          ),
                        })
                      }
                      className={inputCls}
                      placeholder="Comma-separated tools"
                    />
                  </div>
                ))}
              </div>

              {/* Core Competencies */}
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Core Competencies (comma-separated)
                </h3>
                <textarea
                  rows={3}
                  value={data.competencies.map((c) => c.name).join(', ')}
                  onChange={(e) => {
                    const names = e.target.value
                      .split(',')
                      .map((x) => x.trim())
                      .filter(Boolean);
                    onChange({
                      ...data,
                      competencies: names.map((name, idx) => {
                        const existing = data.competencies.find((c) => c.name === name);
                        return (
                          existing || {
                            id: `cmp-custom-${idx}`,
                            name,
                            lenses: ['insights', 'analytics', 'research', 'finance'],
                            visible: true,
                          }
                        );
                      }),
                    });
                  }}
                  className={inputCls}
                />
              </div>

              {/* Certifications */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Licenses &amp; Certifications
                  </h3>
                  <button
                    type="button"
                    onClick={addCertification}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add</span>
                  </button>
                </div>
                {data.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-start gap-2 rounded-lg border border-slate-200 dark:border-slate-800 p-3"
                  >
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={cert.name}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            certifications: data.certifications.map((c) =>
                              c.id === cert.id ? { ...c, name: e.target.value } : c
                            ),
                          })
                        }
                        className={inputCls}
                      />
                      <input
                        type="text"
                        value={cert.issuer}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            certifications: data.certifications.map((c) =>
                              c.id === cert.id ? { ...c, issuer: e.target.value } : c
                            ),
                          })
                        }
                        className={inputCls}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          certifications: data.certifications.map((c) =>
                            c.id === cert.id ? { ...c, visible: !c.visible } : c
                          ),
                        })
                      }
                      className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                      aria-label={cert.visible ? 'Hide certification' : 'Show certification'}
                    >
                      {cert.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          certifications: data.certifications.filter((c) => c.id !== cert.id),
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                      aria-label="Delete certification"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'layout' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Section Order &amp; Visibility
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Reorder main CV chapters or hide sections you do not need right now.
                </p>
                <div className="mt-3 divide-y divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800">
                  {data.sections.map((section, idx) => (
                    <div
                      key={section.key}
                      className="flex items-center justify-between px-4 py-3 text-sm"
                    >
                      <span
                        className={`font-medium ${
                          section.visible
                            ? 'text-slate-900 dark:text-slate-100'
                            : 'text-slate-400 line-through'
                        }`}
                      >
                        {section.label}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveSection(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move section up"
                          className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveSection(idx, 1)}
                          disabled={idx === data.sections.length - 1}
                          aria-label="Move section down"
                          className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onChange({
                              ...data,
                              sections: data.sections.map((s) =>
                                s.key === section.key ? { ...s, visible: !s.visible } : s
                              ),
                            })
                          }
                          aria-label={section.visible ? 'Hide section' : 'Show section'}
                          className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                        >
                          {section.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Portable Backup (JSON)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Export your customized CV to keep different role variants, or re-import a saved JSON file anytime.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onExportJson}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download JSON Backup</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={(e) => handleImportFile(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Import JSON File</span>
                  </button>
                </div>
                {importStatus && (
                  <p className="text-xs font-medium text-[#C83E25] dark:text-[#E04F33]">
                    {importStatus}
                  </p>
                )}
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Reset to Original CV
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Restores all default content, order, and visibility settings from the original profile.
                </p>
                <div className="mt-3 flex items-center gap-3">
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-red-200 dark:border-red-900/60 px-3.5 py-2 text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset CV</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          onReset();
                          setConfirmReset(false);
                          setImportStatus('Restored default CV data.');
                        }}
                        className="rounded-md bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                      >
                        Confirm Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="rounded-md px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="flex items-center justify-end border-t border-[#111211]/15 dark:border-[#F2EFE9]/15 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-none bg-[#C83E25] dark:bg-[#E04F33] px-5 py-2 text-xs font-semibold text-[#F2EFE9] hover:bg-[#A6311C] dark:hover:bg-[#F05E41] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  'w-full rounded-none border border-[#111211]/25 dark:border-[#F2EFE9]/20 bg-white dark:bg-[#111211] px-3 py-2 text-xs text-[#111211] dark:text-[#F2EFE9] placeholder:text-[#8C877C] focus:border-[#C83E25] dark:focus:border-[#E04F33] focus:outline-none';

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
        {label}
      </span>
      {children}
    </label>
  );
}
