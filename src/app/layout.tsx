import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { LoadingProvider } from '@/components/providers/LoadingProvider'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { StructuredData } from '@/components/seo/StructuredData'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://muhammadsuhail.cv'),
  title: {
    default: 'Muhammad Suhail Shaikh | Full-Stack Developer, AI Builder & Healthcare Professional | Badin, Pakistan',
    template: '%s | Muhammad Suhail Shaikh',
  },
  description:
    'Muhammad Suhail Shaikh — Official Portfolio. Full-Stack Developer, Agentic AI Builder, BSN Nursing Student, and Reporting Officer at Combine Foundation (YLP 2.0). Based in Badin, Sindh, Pakistan. Expertise in Next.js, TypeScript, Python, FastAPI, Healthcare Technology, and Youth Leadership.',
  keywords: [
    // Primary Keywords
    'Muhammad Suhail Shaikh',
    'Muhammad Suhail Shaikh Badin',
    'Muhammad Suhail Shaikh Official',
    'Muhammad Suhail Shaikh Portfolio',
    // Secondary Keywords
    'Muhammad Suhail',
    'Muhammad Suhail Badin',
    'Muhammad Suhail BSN',
    'Muhammad Suhail Combine Foundation',
    'Muhammad Suhail Reporting Officer',
    'Muhammad Suhail AI Agentic Engineer',
    'Muhammad Suhail Web Developer',
    // Technical & Professional Keywords
    'Full-Stack Developer Pakistan',
    'AI Developer Sindh',
    'Next.js Developer Badin',
    'Agentic AI Builder',
    'Healthcare Technology Pakistan',
    'BSN Nursing Student',
    'Youth Leadership Program',
    'E-Shifa AI',
    'FastAPI Developer',
    'TypeScript Developer Pakistan',
    'GIAIC Student',
    'Combine Foundation YLP',
  ],
  authors: [{ name: 'Muhammad Suhail Shaikh', url: 'https://muhammadsuhail.cv' }],
  creator: 'Muhammad Suhail Shaikh',
  publisher: 'Muhammad Suhail Shaikh',
  formatDetection: {
    email: true,
    telephone: true,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: 'https://muhammadsuhail.cv',
    siteName: 'Muhammad Suhail Shaikh - Official Portfolio',
    title: 'Muhammad Suhail Shaikh | Full-Stack Developer, AI Builder & Healthcare Professional',
    description: 'Official portfolio of Muhammad Suhail Shaikh — Full-Stack Developer, Agentic AI Builder, BSN Nursing Student, and Reporting Officer at Combine Foundation (YLP 2.0). Based in Badin, Sindh, Pakistan.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Muhammad Suhail Shaikh — Full-Stack Developer, AI Builder & Healthcare Professional from Badin, Pakistan',
        type: 'image/jpeg',
      },
    ],
    firstName: 'Muhammad Suhail',
    lastName: 'Shaikh',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Suhail Shaikh | Full-Stack Developer, AI Builder & Healthcare Professional',
    description: 'Official portfolio of Muhammad Suhail Shaikh — Full-Stack Developer, Agentic AI Builder, BSN Nursing Student, Reporting Officer (YLP 2.0) | Badin, Sindh, Pakistan',
    images: ['/og-image.jpg'],
    creator: '@yourusername', // TODO: Update with actual Twitter handle
  },
  alternates: {
    canonical: 'https://muhammadsuhail.cv',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
  },
  verification: {
    google: 'your-google-verification-code', // TODO: Add after Google Search Console setup
  },
  category: 'technology',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LoadingProvider>
            <CustomCursor />
            {children}
          </LoadingProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
