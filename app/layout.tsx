
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PhotoMarket | 写真データ販売',
  description: '高品質な写真データを購入できるマーケットプレイス',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.className} bg-background text-foreground antialiased min-h-screen bg-zinc-50 dark:bg-zinc-950`}>
        <Navbar />
        <main className="pt-16 min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </body>
    </html>
  )
}
