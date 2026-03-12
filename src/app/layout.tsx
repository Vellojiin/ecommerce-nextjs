import type { Metadata } from 'next'
import { Header } from '../shared/ui/Header'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hexagonal E-commerce',
  description: 'Un e-commerce hecon con NextJS, Arquitectura Hexagonal y Vertical Slicing',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        <Header/>
        {children}
      </body>
    </html>
  )
}