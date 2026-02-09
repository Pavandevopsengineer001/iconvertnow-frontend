'use client'

import { TransformationTool } from '@/components/transformation-tool'

const settings = (
  <div className="space-y-4">
    <p className="text-sm text-foreground/60">
      Your PDF will be converted to an editable Word (.docx) document while maintaining formatting and layout.
    </p>
  </div>
)

const helpContent = {
  features: [
    'Preserves text formatting and layout from the original PDF',
    'Converts images and graphics to editable format',
    'Supports multi-page documents',
    'No installation required - works directly in your browser',
    'Secure conversion with automatic file deletion',
    'Batch processing for multiple files at once',
  ],
  guide: [
    'Click the upload area or drag and drop your PDF file',
    'The tool will automatically process your PDF',
    'Download your converted Word document',
    'Edit the document in Microsoft Word or Google Docs',
  ],
  faq: [
    {
      q: 'Is my PDF safe and private?',
      a: 'Yes! All files are processed securely and automatically deleted after conversion.',
    },
    {
      q: 'What is the maximum file size?',
      a: 'You can upload PDF files up to 500MB. For larger files, consider splitting them first.',
    },
    {
      q: 'Will the formatting be preserved?',
      a: 'We do our best to preserve formatting, though some complex layouts may need minor adjustments.',
    },
    {
      q: 'Can I convert multiple PDFs at once?',
      a: 'Yes! You can upload multiple PDFs and convert them all in one batch.',
    },
  ],
}

export function PDFToWordClient() {
  return (
    <TransformationTool
      title="PDF to Word Converter"
      description="Convert PDF documents to editable Word files instantly. Preserve formatting and layout while gaining editability."
      acceptedFormats={['pdf']}
      outputFormat="docx"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
