import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t='dark';document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='light'?'#f6f5f2':'#0b0d10');}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`

export const metadata: Metadata = {
  title: 'Jean Pierre Crespin | Software Engineer — Full Stack, Backend & Cloud',
  description:
    'Software Engineer con más de 5 años de experiencia en desarrollo de software, backend, frontend, arquitectura de sistemas e infraestructura. Java, Kotlin, Spring Boot y tecnologías cloud.',
  keywords: [
    'Jean Pierre Crespin Huaman',
    'Software Engineer',
    'Full Stack',
    'Backend',
    'Frontend',
    'Java',
    'Kotlin',
    'Spring Boot',
    'React',
    'Next.js',
    'Cloud',
    'Docker',
    'Microservicios',
    'Freelance',
    'Mendoza',
    'Argentina',
  ],
  authors: [{ name: 'Jean Pierre Crespin Huaman', url: 'https://github.com/JeanPierreCrespin' }],
  openGraph: {
    title: 'Jean Pierre Crespin | Software Engineer — Full Stack, Backend & Cloud',
    description:
      'Diseño y construyo productos digitales de principio a fin. Backend, frontend e infraestructura para banca, seguros y productos digitales.',
    type: 'website',
    locale: 'es_AR',
  },
  twitter: {
    card: 'summary',
    title: 'Jean Pierre Crespin | Software Engineer',
    description:
      'Full Stack, Backend & Cloud. +5 años construyendo software para banca, seguros y productos digitales.',
  },
  icons: {
    icon: [
      {
        url: `${basePath}/favicon.ico`,
        sizes: 'any',
      },
      {
        url: `${basePath}/icon.svg`,
        type: 'image/svg+xml',
      },
      {
        url: `${basePath}/icon-light-32x32.png`,
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: `${basePath}/icon-dark-32x32.png`,
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    shortcut: `${basePath}/favicon.ico`,
    apple: `${basePath}/apple-icon.png`,
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f5f2' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0d10' },
    { color: '#0b0d10' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
