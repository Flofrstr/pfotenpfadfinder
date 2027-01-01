import type React from 'react'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { ThemeProvider } from '@/components/theme-provider'
import { FAQHistory } from '@/components/faq-history'
import { ContactDrafts } from '@/components/contact-drafts'
import { SceneClock } from '@/components/scene-clock'
import './globals.css'
import { Footer } from '@/components/footer'
import { Wordmark } from '@/components/brand'
import { Header } from '@/components/header'
import { SITE_DATA } from '@/lib/site-data'

const montserrat = localFont({
  src: '../public/fonts/montserrat.woff2',
  weight: '100 900',
  variable: '--font-montserrat',
})
// German display subsets. Keep the full fonts and their licenses in public/fonts.
const gluten = localFont({
  src: './fonts/gluten-de.woff2',
  weight: '100 900',
  variable: '--font-gluten',
})
const caveat = localFont({
  src: './fonts/caveat-de.woff2',
  weight: '400 700',
  variable: '--font-caveat',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_DATA.url),
  applicationName: SITE_DATA.name,
  title: {
    default: SITE_DATA.name,
    template: `%s | ${SITE_DATA.name}`,
  },
  authors: [{ name: `${SITE_DATA.owner} – ${SITE_DATA.name}` }],
  creator: SITE_DATA.name,
  publisher: SITE_DATA.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}

const buildYear = new Date().getFullYear()

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${gluten.variable} ${caveat.variable} bg-background font-sans text-foreground`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:shadow-lg focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none"
        >
          Zum Hauptinhalt springen
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SceneClock>
            <Header />
            <ContactDrafts>
              <FAQHistory>{children}</FAQHistory>
            </ContactDrafts>
            <Footer initialYear={buildYear}>
              <Wordmark />
            </Footer>
          </SceneClock>
        </ThemeProvider>
      </body>
    </html>
  )
}
