import './globals.css'

export const metadata = {
  title: 'Todo App',
  description: 'A simple todo application built with Next.js',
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
