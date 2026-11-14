'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLenis } from '@/components/layout/SmoothScroll';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const SECTIONS = ['about', 'projects', 'experience', 'contact'];

export function Nav() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lenis = useLenis();
  const router = useRouter();

  // Scroll listener for blur effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      // Back in the hero: no section is active.
      const first = document.getElementById(SECTIONS[0]);
      if (first && window.scrollY + window.innerHeight * 0.4 < first.offsetTop) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver for active section
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileOpen(false);
      // Release the menu's scroll lock now; its effect cleanup runs after this.
      lenis?.start();
      document.body.style.overflow = '';
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (!el) {
        // On a case-study page: go to the section on the home page.
        router.push(`/${href}`);
        return;
      }
      if (lenis) {
        // -56 accounts for the fixed header height so the heading
        // doesn't land hidden behind it.
        lenis.scrollTo(el, { offset: -56, duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [lenis, router]
  );

  // Mobile menu: close on Escape and stop the page scrolling underneath.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      lenis?.start();
      document.body.style.overflow = prev;
    };
  }, [mobileOpen, lenis]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-14 transition-all duration-300 ${
          isScrolled
            ? 'backdrop-blur-md backdrop-saturate-150 bg-[var(--bg-primary)]/80 border-b border-[var(--border-subtle)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-4xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-mono text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-150"
          >
            mm.
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = activeSection === href.replace('#', '');
              return (
                <button
                  key={label}
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => handleNavClick(href)}
                  className={`relative py-1 text-sm transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 right-0 h-px bg-[var(--accent)] origin-left transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
            <a
              href="/Morteza_Mogharrab_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
            >
              Resume ↓
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-40 pt-14 bg-[var(--bg-primary)]">
          <nav aria-label="Main" className="flex flex-col p-6 gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleNavClick(href)}
                className="text-left py-3 text-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 border-b border-[var(--border-subtle)]"
              >
                {label}
              </button>
            ))}
            <a
              href="/Morteza_Mogharrab_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 text-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
              onClick={() => setMobileOpen(false)}
            >
              Resume ↓
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
