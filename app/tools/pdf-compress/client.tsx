'use client'

import { useState } from 'react'
import { TransformationTool } from '@/components/transformation-tool'

export function PDFCompressClient() {
  const [quality, setQuality] = useState(75)

  const settings = (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-foreground mb-3">
          Compression Quality: {quality}%
        </label>
        <input
          type="range"
          min="30"
          max="100"
          value={quality}
          onChange={(e) => setQuality(Number(e.target.value))}
          className="w-full"
        />
        <p className="text-xs text-foreground/50 mt-2">
          Lower quality = smaller file size. Higher quality = better image preservation.
        </p>
      </div>
    </div>
  )

  const helpContent = {
    features: [
      'Reduce PDF file size by up to 80%',
      'Choose compression level for your needs',
      'Maintain readability and quality',
      'Compress single or batch files',
      'Fast processing with no quality loss at high settings',
      'Secure encryption and auto-deletion',
    ],
    guide: [
      'Upload your PDF file',
      'Adjust compression quality slider (lower = smaller file, higher = better quality)',
      'Click Compress Now',
      'Download your compressed PDF',
    ],
    faq: [
      {
        q: 'How much can I reduce the PDF size?',
        a: 'Typically 30-80% depending on the original file and quality settings.',
      },
      {
        q: 'Will compression affect image quality?',
        a: 'At higher quality settings (80%+), image quality is barely noticeable. Lower settings compress more aggressively.',
      },
      {
        q: 'Can I compress password-protected PDFs?',
        a: 'Not currently. Please remove the password first using our password remover tool.',
      },
    ],
  }

  return (
    <TransformationTool
      title="PDF Compressor"
      description="Reduce PDF file size without losing quality. Perfect for email attachments and file storage."
      acceptedFormats={['pdf']}
      outputFormat="pdf"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
