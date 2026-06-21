import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'To My Love - Sonali',
  description: 'A heartfelt message of love and commitment',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
        {children}
      </body>
    </html>
  )
}
