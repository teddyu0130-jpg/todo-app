import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TODO App',
  description: 'A simple TODO app powered by Supabase',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
