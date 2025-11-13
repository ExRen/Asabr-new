import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'ASABRI - Sahabat Perjuangan Anda Sepanjang Masa',
  description:
    'PT ASABRI (Persero) - Memberikan perlindungan dan jaminan kesejahteraan bagi anggota TNI, Polri, dan PNS Kementerian Pertahanan',
  keywords: 'ASABRI, asuransi, dana pensiun, TNI, Polri, PNS',
  authors: [{ name: 'PT ASABRI (Persero)' }],
  openGraph: {
    title: 'ASABRI - Sahabat Perjuangan Anda Sepanjang Masa',
    description:
      'Memberikan perlindungan dan jaminan kesejahteraan bagi anggota TNI, Polri, dan PNS Kementerian Pertahanan',
    type: 'website',
    url: 'http://localhost:3000',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}