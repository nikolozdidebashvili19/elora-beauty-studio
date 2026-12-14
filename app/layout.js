import { Cormorant_Garamond, Noto_Sans_Georgian, Noto_Serif_Georgian } from 'next/font/google'
import './globals.css'

const display = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const serifKa = Noto_Serif_Georgian({
  subsets: ['georgian', 'latin'],
  variable: '--font-serif-ka',
  display: 'swap',
})

const sansKa = Noto_Sans_Georgian({
  subsets: ['georgian', 'latin'],
  variable: '--font-sans-ka',
  display: 'swap',
})

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000'

const title = 'ÉLORA BEAUTY STUDIO — სილამაზის სალონი თბილისში'
const description =
  'ლუქს კლასის სილამაზის სალონი თბილისში: თმის შეჭრა და შეღებვა, მანიკური, პედიკური, მაკიაჟი და წარბების კორექცია. ჩაეწერე ვიზიტზე ონლაინ.'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s — ÉLORA' },
  description,
  keywords: ['სილამაზის სალონი', 'თბილისი', 'თმის შეღებვა', 'მანიკური', 'მაკიაჟი', 'ÉLORA'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    siteName: 'ÉLORA BEAUTY STUDIO',
    title,
    description,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&h=630&fit=crop&q=75&auto=format',
        width: 1200,
        height: 630,
        alt: 'სახის მოვლის პროცედურა ÉLORA BEAUTY STUDIO-ში',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport = {
  themeColor: '#F5F0E9',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ka" className={`${display.variable} ${serifKa.variable} ${sansKa.variable}`}>
      <body>{children}</body>
    </html>
  )
}
