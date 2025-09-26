import './globals.css'

export const metadata = {
  title: 'Shopping List App',
  description: 'A Next.js shopping list application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black min-h-screen">
        {children}
      </body>
    </html>
  )
}
