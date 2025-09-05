import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import FloatingButtons from '@/components/FloatingButtons'

export const metadata: Metadata = {
  title: 'Synaptiq Health Solutions - Futuristic Healthcare Management Platform',
  description: 'Comprehensive healthcare management platform offering AI-powered medical billing, compliance, staffing, and patient engagement solutions. HIPAA compliant and enterprise-ready.',
  keywords: 'healthcare management, medical billing, HIPAA compliance, AI healthcare, revenue cycle management, telehealth, medical staffing',
  authors: [{ name: 'Synaptiq Health Solutions Team' }],
  creator: 'Synaptiq Health Solutions',
  publisher: 'Synaptiq Health Solutions',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://synaptiqhealthsolutions.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Synaptiq Health Solutions - Futuristic Healthcare Management Platform',
    description: 'Comprehensive healthcare management platform offering AI-powered medical billing, compliance, staffing, and patient engagement solutions.',
          url: 'https://synaptiqhealthsolutions.com',
    siteName: 'Synaptiq Health Solutions',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Synaptiq Health Solutions Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Synaptiq Health Solutions - Futuristic Healthcare Management Platform',
    description: 'Comprehensive healthcare management platform offering AI-powered medical billing, compliance, staffing, and patient engagement solutions.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/images/icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/icon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="msapplication-TileColor" content="#0ea5e9" />
      </head>
      <body className="antialiased">
        {children}
        <FloatingButtons />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </body>
    </html>
  )
}
