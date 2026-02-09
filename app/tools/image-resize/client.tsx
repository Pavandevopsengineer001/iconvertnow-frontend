'use client'

import { useState } from 'react'
import { TransformationTool } from '@/components/transformation-tool'

export function ImageResizeClient() {
  const [width, setWidth] = useState(800)
  const [height, setHeight] = useState(600)
  const [preserveAspect, setPreserveAspect] = useState(true)

  const settings = (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Width (px)</label>
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Height (px)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={preserveAspect}
          onChange={(e) => setPreserveAspect(e.target.checked)}
          className="cursor-pointer"
        />
        <span className="text-sm text-foreground">Preserve aspect ratio</span>
      </label>
    </div>
  )

  const helpContent = {
    features: [
      'Resize images to specific dimensions',
      'Preserve aspect ratio option',
      'Supports JPG, PNG, WebP, and more',
      'No quality loss with smart resizing',
      'Batch resize multiple images',
      'Free and secure',
    ],
    guide: [
      'Upload your image',
      'Set desired width and height',
      'Choose to preserve aspect ratio or not',
      'Click Resize Now',
      'Download your resized image',
    ],
    faq: [
      {
        q: 'What formats are supported?',
        a: 'We support JPG, PNG, WebP, GIF, BMP, SVG, and TIFF formats.',
      },
      {
        q: 'Will resizing reduce quality?',
        a: 'With our smart resizing algorithm, quality loss is minimal. Larger images downscaled have better quality.',
      },
      {
        q: 'Can I resize while preserving aspect ratio?',
        a: 'Yes! Enable the "Preserve aspect ratio" option to maintain proportions.',
      },
    ],
  }

  return (
    <TransformationTool
      title="Image Resizer"
      description="Resize your images to exact dimensions while maintaining quality. Perfect for web, social media, and print."
      acceptedFormats={['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp']}
      outputFormat="png"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
