import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Social Lead Finder',
  description: 'Find leads across Instagram, LinkedIn, and Facebook',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
