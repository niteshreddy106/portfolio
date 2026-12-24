import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min((window.scrollY / docHeight) * 100, 100) : 0);

      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5EFE8]/92 backdrop-blur-md border-b border-[#DED6CA]/90 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      {/* Subtle scroll progress bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] bg-[#54675B] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Back to top"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FAF8F4] border border-[#E2DDD2] font-mono text-xs font-semibold text-[#0F172A] shadow-sm group-hover:border-[#4E5D52] transition-colors">
            {PROFILE.initials}
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight text-[#0F172A]">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Desktop Floating Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#FAF8F4]/90 backdrop-blur-md border border-[#E2DDD2] shadow-sm"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : 'text-[#4B5563] hover:text-[#0F172A] hover:bg-[#EFECE6]/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FAF8F4] border border-[#E2DDD2] text-sm font-medium text-[#0F172A] shadow-sm hover:border-[#4E5D52] hover:bg-white transition-all"
          >
            <Download className="w-4 h-4 text-[#4E5D52]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E2DDD2] text-[#0F172A] hover:bg-white transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden mt-2 mx-5 p-3 rounded-2xl bg-[#FAF8F4] border border-[#E2DDD2] shadow-window">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleNavClick}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#4B5563] hover:text-[#0F172A] hover:bg-[#EFECE6]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
