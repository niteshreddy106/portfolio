import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Database,
  Download,
  Eye,
  Github,
  Layers,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { HERO_CODE_TABS, PROFILE } from '../data/portfolio';

export function Hero() {
  const [activeTabId, setActiveTabId] = useState(HERO_CODE_TABS[0].id);
  const currentTab =
    HERO_CODE_TABS.find((t) => t.id === activeTabId) ?? HERO_CODE_TABS[0];

  const getTabIcon = (id: string) => {
    switch (id) {
      case 'vit':
        return <Layers className="w-3.5 h-3.5" />;
      case 'opencv':
        return <Eye className="w-3.5 h-3.5" />;
      case 'mysql':
        return <Database className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-screen pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden flex items-center bg-[#F5EFE8] border-b border-[#DED6CA]"
    >
      {/* Solid Eucalyptus-Sage Sweeping Curve matching Reference Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="hidden md:block h-full w-full"
        >
          <path
            d="M 1295 0 L 1440 0 L 1440 900 L 760 900 C 960 760, 1085 520, 1140 270 C 1175 115, 1225 40, 1295 0 Z"
            fill="#54675B"
          />
        </svg>
        <svg
          viewBox="0 0 400 800"
          preserveAspectRatio="none"
          className="md:hidden h-full w-full opacity-90"
        >
          <path
            d="M 400 0 L 400 320 C 310 250, 265 130, 235 0 Z"
            fill="#54675B"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-6 space-y-6"
        >
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#E9ECE9]/90 border border-[#D4DCD5] text-xs font-medium text-[#3E4B41]">
            <span className="w-2 h-2 rounded-full bg-[#4E5D52] animate-pulse" />
            <span>{PROFILE.statusBadge}</span>
          </div>

          {/* Display Heading */}
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl xl:text-[3.65rem] font-bold tracking-tight leading-[1.08] text-[#08172E]">
              {PROFILE.fullNameFirst}
              <span className="block italic font-semibold text-[#55665B] mt-1">
                {PROFILE.fullNameLast}
              </span>
            </h1>
            <div className="w-12 h-[2px] bg-[#55665B] mt-5" />
          </div>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl font-medium text-[#1E293B] leading-snug">
            {PROFILE.title}
          </p>

          {/* Intro Paragraph */}
          <p className="text-base text-[#4B5563] leading-relaxed max-w-xl">
            {PROFILE.heroIntro}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F172A] text-white text-sm font-medium shadow-sm hover:bg-[#1E293B] transition-all hover:-translate-y-0.5"
            >
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FAF8F4] border border-[#E2DDD2] text-[#0F172A] text-sm font-medium shadow-sm hover:bg-white hover:border-[#4E5D52] transition-all hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4 text-[#4E5D52]" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EFECE6] border border-[#E2DDD2] text-[#0F172A] text-sm font-medium hover:bg-[#E7E2D8] transition-all hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4 text-[#4E5D52]" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Socials & Location */}
          <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-[#E5E0D5]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FCFBF9] border border-[#DDD7CB] text-xs font-medium text-[#0D1526] hover:border-[#56655C] hover:bg-white transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-[#4B5563]" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FCFBF9] border border-[#DDD7CB] text-xs font-medium text-[#0D1526] hover:border-[#56655C] hover:bg-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#4B5563]" />
              <span>LinkedIn</span>
            </a>

            <span className="hidden sm:inline-block h-4 w-px bg-[#D5CFC2] mx-1" />

            <span className="text-xs sm:text-sm text-[#4B5563]">
              {PROFILE.location}
            </span>
          </div>
        </motion.div>

        {/* Right Column: Interactive Developer Code Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
          className="lg:col-span-6 lg:pl-6 space-y-4"
        >
          <div className="rounded-2xl bg-[#FAF9F6] border border-[#DDD7CB] shadow-window overflow-hidden">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#EEEAE2] border-b border-[#DDD7CB]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E58A7B]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E8C170]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#7BB686]" />
              </div>

              <div className="flex items-center gap-1.5 font-mono text-xs text-[#4B5563]">
                <Terminal className="w-3.5 h-3.5 text-[#4E5D52]" />
                <span>{currentTab.filename}</span>
              </div>

              <span className="px-2.5 py-0.5 rounded-full bg-[#E9ECE9] border border-[#D4DCD5] font-mono text-[11px] text-[#3E4B41]">
                preview
              </span>
            </div>

            {/* Interactive Tabs */}
            <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 bg-[#F8F6F1] border-b border-[#E2DDD2]">
              {HERO_CODE_TABS.map((tab) => {
                const isActive = tab.id === currentTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-white text-[#0F172A] border border-[#E2DDD2] shadow-sm'
                        : 'text-[#6B7280] hover:text-[#0F172A] hover:bg-[#EFECE6]/70'
                    }`}
                  >
                    {getTabIcon(tab.id)}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Code Lines */}
            <div className="p-5 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto bg-[#FAF9F6] min-h-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  {currentTab.lines.map((line) => (
                    <div key={line.num} className="flex items-start gap-4 min-w-max">
                      <span className="select-none text-[#9CA3AF] w-5 text-right shrink-0">
                        {line.num}
                      </span>
                      <span
                        className={
                          line.highlight === 'comment'
                            ? 'text-[#6B7280] italic'
                            : line.highlight === 'keyword'
                            ? 'text-[#061428] font-semibold'
                            : line.highlight === 'def'
                            ? 'text-[#46554B] font-semibold'
                            : 'text-[#334155]'
                        }
                      >
                        {line.text || '\u00A0'}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Window Footer */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#EEEAE2] border-t border-[#DDD7CB] font-mono text-[11px] text-[#6B7280]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4E5D52]" />
                <span>{currentTab.footerLeft}</span>
              </div>
              <span>UTF-8</span>
            </div>
          </div>

          {/* Floating Status Card */}
          <div className="rounded-2xl bg-[#FAF8F4] border border-[#E2DDD2] shadow-card px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-widest uppercase text-[#6B7280]">
                Currently Exploring
              </p>
              <p className="text-sm font-medium text-[#0F172A] mt-0.5">
                {PROFILE.exploring}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-1 rounded-md bg-[#EFECE6] border border-[#E2DDD2] font-mono text-xs font-medium text-[#3E4B41]">
                {PROFILE.universityShort}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#EFECE6] border border-[#E2DDD2] font-mono text-xs font-medium text-[#3E4B41]">
                {PROFILE.gradYearShort}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
