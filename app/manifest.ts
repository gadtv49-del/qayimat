import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'قائمة التغيير والتطوير - نادي الإعلاميين',
    short_name: 'نادي الإعلاميين',
    description: 'الموقع الرسمي لقائمة التغيير والتطوير بنادي الإعلاميين الرياضي - ٦ أكتوبر',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f233c',
    theme_color: '#0f233c',
    dir: 'rtl',
    lang: 'ar',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
