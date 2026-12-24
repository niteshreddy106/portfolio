import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#D8CFC3] bg-[#E4DDD3] py-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#FAF8F4] border border-[#E2DDD2] font-mono text-xs font-semibold text-[#0F172A]">
            {PROFILE.initials}
          </span>
          <p className="text-xs sm:text-sm text-[#4B5563]">
            © {new Date().getFullYear()} {PROFILE.fullNameFirst}{' '}
            {PROFILE.fullNameLast}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E2DDD2] text-xs font-medium text-[#0F172A] hover:border-[#4E5D52] hover:bg-white transition-colors"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#4E5D52]" />
        </button>
      </div>
    </footer>
  );
}
