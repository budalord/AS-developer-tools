import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'DevTools Online - Free Developer Tools',
    template: '%s | DevTools Online',
  },
  description: 'Free online developer tools: JSON formatter, Base64 encoder, URL encoder, regex tester, and more.',
  keywords: ['developer tools', 'json formatter', 'base64 encoder', 'url encoder', 'regex tester'],
  authors: [{ name: 'DevTools Online' }],
  creator: 'DevTools Online',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://devtools.online',
    siteName: 'DevTools Online',
    title: 'DevTools Online - Free Developer Tools',
    description: 'Free online developer tools for developers.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevTools Online - Free Developer Tools',
    description: 'Free online developer tools for developers.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}