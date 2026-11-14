'use client';

import { useState } from 'react';
import { SITE } from '@/lib/site';

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard can be blocked; the mailto link still works.
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-page px-5 py-24 sm:px-8 sm:py-32">
      <div className="border-t-2 border-ink pt-5">
        <h2 id="contact-title" className="type-display max-w-[24ch] text-[2rem] sm:text-[2.75rem]">
          If a workflow is costing your team days, I&apos;d like to hear about it.
        </h2>
        <p className="mt-5 max-w-prose text-graphite">
          I&apos;m based in Calgary and always open to conversations about hard problems, contract
          work, or what comes next — especially with engineering firms, environmental consultancies
          and industrial operators in Alberta.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <p className="type-label">Email</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a href={`mailto:${SITE.email}`} className="link type-heading break-all text-2xl sm:text-[1.75rem]">
                {SITE.email}
              </a>
              <button type="button" onClick={copyEmail} className="btn btn-secondary min-h-[2.375rem] text-sm">
                {copied ? 'Copied' : 'Copy address'}
              </button>
              <span role="status" className="sr-only">
                {copied ? 'Email address copied' : ''}
              </span>
            </div>
          </div>
          <ul className="border-t border-ink text-[0.9375rem]">
            <li className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
              <span className="text-quiet">Resume</span>
              <a href={SITE.resume} className="link" target="_blank" rel="noopener">
                Download PDF
              </a>
            </li>
            <li className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
              <span className="text-quiet">LinkedIn</span>
              <a href={SITE.linkedin} className="link" target="_blank" rel="noopener noreferrer">
                in/morteza-mogharrab
              </a>
            </li>
            <li className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
              <span className="text-quiet">GitHub</span>
              <a href={SITE.github} className="link" target="_blank" rel="noopener noreferrer">
                morteza-mogharrab
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
