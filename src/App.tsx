/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_CV_DATA } from './data/defaultCv';
import type { SectionKey } from './types/cv';
import {
  generateMarkdownCV,
  triggerFileDownload,
} from './utils/cvHelpers';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactFooter, AboutSection, CertificationsSection, EducationSection, SkillsSection } from './components/CredentialsSections';
import { PrintResumeModal } from './components/PrintResumeModal';

const LEGACY_STORAGE_KEY = 'lewis-cv-data-v1';
const THEME_KEY = 'lewis-cv-theme';

export default function App() {
  const cvData = DEFAULT_CV_DATA;
  const [printOpen, setPrintOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  // Clear legacy browser-saved CV drafts so placeholder entries never reappear
  useEffect(() => {
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && printOpen) {
        setPrintOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [printOpen]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(cvData.profile.email).catch(() => {});
    setEmailCopied(true);
    showToast('Email address copied to clipboard.');
    window.setTimeout(() => setEmailCopied(false), 2000);
  };

  const handleExportMarkdown = () => {
    const md = generateMarkdownCV(cvData, 'all', false);
    triggerFileDownload('lewis-so-cv.md', md, 'text/markdown;charset=utf-8');
    showToast('Downloaded Markdown CV.');
  };

  const companies = useMemo(
    () =>
      cvData.experience
        .filter((e) => e.visible)
        .map((e) => e.company),
    [cvData.experience]
  );

  const renderSection = (key: SectionKey) => {
    switch (key) {
      case 'about':
        return (
          <AboutSection
            key="about"
            profile={cvData.profile}
            competencies={cvData.competencies}
            languages={cvData.languages}
          />
        );
      case 'experience':
        return (
          <ExperienceSection
            key="experience"
            experience={cvData.experience}
          />
        );
      case 'education':
        return (
          <EducationSection
            key="education"
            education={cvData.education}
          />
        );
      case 'skills':
        return (
          <SkillsSection
            key="skills"
            skills={cvData.skills}
          />
        );
      case 'certifications':
        return (
          <CertificationsSection
            key="certifications"
            certifications={cvData.certifications}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen editorial-canvas text-[#111211] dark:text-[#F2EFE9] transition-colors">
      <div className="no-print column-guides" aria-hidden="true">
        <div className="column-guides-inner">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="no-print paper-grain-overlay" aria-hidden="true" />

      <div id="app-main-shell" className="relative z-10">
        <Header
          name={cvData.profile.name}
          sections={cvData.sections}
          onOpenPrint={() => setPrintOpen(true)}
        />

        <main>
          <HeroSection
            profile={cvData.profile}
            companies={companies}
            onOpenPrint={() => setPrintOpen(true)}
            onExportMarkdown={handleExportMarkdown}
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />

          {cvData.sections
            .filter((section) => section.visible)
            .map((section) => renderSection(section.key))}
        </main>

        <ContactFooter
          profile={cvData.profile}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onOpenPrint={() => setPrintOpen(true)}
        />
      </div>

      <PrintResumeModal
        open={printOpen}
        data={cvData}
        activeLens="all"
        onClose={() => setPrintOpen(false)}
        onExportMarkdown={handleExportMarkdown}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-6 right-6 z-50 rounded-none bg-[#C83E25] dark:bg-[#E04F33] px-4 py-2.5 text-xs font-semibold text-[#F2EFE9] animate-fade-up"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
