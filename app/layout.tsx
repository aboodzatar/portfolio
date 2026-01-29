import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Abood Zatar | Software Engineering Student & Full-Stack Developer',
  description: 'Portfolio of Abood Zatar - Top-ranked Computer Science student at the University of Jordan. Full-stack developer specializing in .NET Core, Flutter, and secure API architecture.',
  keywords: ['Abood Zatar', 'Software Engineer', 'Full-Stack Developer', '.NET Core', 'Flutter', 'University of Jordan', 'Portfolio'],
  authors: [{ name: 'Abood Zatar' }],
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Abood Zatar | Software Engineering Student & Full-Stack Developer',
    description: 'Portfolio of Abood Zatar - Top-ranked Computer Science student specializing in .NET Core, Flutter, and secure API architecture.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
