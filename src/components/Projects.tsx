import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Database, Eye, ScanFace, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectModal } from './ProjectModal';

function ProjectVisual({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'attendance-system':
      return (
        <div className="h-44 w-full bg-[#F2EFE8] border-b border-[#E2DDD2] p-5 flex items-center justify-between relative overflow-hidden">
          <div className="flex items-center gap-4 z-10">
            <div className="w-20 h-20 rounded-xl border-2 border-dashed border-[#4E5D52] bg-white/80 flex items-center justify-center relative">
              <ScanFace className="w-9 h-9 text-[#4E5D52]" />
              <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded bg-[#0F172A] text-[9px] font-mono text-white">
                CV
              </span>
            </div>
            <div className="space-y-1.5 font-mono text-[11px] text-[#334155]">
              <div className="px-2.5 py-1 rounded bg-white border border-[#E2DDD2]">
                status: face_verified
              </div>
              <div className="px-2.5 py-1 rounded bg-[#E9ECE9] border border-[#D4DCD5] text-[#3E4B41]">
                export: attendance.csv
              </div>
            </div>
          </div>
          <div className="hidden sm:flex flex-col gap-1.5 opacity-60">
            <span className="w-16 h-2 rounded bg-[#D5CFC2]" />
            <span className="w-12 h-2 rounded bg-[#D5CFC2]" />
            <span className="w-20 h-2 rounded bg-[#4E5D52]/40" />
          </div>
        </div>
      );

    case 'vision-transformer':
      return (
        <div className="h-44 w-full bg-[#131B2E] border-b border-[#E2DDD2] p-5 flex items-center justify-between relative overflow-hidden text-white">
          <div className="grid grid-cols-4 gap-1.5 z-10">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className={`w-5 h-5 rounded-sm border ${
                  i === 5 || i === 6 || i === 9 || i === 10
                    ? 'bg-[#4E5D52] border-[#8EA393]'
                    : 'bg-white/10 border-white/15'
                }`}
              />
            ))}
          </div>
          <div className="text-right space-y-1.5 z-10 font-mono">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] text-[#D4DCD5]">
              <Eye className="w-3.5 h-3.5" />
              <span>Multi-Head Attention</span>
            </div>
            <p className="text-[11px] text-slate-300">CIFAR-10 · Patch Embeddings</p>
          </div>
        </div>
      );

    case 'spatial-disaster-db':
      return (
        <div className="h-44 w-full bg-[#E9ECE9] border-b border-[#E2DDD2] p-5 flex items-center justify-between relative overflow-hidden">
          <div className="space-y-2 z-10 font-mono text-[11px]">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#D4DCD5] text-[#0F172A] shadow-sm">
              <Database className="w-3.5 h-3.5 text-[#4E5D52]" />
              <span>disasters (lat, lng, severity)</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/80 border border-[#D4DCD5] text-[#334155]">
              <span>→ rescue_teams.allocate()</span>
            </div>
          </div>
          <div className="hidden sm:grid grid-cols-3 gap-2 opacity-70">
            <span className="w-3 h-3 rounded-full bg-[#4E5D52]" />
            <span className="w-3 h-3 rounded-full bg-[#0F172A]" />
            <span className="w-3 h-3 rounded-full bg-[#4E5D52]/50" />
          </div>
        </div>
      );

    case 'inspectaugment-ai':
    default:
      return (
        <div className="h-44 w-full bg-[#EFECE6] border-b border-[#E2DDD2] p-5 flex items-center justify-between relative overflow-hidden">
          <div className="grid grid-cols-2 gap-2 z-10">
            {['crack', 'corrosion', 'dent', 'scratch'].map((defect) => (
              <div
                key={defect}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#E2DDD2] font-mono text-[11px] font-medium text-[#0F172A] flex items-center gap-1.5 shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#4E5D52]" />
                <span>{defect}</span>
              </div>
            ))}
          </div>
          <div className="hidden sm:flex flex-col items-end gap-1 font-mono text-[11px] text-[#4E5D52]">
            <Sparkles className="w-5 h-5" />
            <span>Synthetic Augmentation</span>
          </div>
        </div>
      );
  }
}

const FILTER_OPTIONS = [
  'All',
  'Computer Vision',
  'Deep Learning Research',
  'Database Systems',
  'AI & Computer Vision',
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-20 sm:py-24 bg-[#EAE4DC] border-t border-[#DED6CA]"
    >
      {/* Subtle sage curve accent */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hidden lg:block h-full w-full">
          <path
            d="M 1440 160 C 1330 270, 1280 420, 1440 580 Z"
            fill="#54675B"
            opacity="0.11"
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
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#54675B] mb-3">
                <span className="w-7 h-px bg-[#54675B]" />
                <span>Featured Projects</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#061428]">
                Selected engineering &amp;{' '}
                <span className="italic text-[#54675B] font-semibold">
                  research work.
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#4B5563] max-w-sm">
              Click any project card to inspect the problem addressed, architecture highlights, and technologies used.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {FILTER_OPTIONS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#061428] text-white shadow-sm'
                      : 'bg-[#FCFBF9] border border-[#DDD5C9] text-[#4B5563] hover:border-[#54675B] hover:text-[#061428]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl bg-[#FAF8F4] border border-[#E2DDD2] shadow-card overflow-hidden flex flex-col justify-between hover:border-[#4E5D52] hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <ProjectVisual projectId={project.id} />

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[#4E5D52]">
                        {project.number} · {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0F172A] group-hover:text-[#4E5D52] transition-colors">
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#3E4B41] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-[#6B7280] mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="pt-1">
                      <p className="text-xs font-semibold text-[#0F172A] mb-1.5">
                        Key Highlights:
                      </p>
                      <ul className="space-y-1">
                        {project.features.slice(0, 3).map((feat) => (
                          <li
                            key={feat}
                            className="text-xs text-[#4B5563] flex items-start gap-2"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#4E5D52] mt-1.5 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F3EFE7]/70 border-t border-[#E2DDD2] flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white border border-[#E2DDD2] font-mono text-[11px] font-medium text-[#0F172A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
