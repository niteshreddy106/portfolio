import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-24 bg-[#F5EFE8] border-t border-[#DED6CA]"
    >
      {/* Matching sage curve accent on right */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="hidden lg:block h-full w-full">
          <path
            d="M 1440 0 L 1310 0 C 1220 200, 1140 390, 1020 600 L 1440 600 Z"
            fill="#54675B"
            opacity="0.16"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-[#FCFBF9] border border-[#E3DCD3] shadow-card p-7 sm:p-11"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
            {/* Left Column: Direct Contact */}
            <div className="lg:col-span-6 lg:pr-10 space-y-5">
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#55665B]">
                  Direct Contact
                </p>
                <h2 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#08172E] tracking-tight">
                  {PROFILE.fullNameFirst} {PROFILE.fullNameLast}
                </h2>
              </div>

              <div className="space-y-3 pt-1">
                {/* Email Row with Copy */}
                <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#F3EFE9] border border-[#E6DFD5]">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#55665B] shrink-0" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[#08172E] hover:text-[#55665B] transition-colors truncate"
                    >
                      {PROFILE.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FCFBF9] border border-[#DDD6CA] text-xs font-medium text-[#08172E] hover:border-[#55665B] hover:bg-white transition-colors shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#55665B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#4B5563]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#F3EFE9] border border-[#E6DFD5]">
                  <Phone className="w-4 h-4 text-[#55665B] shrink-0" />
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-medium text-[#08172E] hover:text-[#55665B] transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                {/* Location Row */}
                <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#F3EFE9] border border-[#E6DFD5]">
                  <MapPin className="w-4 h-4 text-[#55665B] shrink-0" />
                  <span className="text-sm text-[#4B5563]">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Quick Actions */}
            <div className="lg:col-span-6 lg:pl-10 lg:border-l lg:border-[#E3DCD3] space-y-5 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#E3DCD3]">
              <div className="space-y-3">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#55665B]">
                  Quick Actions
                </p>
                <p className="text-sm sm:text-[15px] text-[#4B5563] leading-relaxed">
                  If you are hiring a dedicated Computer Science fresher or intern
                  passionate about software development, AI, or computer vision, I
                  would be glad to connect and discuss how I can contribute to your
                  team.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                {/* Primary Email Me Button */}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#08172E] text-white text-sm font-semibold shadow-sm hover:bg-[#132645] transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Me</span>
                </a>

                {/* LinkedIn & GitHub Row */}
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FCFBF9] border border-[#08172E] text-[#08172E] text-sm font-medium hover:bg-[#F3EFE9] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FCFBF9] border border-[#DDD6CA] text-[#08172E] text-sm font-medium hover:border-[#55665B] hover:bg-[#F3EFE9] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </div>

                {/* Download Resume PDF Button */}
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#E7ECE8] border border-[#D3DDD5] text-[#2F3E34] text-sm font-medium hover:bg-[#DCE4DE] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
