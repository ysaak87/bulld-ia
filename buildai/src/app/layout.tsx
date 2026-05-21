import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'BuildAI - Crie Apps com Inteligência Artificial',
  description: 'Transforme suas ideias em aplicativos web reais com o poder da IA. Sem código, sem complicação. Apenas descreva o que você quer.',
  keywords: 'IA, inteligência artificial, criador de apps, gerador de sites, no-code, Brasil',
  authors: [{ name: 'BuildAI' }],
  openGraph: {
    title: 'BuildAI - Crie Apps com IA',
    description: 'Transforme suas ideias em aplicativos web reais com o poder da IA.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
