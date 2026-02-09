import { Metadata } from 'next'
import { MinifyCodeClient } from './client'

export const metadata: Metadata = {
  title: 'Code Minifier | iConverNow',
  description: 'Minify CSS, JavaScript, and HTML. Reduce file sizes and improve performance.',
  keywords: 'minify code, minify CSS, minify JavaScript, minify HTML',
  openGraph: {
    title: 'Code Minifier | iConverNow',
    description: 'Minify code instantly.',
    type: 'website',
  },
}

export default function MinifyCodePage() {
  return <MinifyCodeClient />
}
