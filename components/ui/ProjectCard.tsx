import Link from 'next/link';
import { STATUS_LABEL, type Outcome, type Project } from '@/lib/projects';
import { Status } from './TitleBlock';
import { TechList } from './TechPill';

const TONE = {
  'in-service': 'ok',
  'in-development': 'warn',
  completed: 'off',
  'open-source': 'off',
} as const;

export function Estimate() {
  return (
    <abbr title="Estimated, not measured" className="ml-1 text-[0.8125rem] font-normal text-warn no-underline">
      est.
    </abbr>
  );
}

function OutcomeTable({ outcomes, caption }: { outcomes: Outcome[]; caption: string }) {
  return (
    <dl aria-label={caption} className="border-t border-ink">
      {outcomes.map((o) => (
        <div key={o.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b border-rule py-3">
          <dt className="text-[0.9375rem] text-graphite">{o.label}</dt>
          <dd className="type-heading text-right text-lg tabular whitespace-nowrap">
            {o.value}
            {o.estimate && <Estimate />}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ProjectMeta({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[0.9375rem] text-quiet">
      <span>{project.kind}</span>
      <span className="tabular">{project.period}</span>
      <Status tone={TONE[project.status]}>{STATUS_LABEL[project.status]}</Status>
    </p>
  );
}

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <article aria-labelledby={`${project.id}-title`} className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
      <div>
        <ProjectMeta project={project} />
        <h3 id={`${project.id}-title`} className="type-heading mt-3 text-[1.75rem] sm:text-[2.25rem]">
          <Link href={project.href} className="hover:underline hover:decoration-1 hover:underline-offset-4">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 max-w-prose text-graphite">{project.summary}</p>
        <p className="mt-4 max-w-prose text-[0.9375rem] text-graphite">
          <span className="text-ink">My role:</span> {project.role}.
        </p>
        <TechList items={project.tags} label={`${project.title} technologies`} className="mt-6" />
        <div className="mt-8">
          <Link href={project.href} className="btn btn-primary">
            Read the case study
          </Link>
        </div>
      </div>
      <div>
        <OutcomeTable outcomes={project.outcomes} caption={`${project.title} outcomes`} />
        <p className="mt-3 text-[0.8125rem] leading-snug text-quiet">
          <span className="text-warn">est.</span> Estimated from typical task durations before and
          after each workflow moved onto the platform; not a controlled measurement.
        </p>
      </div>
    </article>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article
      aria-labelledby={`${project.id}-title`}
      className="grid gap-6 border-t border-rule py-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16"
    >
      <div>
        <ProjectMeta project={project} />
        <h3 id={`${project.id}-title`} className="type-heading mt-2 text-[1.375rem] sm:text-2xl">
          <Link href={project.href} className="hover:underline hover:decoration-1 hover:underline-offset-4">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-prose text-graphite">{project.summary}</p>
        <TechList items={project.tags} label={`${project.title} technologies`} className="mt-5" />
      </div>
      <div className="flex flex-col justify-between gap-6">
        <div>
          <OutcomeTable outcomes={project.outcomes} caption={`${project.title} outcomes`} />
          {project.outcomes.some((o) => o.estimate) && (
            <p className="mt-2 text-[0.8125rem] text-quiet">
              <span className="text-warn">est.</span> Manual baseline is an estimate.
            </p>
          )}
        </div>
        <p className="flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
          <Link href={project.href} className="link">
            Case study
          </Link>
          {project.repo && (
            <a href={project.repo} className="link" target="_blank" rel="noopener noreferrer">
              Source on GitHub
            </a>
          )}
          {project.confidential && <span className="text-quiet">Confidential, no source</span>}
        </p>
      </div>
    </article>
  );
}
