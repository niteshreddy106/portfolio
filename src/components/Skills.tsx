import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Database } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  'ai-concepts': BrainCircuit,
  database: Database,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-20 sm:py-24 bg-[#F5EFE8] border-t border-[#DED6CA]"
    >
      {/* Subtle sage curve accent */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="hidden lg:block h-full w-full">
          <path
            d="M 1440 0 L 1160 0 C 1245 100, 1340 190, 1440 250 Z"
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
              <span>Technical Skills</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#061428]">
              Core technologies &amp;{' '}
              <span className="italic text-[#54675B] font-semibold">foundations.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="p-7 rounded-2xl bg-[#FCFBF9] border border-[#E6DFD5] shadow-card flex flex-col justify-between hover:border-[#54675B]/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#E7ECE8] border border-[#D7E0D9] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#46554B]" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#061428]">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#4B5563] mb-6 leading-relaxed">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-1.5 rounded-xl bg-[#F3EFE9] border border-[#E6DFD5] text-sm font-medium text-[#061428]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
