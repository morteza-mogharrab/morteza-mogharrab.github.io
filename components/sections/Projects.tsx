import { SectionHeader } from '@/components/ui/SectionHeader';
import { FeaturedProject, ProjectRow } from '@/components/ui/ProjectCard';
import { FEATURED, PROJECTS } from '@/lib/projects';

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-page px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHeader
        id="work-title"
        title="Selected work"
        intro="One enterprise platform in service, two open-source AI projects you can run yourself, and the platform work that came before."
      />
      <div className="mt-12">
        <FeaturedProject project={FEATURED} />
      </div>
      <div className="mt-16">
        {PROJECTS.map((p) => (
          <ProjectRow key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
