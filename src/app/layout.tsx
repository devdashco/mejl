import type { Metadata, Viewport } from 'next'
import './globals.css'

const TITLE = 'MailMCP — Email inboxes for AI agents'
const DESCRIPTION =
  'Programmatic *@mejl.to email addresses your AI agent can send from, receive to, thread, and reply. REST API and Model Context Protocol. Self-hosted.'
const SITE_URL = 'https://mejl.to'
const IMAGE = `${SITE_URL}/og.png`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s — MailMCP',
  },
  description: DESCRIPTION,
  applicationName: 'MailMCP',
  generator: 'Next.js',
  keywords: [
    'email API for AI agents',
    'MCP email server',
    'Model Context Protocol',
    'AI agent email',
    'programmatic inbox',
    'self-hosted email API',
    'agent email inbox',
    'Claude email tools',
  ],
  authors: [{ name: 'MailMCP' }],
  creator: 'MailMCP',
  publisher: 'MailMCP',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'MailMCP',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_US',
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: 'MailMCP — Email inboxes for AI agents',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  category: 'technology',
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MailMCP',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  sameAs: ['https://github.com/mailmcp'],
}

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MailMCP',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Cross-platform',
  description: DESCRIPTION,
  url: SITE_URL,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
