import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Wotamar',
  description: '投資家初心者向け企業カードスワイプアプリ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="font-sans bg-neutral-50 text-neutral-900">
        {children}
      </body>
    </html>
  )
}
