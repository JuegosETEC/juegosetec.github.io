import type { Metadata, Viewport } from 'next'
import { Jersey_10 } from 'next/font/google'
import './globals.css'

const jersey = Jersey_10({ subsets: ['latin'], weight: '400', variable: '--font-jersey' })

export const metadata: Metadata = {
  title: 'TIC-80 — Guía y documentación',
  description: 'Explora los editores de TIC-80 y consulta la documentación oficial en una página con navegación sincronizada al desplazamiento.',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#1a1c2c',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${jersey.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
