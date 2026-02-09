import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const geistSans = Geist({ 
  variable: '--font-geist',
  subsets: ['latin'] 
})
const geistMono = Geist_Mono({ 
  variable: '--font-geist-mono',
  subsets: ['latin'] 
})

export const metadata: Metadata = {
  title: {
    default: 'iConverNow - Fast Online File Conversion Tools',
    template: '%s | iConverNow',
  },
  description: 'Convert PDF, images, videos, and more. Fast, free, and secure online conversion tools. No installation required.',
  keywords: 'file converter, PDF conversion, image converter, video converter, online tools, file transformation',
  authors: [{ name: 'iConverNow' }],
  creator: 'iConverNow',
  publisher: 'iConverNow',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://iconvertnow.com',
    siteName: 'iConverNow',
    title: 'iConverNow - Fast Online File Conversion Tools',
    description: 'Convert PDF, images, videos, and more. Fast, free, and secure.',
    images: [
      {
        url: '/images/iconvernow.png',
        width: 1200,
        height: 630,
        alt: 'iConverNow Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iConverNow - File Conversion Made Simple',
    description: 'Fast, free, and secure online file conversion',
    images: ['/images/iconvernow.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head />
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}
