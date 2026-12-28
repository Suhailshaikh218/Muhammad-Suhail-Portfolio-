/**
 * JSON-LD Structured Data for SEO
 * Implements Person, ProfilePage, WebSite, and BreadcrumbList schemas
 */

import { personalInfo } from '@/data/content'

export function StructuredData() {
  const baseUrl = 'https://muhammadsuhail.cv'

  // Person Schema - Primary entity
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${baseUrl}/#person`,
    name: 'Muhammad Suhail Shaikh',
    alternateName: 'Muhammad Suhail',
    url: baseUrl,
    image: `${baseUrl}/images/muhammad-suhail-shaikh-profile.jpg`,
    jobTitle: [
      'Full-Stack Developer',
      'AI & Agentic Systems Builder',
      'Reporting Officer',
      'BSN Nursing Student'
    ],
    description: personalInfo.bio.short,
    email: personalInfo.email,
    telephone: '+923171207940',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Badin',
      addressRegion: 'Sindh',
      addressCountry: 'PK',
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Governor Sindh Initiative for GenAI, Web3 and Metaverse (GIAIC)',
        url: 'https://www.governorsindh.com/',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Badin Institute of Nursing and Allied Health Sciences (BINAHS)',
        url: 'https://binahs.edu.pk/',
      },
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'Combine Foundation',
      url: 'https://combinefoundation.org/',
    },
    affiliation: {
      '@type': 'Organization',
      name: 'Combine Foundation - Youth Leadership Program 2.0',
    },
    knowsAbout: [
      'Full-Stack Web Development',
      'Agentic AI',
      'Generative AI',
      'Next.js',
      'TypeScript',
      'React',
      'Python',
      'FastAPI',
      'Healthcare Technology',
      'Nursing',
      'Youth Leadership',
      'Community Impact',
    ],
    sameAs: [
      personalInfo.social.linkedin,
      personalInfo.social.github,
      personalInfo.social.whatsapp,
    ],
  }

  // WebSite Schema
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: 'Muhammad Suhail Shaikh - Official Portfolio',
    description: 'Official portfolio of Muhammad Suhail Shaikh - Full-Stack Developer, AI Builder, and Healthcare Professional from Badin, Sindh, Pakistan',
    publisher: {
      '@id': `${baseUrl}/#person`,
    },
    inLanguage: 'en-US',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }

  // ProfilePage Schema
  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${baseUrl}/#profilepage`,
    url: baseUrl,
    name: 'Muhammad Suhail Shaikh - Full-Stack Developer & AI Builder',
    description: personalInfo.bio.short,
    mainEntity: {
      '@id': `${baseUrl}/#person`,
    },
    dateCreated: '2024-01-01',
    dateModified: new Date().toISOString().split('T')[0],
    inLanguage: 'en-US',
  }

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About',
        item: `${baseUrl}/#about`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Projects',
        item: `${baseUrl}/#projects`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Experience',
        item: `${baseUrl}/#experience`,
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Credentials',
        item: `${baseUrl}/#certificates`,
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'Contact',
        item: `${baseUrl}/#contact`,
      },
    ],
  }

  return (
    <>
      {/* Person Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema),
        }}
      />

      {/* WebSite Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      {/* ProfilePage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageSchema),
        }}
      />

      {/* BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
    </>
  )
}
