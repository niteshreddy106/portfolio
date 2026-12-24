import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden py-20 sm:py-24 bg-[#F5EFE8] border-t border-[#DED6CA]"
    >
      {/* Subtle sage curve accent */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className="hidden lg:block h-full w-full">
          <path
            d="M 1440 180 C 1290 290, 1210 390, 1120 500 L 1440 500 Z"
            fill="#54675B"
            opacity="0.12"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#54675B] mb-3">
              <span className="w-7 h-px bg-[#54675B]" />
              <span>Education</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#061428]">
              Academic{' '}
              <span className="italic text-[#54675B] font-semibold">timeline.</span>
            </h2>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-[#C8D1CA]">
            <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-[#54675B] border-4 border-[#F5EFE8]" />

            <div className="rounded-2xl bg-[#FCFBF9] border border-[#E6DFD5] shadow-card p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E2DDD2]">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#4E5D52]">
                    <GraduationCap className="w-4 h-4" />
                    <span>Undergraduate Degree</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#0F172A]">
                    {EDUCATION.degree}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-[#4B5563]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
                      <MapPin className="w-3.5 h-3.5 text-[#4E5D52]" />
                      {EDUCATION.institution}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#4E5D52]" />
                      {EDUCATION.period}
                    </span>
                  </div>
                </div>

                <div className="inline-flex flex-col items-start md:items-end px-4 py-2.5 rounded-xl bg-[#E9ECE9] border border-[#D4DCD5] shrink-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#3E4B41]">
                    Cumulative GPA
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#0F172A]">
                    {EDUCATION.cgpa}
                  </span>
                </div>
              </div>

              <ul className="pt-5 space-y-2.5">
                {EDUCATION.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4E5D52] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
