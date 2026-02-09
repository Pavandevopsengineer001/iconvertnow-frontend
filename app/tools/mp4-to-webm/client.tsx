'use client'

import { TransformationTool } from '@/components/transformation-tool'

const settings = (
  <div className="space-y-4">
    <p className="text-sm text-foreground/60">
      Convert your MP4 videos to WebM format for better compression and web compatibility.
    </p>
  </div>
)

const helpContent = {
  features: [
    'Convert MP4 to WebM video format',
    'Better compression for web',
    'Reduced file size',
    'Maintains video quality',
    'Supports HD and 4K videos',
    'Fast processing',
  ],
  guide: [
    'Upload your MP4 file',
    'Click Convert Now',
    'Wait for processing',
    'Download your WebM video',
  ],
  faq: [
    {
      q: 'What is WebM format?',
      a: 'WebM is a video format optimized for web browsers with excellent compression.',
    },
    {
      q: 'How long does conversion take?',
      a: 'Processing time depends on video length and size. Most videos convert within minutes.',
    },
    {
      q: 'What is the file size limit?',
      a: 'You can upload videos up to 500MB. Contact us for larger files.',
    },
  ],
}

export function MP4ToWebMClient() {
  return (
    <TransformationTool
      title="MP4 to WebM Converter"
      description="Convert MP4 videos to WebM format for optimal web performance. Reduce file size while maintaining quality."
      acceptedFormats={['mp4', 'avi', 'mov', 'mkv']}
      outputFormat="webm"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
