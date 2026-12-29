import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'OpenNetMeter - Network Monitor for Windows',
  description: 'A simple program to monitor your network/data usage. Made for the average Windows user. Free and open source.',
  keywords: ['network monitor', 'data usage', 'data usage limit', 'taskbar speed monitor', 'windows', 'bandwidth', 'open source'],
  authors: [{ name: 'Ashfaaq' }],
  openGraph: {
    title: 'OpenNetMeter - Network Monitor for Windows',
    description: 'A simple program to monitor your network/data usage. Free and open source.',
    url: 'https://opennetmeter.com',
    siteName: 'OpenNetMeter',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OpenNetMeter - Network Monitor for Windows',
    description: 'A simple program to monitor your network/data usage. Free and open source.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
