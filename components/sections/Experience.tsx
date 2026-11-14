import { SectionHeader } from '@/components/ui/SectionHeader';
import { Status } from '@/components/ui/TitleBlock';
import { TechList } from '@/components/ui/TechPill';
import { EXPERIENCE } from '@/lib/experience';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-page px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHeader id="experience-title" title="Experience" />
      <ol className="mt-4">
        {EXPERIENCE.map((job) => (
          <li
            key={job.id}
            className="grid gap-4 border-b border-rule py-10 last:border-b-0 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-12"
          >
            <div className="text-[0.9375rem] text-quiet">
              <p className="tabular text-ink">{job.period}</p>
              <p className="mt-1">{job.location}</p>
              <p className="mt-1">{job.type}</p>
              {job.isCurrent && (
                <p className="mt-3">
                  <Status tone="ok">Current role</Status>
                </p>
              )}
            </div>
            <article aria-labelledby={`job-${job.id}`}>
              <h3 id={`job-${job.id}`} className="type-heading text-xl sm:text-[1.375rem]">
                {job.title}
              </h3>
              <p className="mt-1 text-graphite">{job.company}</p>
              <p className="mt-4 max-w-prose text-graphite">{job.summary}</p>
              <ul className="mt-5 max-w-[46rem] space-y-3">
                {job.highlights.map((h) => (
                  <li key={h.label} className="grid grid-cols-[0.75rem_minmax(0,1fr)] gap-2 text-[0.9375rem] leading-relaxed text-graphite">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-2.5 bg-ink" />
                    <span>
                      <span className="font-semibold text-ink">{h.label}.</span> {h.text}
                    </span>
                  </li>
                ))}
              </ul>
              <TechList items={job.tags} label={`${job.company} technologies`} className="mt-6" />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
