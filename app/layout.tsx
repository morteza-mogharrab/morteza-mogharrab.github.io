import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import 'lenis/dist/lenis.css';
import './globals.css';

const SITE_URL = 'https://morteza-mogharrab.github.io';

const DESCRIPTION =
  "Software architect building AI-powered operational systems for Alberta's industrial sector — RAG knowledge bases, P&ID copilots, bid automation and industry intelligence. Master's in Computing Science, University of Alberta.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Morteza Mogharrab — Software Architect',
  description: DESCRIPTION,
  authors: [{ name: 'Morteza Mogharrab', url: SITE_URL }],
  creator: 'Morteza Mogharrab',
  alternates: { canonical: '/' },
  keywords: [
    'software architect',
    'AI engineer',
    'Calgary',
    'Alberta',
    'industrial software',
    'RAG',
    'Text-to-SQL',
    'LLM agents',
    'LangChain',
    'FastAPI',
    'React',
    'EPCM',
    'oil and gas software',
  ],
  openGraph: {
    title: 'Morteza Mogharrab — Software Architect',
    description: "Building AI-powered operational systems for Alberta's industrial sector.",
    url: '/',
    siteName: 'Morteza Mogharrab',
    locale: 'en_CA',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Morteza Mogharrab — Software Architect, AI Systems, Industrial Applications',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Morteza Mogharrab — Software Architect',
    description: "Building AI-powered operational systems for Alberta's industrial sector.",
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0b',
  colorScheme: 'dark',
};

// Structured data so search engines can show a rich profile result.
const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Morteza Mogharrab',
  alternateName: 'Mort Mogharrab',
  url: SITE_URL,
  email: 'mailto:morteza.mgb@gmail.com',
  jobTitle: 'Software Systems & AI Developer',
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
  sameAs: [
    'https://linkedin.com/in/morteza-mogharrab',
    'https://github.com/morteza-mogharrab',
  ],
  knowsAbout: [
    'Retrieval-augmented generation',
    'LLM agents',
    'Text-to-SQL',
    'FastAPI',
    'React',
    'PostgreSQL',
    'AWS',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--text-primary)] focus:text-[var(--bg-primary)] focus:text-sm"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
