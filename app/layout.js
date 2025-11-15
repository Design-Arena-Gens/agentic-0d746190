import './globals.css'

export const metadata = {
  title: 'Instagram Clone',
  description: 'A modern Instagram clone built with Next.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
