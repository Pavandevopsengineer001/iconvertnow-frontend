'use client'

import { useState } from 'react'
import { TransformationTool } from '@/components/transformation-tool'

export function ImageCompressClient() {
  const [quality, setQuality] = useState(80)

  const settings = (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-foreground mb-3">
          Quality: {quality}%
        </label>
        <input
          type="range"
          min="20"
          max="100"
          value={quality}
          onChange={(e) => setQuality(Number(e.target.value))}
          className="w-full"
        />
        <p className="text-xs text-foreground/50 mt-2">
          Lower = smaller file, Higher = better quality. 80% is recommended for web.
        </p>
      </div>
    </div>
  )

  const helpContent = {
    features: [
      'Reduce image file size by up to 80%',
      'Intelligent compression algorithm',
      'Preserve image quality',
      'Supports all popular formats',
      'Batch compress multiple images',
      'No registration required',
    ],
    guide: [
      'Upload your image or drag and drop',
      'Adjust quality slider for desired compression',
      'Click Compress Now',
      'Download your optimized image',
    ],
    faq: [
      {
        q: 'How much will the file size reduce?',
        a: 'Typically 40-80% depending on the original quality and format.',
      },
      {
        q: 'Will quality be noticeably reduced?',
        a: 'At 80% quality, the reduction is barely visible to the human eye.',
      },
      {
        q: 'What formats are supported?',
        a: 'JPG, PNG, WebP, GIF, and BMP formats are fully supported.',
      },
    ],
  }

  return (
    <TransformationTool
      title="Image Compressor"
      description="Compress images to optimal file size for web and email. Reduce bandwidth and improve loading times."
      acceptedFormats={['jpg', 'jpeg', 'png', 'webp', 'gif']}
      outputFormat="jpg"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
