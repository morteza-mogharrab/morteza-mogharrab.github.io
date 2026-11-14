import { SITE } from '@/lib/site';
import { Schematic } from '@/components/ui/Schematic';
import { Status, TitleBlock } from '@/components/ui/TitleBlock';

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-page px-5 pt-14 sm:px-8 sm:pt-20 lg:pt-24">
      <p className="text-[0.9375rem] text-graphite">
        Morteza (Mort) Mogharrab, software engineer and systems architect in Calgary
      </p>
      <h1
        id="hero-title"
        className="type-display mt-5 max-w-[21ch] text-[2.375rem] sm:text-[3.25rem] lg:text-[4.125rem]"
      >
        I build production AI systems for engineering and industrial operations.
      </h1>
      <p className="mt-6 max-w-prose text-lg leading-relaxed text-graphite sm:text-xl sm:leading-relaxed">
        Right now that is Entrek Engineering&apos;s platform, built from an empty repository: it reads
        scanned documents, drawings and vendor bids, answers questions from project records with
        citations, and runs the operations portal around it, on AWS.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-3">
        <a href="#work" className="btn btn-primary">
          View selected work
        </a>
        <a href={SITE.resume} className="btn btn-secondary" target="_blank" rel="noopener">
          Resume (PDF)
        </a>
        <a href={`mailto:${SITE.email}`} className="link ml-1 text-[0.9375rem]">
          {SITE.email}
        </a>
      </div>

      {/* Drawing sheet: schematic of the Entrek pipeline plus a title block. */}
      <div className="mt-14 border border-ink bg-sheet sm:mt-16">
        <div className="flex items-center justify-between border-b border-rule px-3 py-2 type-label">
          <span>How the platform at Entrek fits together</span>
          <a href="/projects/entrek" className="link text-quiet">
            Read the case study
          </a>
        </div>
        <div className="px-3 py-6 sm:px-6 sm:py-8">
          <Schematic />
        </div>
        <TitleBlock
          className="-mx-px -mb-px"
          fields={[
            { label: 'Engineer', value: 'Morteza Mogharrab' },
            { label: 'Discipline', value: 'Software and AI systems' },
            {
              label: 'Status',
              value: <Status tone="ok">Building at Entrek Engineering</Status>,
              wide: true,
            },
            { label: 'Education', value: 'MSc Computing Science, U of Alberta, 4.0 GPA', wide: true },
          ]}
        />
      </div>
    </section>
  );
}
