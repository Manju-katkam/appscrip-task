import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Appscrip - Build Amazing Products Faster | Modern Product Platform',
  description: 'Transform your ideas into reality with Appscrip. Experience seamless design, exceptional performance, and unlimited possibilities. Join thousands of businesses powering their products with our platform.',
  keywords: 'product platform, app development, SaaS, business solutions, digital products',
  authors: [{ name: 'Appscrip' }],
  openGraph: {
    title: 'Appscrip - Build Amazing Products Faster',
    description: 'Transform your ideas into reality with our powerful platform.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Appscrip - Build Amazing Products Faster',
    description: 'Transform your ideas into reality with our powerful platform.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}

