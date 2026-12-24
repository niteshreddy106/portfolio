import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Cloud,
  Code2,
  Cpu,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  AREAS_OF_INTEREST,
  CERTIFICATIONS,
} from '../data/portfolio';

const INTEREST_ICONS: Record<string, typeof Code2> = {
  'Software Development': Code2,
  'Artificial Intelligence': Sparkles,
  'Machine Learning': Cpu,
  'Cloud Computing': Cloud,
};

const CERT_TINTS = [
  'bg-gradient-to-br from-[#F2F5F2] to-[#FCFBF9]',
  'bg-gradient-to-br from-[#F1F4F7] to-[#FCFBF9]',
  'bg-gradient-to-br from-[#F7F2EC] to-[#FCFBF9]',
];

export function Credentials() {
  return (
    <section
      id="credentials"
      className="py-20 sm:py-24 bg-[#EAE4DC] border-t border-[#DED6CA]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Certifications & Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#55665B] mb-3">
              <span className="w-7 h-px bg-[#55665B]" />
              <span>Certifications &amp; Achievements</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#08172E] tracking-tight leading-tight">
              Continuous learning &amp; hackathon participation.
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] mt-3 leading-relaxed">
              Verified coursework certifications and national-level hackathon
              involvement complementing academic study.
            </p>
          </div>

          {/* 3-Column Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.title}
                className="p-2 rounded-2xl bg-[#FCFBF9] border border-[#E6DFD5] shadow-card hover:border-[#55665B]/50 transition-colors"
              >
                <div
                  className={`p-5 rounded-xl h-full flex flex-col justify-between gap-7 ${
                    CERT_TINTS[idx % CERT_TINTS.length]
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/90 border border-[#E3DCD3] flex items-center justify-center shrink-0">
                      <BadgeCheck className="w-4 h-4 text-[#46554B]" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E3DCD3] font-mono text-[10px] font-medium tracking-wider uppercase text-[#4B5563]">
                      {cert.issuer}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg sm:text-[1.2rem] font-bold text-[#08172E] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#4B5563] mt-2 leading-relaxed">
                      {cert.tag}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Full-Width Dark Slate-Sage Achievement Banner */}
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.title}
              className="rounded-2xl bg-gradient-to-r from-[#5D6B60] via-[#434F46] to-[#323C35] p-6 sm:p-8 text-white shadow-card flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                <Trophy className="w-6 h-6 text-[#EAE4DC]" />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
                    <Award className="w-3.5 h-3.5" />
                    <span>Achievement</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/15 text-xs font-medium text-white/95">
                    {ach.role}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[1.7rem] font-bold text-white leading-tight">
                  {ach.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-3xl">
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Areas of Interest */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="pt-8 border-t border-[#E3DCD3]"
        >
          <div className="mb-10">
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#55665B] mb-3">
              <span className="w-7 h-px bg-[#55665B]" />
              <span>Areas of Interest</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#08172E] tracking-tight">
              Domains I am excited to build in.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AREAS_OF_INTEREST.map((area) => {
              const Icon = INTEREST_ICONS[area.title] ?? Code2;
              return (
                <div
                  key={area.title}
                  className="p-7 rounded-2xl bg-[#FCFBF9] border border-[#E6DFD5] shadow-card hover:border-[#55665B]/60 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E7ECE8] border border-[#D7E0D9] flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-[#46554B]" />
                  </div>
                  <h4 className="font-serif text-lg sm:text-[1.2rem] font-bold text-[#08172E] mb-2.5">
                    {area.title}
                  </h4>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
