'use client'

import { TransformationTool } from '@/components/transformation-tool'

const settings = (
  <div className="space-y-4">
    <p className="text-sm text-foreground/60">
      WebP is a modern image format that provides superior compression. Convert your images to WebP for faster loading times and smaller file sizes.
    </p>
  </div>
)

const helpContent = {
  features: [
    'Convert images to modern WebP format',
    'Up to 30% smaller than JPEG',
    'Better compression than PNG',
    'Supports lossless and lossy compression',
    'Maintains excellent image quality',
    'Faster web page loading',
  ],
  guide: [
    'Upload your image (JPG, PNG, or GIF)',
    'Choose compression method',
    'Click Convert Now',
    'Download your WebP image',
  ],
  faq: [
    {
      q: 'What is WebP?',
      a: 'WebP is a modern image format developed by Google that provides better compression than JPEG and PNG.',
    },
    {
      q: 'Do all browsers support WebP?',
      a: 'Most modern browsers support WebP. For compatibility, you can keep both WebP and original format.',
    },
    {
      q: 'How much smaller is WebP?',
      a: 'Typically 25-35% smaller than JPEG at the same quality level.',
    },
  ],
}

export function WebPConverterClient() {
  return (
    <TransformationTool
      title="WebP Converter"
      description="Convert images to WebP format for better compression and faster web performance. Save bandwidth and improve user experience."
      acceptedFormats={['jpg', 'jpeg', 'png', 'gif']}
      outputFormat="webp"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
