import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Layers, Target, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F172A]/45 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#FAF8F4] border border-[#E2DDD2] shadow-window p-6 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2DDD2]">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#E9ECE9] text-[#3E4B41] border border-[#D4DCD5]">
                    Project {project.number}
                  </span>
                  <span className="font-mono text-xs text-[#6B7280]">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#0F172A]"
                >
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-[#4E5D52] mt-1">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white border border-[#E2DDD2] text-[#4B5563] hover:text-[#0F172A] hover:border-[#4E5D52] transition-colors shrink-0"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="py-6 space-y-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#6B7280] mb-2">
                  Overview
                </h4>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#EFECE6]/70 border border-[#E2DDD2]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] mb-1.5">
                  <Target className="w-4 h-4 text-[#4E5D52]" />
                  <span>Problem Addressed</span>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {project.problemAddressed}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] mb-3">
                  <Layers className="w-4 h-4 text-[#4E5D52]" />
                  <span>Key Features &amp; Implementation</span>
                </div>
                <ul className="space-y-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#334155]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#4E5D52] mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#6B7280] mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-white border border-[#E2DDD2] font-mono text-xs font-medium text-[#0F172A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
