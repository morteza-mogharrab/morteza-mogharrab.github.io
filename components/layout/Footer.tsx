import { SITE } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-page flex-col gap-3 px-5 py-8 text-sm text-quiet sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {SITE.name}. {SITE.location}, Canada.
        </p>
        <ul className="flex gap-5">
          <li>
            <a className="link text-quiet" href={`mailto:${SITE.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="link text-quiet" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link text-quiet" href={SITE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
