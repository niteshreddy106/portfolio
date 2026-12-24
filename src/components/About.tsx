import { motion } from 'framer-motion';
import { Award, Cpu, Database, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const HIGHLIGHTS = [
  {
    icon: Cpu,
    label: 'Vision Transformer Research',
    detail: 'Faculty-guided research on CIFAR-10 image classification at SRM University-AP.',
  },
  {
    icon: Database,
    label: 'Software & Database Systems',
    detail: 'Hands-on experience across Python, C++, Java, OpenCV, and MySQL 8.0.',
  },
  {
    icon: Award,
    label: 'Smart India Hackathon',
    detail: 'Participant collaborating on practical, team-built engineering solutions.',
  },
  {
    icon: GraduationCap,
    label: 'B.Tech CSE (2024–2028)',
    detail: 'Building a strong foundation in algorithms, ML, deep learning, and DBMS.',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 sm:py-24 bg-[#EAE4DC] border-t border-[#DED6CA]"
    >
      {/* Subtle sage curve accent */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="hidden lg:block h-full w-full">
          <path
            d="M 1440 310 C 1320 400, 1230 500, 1140 600 L 1440 600 Z"
            fill="#54675B"
            opacity="0.14"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Heading & Summary */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#54675B]">
              <span className="w-7 h-px bg-[#54675B]" />
              <span>About Me</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#061428] leading-tight">
              Engineering practical software &amp;{' '}
              <span className="italic text-[#54675B] font-semibold">
                intelligent vision systems.
              </span>
            </h2>

            <p className="text-base sm:text-[17px] text-[#4B5563] leading-relaxed">
              {PROFILE.aboutSummary}
            </p>
          </div>

          {/* Right Highlight Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="p-6 rounded-2xl bg-[#FCFBF9] border border-[#E6DFD5] shadow-card hover:border-[#54675B]/60 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E7ECE8] border border-[#D7E0D9] flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4 text-[#46554B]" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#061428] mb-1.5">
                    {item.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {item.detail}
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
