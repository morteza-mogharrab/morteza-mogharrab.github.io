import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { GeistMono } from 'geist/font/mono';
import { SITE } from '@/lib/site';
import './globals.css';

// Archivo variable with both weight and width axes: one family carries
// headings (expanded), body (normal) and title-block labels (condensed).
const archivo = localFont({
  src: '../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2',
  variable: '--font-archivo',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

const TITLE = 'Morteza Mogharrab — Software engineer, production AI systems';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: '%s — Morteza Mogharrab' },
  description: SITE.description,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: '/' },
  keywords: [
    'software engineer',
    'systems architect',
    'AI engineer',
    'RAG',
    'Text-to-SQL',
    'LLM agents',
    'document extraction',
    'industrial software',
    'EPCM',
    'oil and gas software',
    'FastAPI',
    'React',
    'Calgary',
    'Alberta',
  ],
  openGraph: {
    title: TITLE,
    description:
      'Production AI systems for engineering and industrial operations: document extraction, RAG, Text-to-SQL and full-stack platforms.',
    url: '/',
    siteName: SITE.name,
    locale: 'en_CA',
    type: 'profile',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Morteza Mogharrab, software engineer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description:
      'Production AI systems for engineering and industrial operations.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#eef0f0',
  colorScheme: 'light',
};

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  alternateName: 'Mort Mogharrab',
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: SITE.role,
  worksFor: { '@type': 'Organization', name: 'Entrek Engineering Ltd.' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Calgary',
    addressRegion: 'AB',
    addressCountry: 'CA',
  },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Alberta' },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: 'Mitacs Innovation Leader',
    recognizedBy: { '@type': 'Organization', name: 'Mitacs' },
  },
  sameAs: [SITE.linkedin, SITE.github],
  knowsAbout: [
    'Retrieval-augmented generation',
    'LLM agents',
    'Text-to-SQL',
    'Document extraction',
    'FastAPI',
    'React',
    'PostgreSQL',
    'AWS',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${archivo.variable} ${GeistMono.variable}`}>
      <body className="font-sans bg-sheet text-ink">
        <a href="#main" className="skip-link btn btn-primary">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
