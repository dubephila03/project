import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ThemeProvider } from '@/providers/Theme'
import { LivePreviewListener } from '@/components/LivePreviewListener'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: {
    default: 'OnTimeCare | In-Home Care Services',
    template: '%s | OnTimeCare',
  },
  description:
    'OnTimeCare provides compassionate in-home care services tailored to your unique needs. Quality care, right on time.',
  keywords: [
    'home care',
    'in-home care',
    'senior care',
    'caregivers',
    'elderly care',
    'personal care',
    'companion care',
  ],
}

export const viewport: Viewport = {
  themeColor: '#c96442',
  width: 'device-width',
  initialScale: 1,
}

import { AuthProvider } from '@/providers/Auth'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <AuthProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
            <LivePreviewListener />
            <Header />
            <main>{children}</main>
            <Footer />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
