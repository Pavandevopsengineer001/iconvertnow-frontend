'use client'

import { TransformationTool } from '@/components/transformation-tool'

const settings = (
  <div className="space-y-4">
    <p className="text-sm text-foreground/60">
      Upload multiple PDF files and they will be merged into a single document in the order you select.
    </p>
  </div>
)

const helpContent = {
  features: [
    'Merge multiple PDF files into one',
    'Control the order of pages',
    'Combine documents from different sources',
    'Preserve all formatting and quality',
    'No page limit',
    'Works with large files',
  ],
  guide: [
    'Upload multiple PDF files (drag and drop multiple files at once)',
    'Arrange files in your preferred order',
    'Click Merge Now',
    'Download your merged PDF',
  ],
  faq: [
    {
      q: 'How many PDFs can I merge at once?',
      a: 'You can merge unlimited PDFs into one file, as long as the total size stays under 500MB.',
    },
    {
      q: 'Can I reorder the PDFs after uploading?',
      a: 'Yes! You can drag and drop to rearrange the order before merging.',
    },
    {
      q: 'Is the quality preserved?',
      a: 'Yes, all pages are merged without any quality loss.',
    },
  ],
}

export function MergePDFClient() {
  return (
    <TransformationTool
      title="Merge PDF Files"
      description="Combine multiple PDF documents into a single file. Organize and manage documents with ease."
      acceptedFormats={['pdf']}
      outputFormat="pdf"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
