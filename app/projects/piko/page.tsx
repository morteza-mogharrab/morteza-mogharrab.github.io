import type { Metadata } from 'next';
import {
  CaseLayout,
  CaseSection,
  DataTable,
  Diagram,
  Points,
  SubHeading,
} from '@/components/ui/CaseStudy';
import { Status } from '@/components/ui/TitleBlock';
import { Estimate } from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/lib/projects';

const PROJECT = PROJECTS.find((p) => p.id === 'piko')!;

const DESCRIPTION =
  'Case study: admin, analytics and cross-platform mobile work on a social platform that reached 1,000+ daily active users — dashboards over 15+ data sources, JWT and role-based access, moderation and a shared React Native component library.';

export const metadata: Metadata = {
  title: 'Piko Digital platform',
  description: DESCRIPTION,
  alternates: { canonical: '/projects/piko' },
  openGraph: {
    title: 'Piko Digital platform — Morteza Mogharrab',
    description: DESCRIPTION,
    url: '/projects/piko',
    type: 'article',
    images: ['/og-image.png'],
  },
};

const TOC = [
  { id: 'overview', title: 'Overview' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'admin', title: 'Admin platform and analytics' },
  { id: 'access', title: 'Authentication and access' },
  { id: 'moderation', title: 'Users and moderation' },
  { id: 'mobile', title: 'Cross-platform app' },
  { id: 'team', title: 'Team and process' },
  { id: 'results', title: 'Results' },
];

const RESULTS = [
  { metric: 'Platform scale', result: '1,000+ daily active users' },
  { metric: 'Analytics', result: '15+ data sources in one set of dashboards' },
  { metric: 'Admin processing time', result: <>~60% less, through automated role-based workflows<Estimate /></> },
  { metric: 'Development speed', result: <>~40% faster, through a 50+ component library<Estimate /></> },
  { metric: 'Moderation review cycles', result: <>~50% faster<Estimate /></> },
  { metric: 'Developer onboarding', result: <>~40% faster, through 20+ technical SOPs<Estimate /></> },
  { metric: 'Video size', result: '60–80% smaller with FFmpeg compression' },
  { metric: 'Platforms', result: 'iOS, Android and web from one codebase' },
];

export default function PikoPage() {
  return (
    <CaseLayout
      project={PROJECT}
      lead={
        <p>
          PetoKingdom (Piko) is a social platform for pet owners: profiles, community, events and
          messaging. As a full-stack engineer on the core platform team, working with a tech lead and
          senior engineers, I contributed to two of its systems: the admin platform that let a lean
          team run it at 1,000+ daily users, and the cross-platform app those users open.
        </p>
      }
      facts={[
        { label: 'Company', value: 'Piko Digital Ltd., Edmonton', wide: true },
        { label: 'Role', value: 'Full-stack engineer, core platform team', wide: true },
        { label: 'Team', value: 'Tech lead, senior engineers, interns', wide: true },
        { label: 'Period', value: 'May 2024 – Aug 2025' },
        { label: 'Status', value: <Status tone="off">Completed</Status> },
        { label: 'Engagement', value: 'Contract, full-time', wide: true },
        { label: 'Mentoring', value: '3 interns, 20+ SOPs', wide: true },
        { label: 'Source', value: 'Confidential', wide: true },
      ]}
      toc={TOC}
      stack={[
        'React 19', 'React Native 0.76', 'Expo 52', 'TypeScript', 'Material-UI', 'Redux Toolkit',
        'Java 21', 'Spring Boot 3', 'Spring Security', 'PostgreSQL', 'Flyway', 'GraphQL', 'Apollo Client',
        'Firebase Auth', 'LinguiJS', 'FFmpegKit', 'Docker', 'AWS SES', 'GitHub Actions',
      ]}
    >
      <CaseSection id="overview" title="Overview">
        <p>
          The work split into two systems. The admin platform covers analytics, user management,
          access control and moderation. The app runs on iOS, Android and the web from one React
          Native codebase, with real-time messaging and media upload.
        </p>
      </CaseSection>

      <CaseSection id="architecture" title="Architecture">
        <Diagram
          caption="Two clients share a Spring Boot backend and PostgreSQL; real-time features run over GraphQL subscriptions."
          stages={[
            {
              title: 'Clients',
              nodes: [
                { label: 'Admin platform', detail: 'React, Material-UI' },
                { label: 'App', detail: 'React Native: iOS, Android, web' },
              ],
            },
            {
              title: 'API',
              nodes: [
                { label: 'Spring Boot 3', detail: 'REST, Spring Security' },
                { label: 'GraphQL', detail: 'Subscriptions over WebSocket' },
                { label: 'JWT and RBAC', detail: 'Four roles' },
              ],
            },
            { title: 'Data', nodes: [{ label: 'PostgreSQL', detail: 'Flyway migrations' }] },
            {
              title: 'Operations',
              nodes: [{ label: 'Docker on AWS' }, { label: 'AWS SES email' }, { label: 'GitHub Actions CI/CD' }],
            },
          ]}
        />
      </CaseSection>

      <CaseSection id="admin" title="Admin platform and analytics">
        <p>
          Real-time dashboards unify 15+ data sources: daily and monthly active users, registrations,
          growth against churn, content analytics and peak activity windows. The queries use
          PostgreSQL CTEs and window functions, for example to compute month-over-month growth in
          active users in a single pass.
        </p>
      </CaseSection>

      <CaseSection id="access" title="Authentication and access">
        <p>
          Stateless JWT with access and refresh token rotation, BCrypt password hashing, a four-tier
          role hierarchy from super admin to viewer, granular permissions, lockout after failed
          attempts and audit logging. Automating user governance cut administrative processing time by
          60%, with no security incidents after launch.
        </p>
      </CaseSection>

      <CaseSection id="moderation" title="Users and moderation">
        <p>
          User management with server-side pagination, specification-based filtering by role, status,
          date range and search, bulk operations, and role changes with an audit trail — handling 1,000+
          users without slowing down. Filters are composed from Spring Data specifications, so each
          new criterion is one small, testable function.
        </p>
        <p>
          Moderation covers posts, messages, users and events, with bulk actions — ban, delete,
          dismiss — confirmation, audit trails and trend analytics. Review cycles became 50% faster.
        </p>
      </CaseSection>

      <CaseSection id="mobile" title="Cross-platform app">
        <Points
          items={[
            { title: 'Stack', body: 'React Native 0.76, Expo 52 and TypeScript; Redux Toolkit and Apollo Client; Vision Camera, FFmpegKit and FastImage; Firebase Auth with Google and Apple sign-in; LinguiJS for English and Mandarin.' },
            { title: '50+ component library', body: 'Platform adapters (.native.tsx and .web.tsx) behind one import path, each component documented in Storybook. Later features were built about 40% faster.' },
            { title: 'Real-time features', body: 'GraphQL subscriptions over WebSocket for messages, notifications and feed updates; the Apollo cache is written on each event, so nothing refetches; optimistic updates for likes and follows.' },
          ]}
        />
        <SubHeading>Media pipeline</SubHeading>
        <p>
          Images are converted from HEIC to JPEG, compressed and uploaded in chunks. Video is compressed
          on the device with FFmpeg to H.264 before upload, with the file laid out for streaming,
          60–80% smaller with no visible loss at phone sizes.
        </p>
      </CaseSection>

      <CaseSection id="team" title="Team and process">
        <p>
          I worked on the core platform team with a tech lead and senior engineers. I also mentored
          three interns and wrote 20+ technical SOPs, which cut developer onboarding time by an
          estimated 40%.
        </p>
      </CaseSection>

      <CaseSection id="results" title="Results">
        <DataTable
          caption="Platform results"
          columns={[
            { key: 'metric', label: 'Measure' },
            { key: 'result', label: 'Result', emphasis: true },
          ]}
          rows={RESULTS}
          note={
            <>
              <span className="text-warn">est.</span> Estimated; not a controlled measurement.
            </>
          }
        />
      </CaseSection>
    </CaseLayout>
  );
}