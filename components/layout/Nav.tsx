'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { SITE } from '@/lib/site';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  // Highlight the section in view (home page only).
  useEffect(() => {
    if (!onHome) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((el) => observer.observe(el));
    const onScroll = () => {
      if (sections[0] && window.scrollY + window.innerHeight * 0.45 < sections[0].offsetTop) {
        setActive('');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [onHome]);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-rule nav-glass">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-sm" aria-label="Morteza Mogharrab, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mark.png" alt="" width={28} height={28} className="h-7 w-7" />
          <span className="type-heading text-[0.9375rem]">Morteza Mogharrab</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={href(l.id)}
              aria-current={active === l.id ? 'location' : undefined}
              className={`rounded-sm px-3 py-2 text-[0.9375rem] transition-colors ${
                active === l.id ? 'text-ink underline underline-offset-[0.4em] decoration-1' : 'text-graphite hover:text-ink'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a href={SITE.resume} className="btn btn-secondary ml-3 min-h-[2.375rem]" target="_blank" rel="noopener">
            Resume (PDF)
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-sm text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-rule bg-sheet md:hidden">
          <ul className="mx-auto max-w-page px-5 py-2">
            {LINKS.map((l) => (
              <li key={l.id} className="border-b border-rule last:border-b-0">
                <a href={href(l.id)} onClick={() => setOpen(false)} className="block py-3.5 text-lg">
                  {l.label}
                </a>
              </li>
            ))}
            <li className="py-4">
              <a href={SITE.resume} className="btn btn-primary w-full justify-center" target="_blank" rel="noopener">
                Resume (PDF)
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
