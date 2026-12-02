import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { VisitorTracker } from '@/components/visitor-tracker'
import WhatsAppButton from '@/components/WhatsAppButton'
import './globals.css'

export const metadata: Metadata = {
  title: 'قائمة التغيير والتطوير — معاً... لنادٍ أقوى',
  description:
    'قائمة التغيير والتطوير لنادي الإعلاميين الرياضي بـ٦ أكتوبر. تواصل مع مرشحك، وشارك مقترحك أو طلبك وتابع الرد مباشرة.',
  keywords: [
    'نادي الإعلاميين الرياضي',
    'قائمة التغيير والتطوير',
    '٦ أكتوبر',
    'لجان الأعضاء',
    'تواصل مع مرشحك',
  ],
  openGraph: {
    title: 'قائمة التغيير والتطوير — معاً... لنادٍ أقوى',
    description: 'خدمة تليق بالأعضاء... وتطوير يليق بالنادي.',
    images: [
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20261113-WA0094-cI1T7SN28xna7B1I8xYzM2KAmUm1Rx.jpg',
    ],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <VisitorTracker />
        {children}
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
