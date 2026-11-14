import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TechPill } from '@/components/ui/TechPill';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from '@/lib/experience';

function Meta({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-1.5">
      {items.map((item, i) => (
        <span key={item} className="flex items-center gap-x-2">
          {i > 0 && (
            <span aria-hidden="true" className="text-xs text-[var(--text-muted)]">
              ·
            </span>
          )}
          <span
            className={`text-xs text-[var(--text-tertiary)] ${i === 0 ? 'font-medium' : ''}`}
          >
            {item}
          </span>
        </span>
      ))}
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn>
          <SectionHeader number="03" label="Experience" headline="Work history" />
          <p className="text-[var(--text-secondary)] text-base mt-4 mb-12">
            Production systems from social-platform scale to industrial AI — full-stack
            scope, accountable for outcomes.
          </p>
        </FadeIn>

        {/* Experience timeline */}
        <div className="relative ml-4">
          {/* Vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 border-l border-[var(--border-subtle)]"
          />
          <ol>

          {EXPERIENCE.map((entry, i) => (
            <li key={entry.id}>
              <FadeIn delay={i * 0.06}>
                <article className="relative pl-8 pb-12">
                  {/* Dot — current role uses the signal-blue accent, like a status light */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[var(--bg-primary)] ${
                      entry.isCurrent
                        ? 'bg-[var(--accent)] animate-pulse-slow'
                        : 'bg-[var(--border-strong)]'
                    }`}
                  />
                  <Meta items={[entry.company, entry.type, entry.period, entry.location]} />
                  <h3 className="text-base font-medium text-[var(--text-primary)] mb-2">
                    {entry.title}
                  </h3>
                  <p className="text-sm italic text-[var(--text-tertiary)] leading-relaxed mb-3">
                    {entry.summary}
                  </p>
                  <ul className="space-y-2">
                    {entry.highlights.map((h) => (
                      <li
                        key={h.label}
                        className="text-sm text-[var(--text-secondary)] leading-relaxed flex gap-2"
                      >
                        <span aria-hidden="true" className="text-[var(--text-muted)] flex-shrink-0">
                          —
                        </span>
                        <span>
                          <span className="font-medium text-[var(--text-primary)]">
                            {h.label}:
                          </span>{' '}
                          {h.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {entry.tags.map((tag) => (
                      <TechPill key={tag} label={tag} />
                    ))}
                  </div>
                </article>
              </FadeIn>
            </li>
          ))}
          </ol>
        </div>

        {/* Education & certifications */}
        <FadeIn delay={0.1}>
          <div className="mt-4">
            <h3 className="font-mono text-xs tracking-widest uppercase text-[var(--text-tertiary)] mb-8">
              Education &amp; Certifications
            </h3>
            <div className="relative ml-4">
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 border-l border-[var(--border-subtle)]"
              />
              <ul>
              {EDUCATION.map((edu) => (
                <li key={edu.school + edu.degree} className="relative pl-8 pb-8">
                  <div
                    aria-hidden="true"
                    className="absolute -left-[4px] top-1.5 w-2 h-2 rounded-full bg-[var(--border-strong)] border-2 border-[var(--bg-primary)]"
                  />
                  <Meta items={[edu.school, edu.period, `GPA ${edu.gpa}`]} />
                  <p className="text-sm font-medium text-[var(--text-primary)] mb-1">
                    {edu.degree}
                    <span className="font-normal text-[var(--text-secondary)]">
                      {' '}
                      — {edu.specialization}
                    </span>
                  </p>
                  {edu.award && (
                    <p className="text-xs text-[var(--text-tertiary)]">{edu.award}</p>
                  )}
                </li>
              ))}
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.name} className="relative pl-8 pb-8">
                  <div
                    aria-hidden="true"
                    className="absolute -left-[4px] top-1.5 w-2 h-2 rounded-full bg-[var(--border-strong)] border-2 border-[var(--bg-primary)]"
                  />
                  <Meta items={[cert.issuer, `Issued ${cert.issued}`]} />
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {cert.name}
                    <span className="font-normal text-[var(--text-secondary)]">
                      {' '}
                      — Certification
                    </span>
                  </p>
                </li>
              ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
