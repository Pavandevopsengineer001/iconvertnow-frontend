'use client'

import { TransformationTool } from '@/components/transformation-tool'

const settings = (
  <div className="space-y-4">
    <p className="text-sm text-foreground/60">
      Upload your JSON file and it will be formatted, validated, and beautified with proper indentation.
    </p>
  </div>
)

const helpContent = {
  features: [
    'Format and beautify JSON with proper indentation',
    'Validate JSON syntax',
    'Detect and fix JSON errors',
    'Minify JSON for smaller file size',
    'Support for nested and complex JSON',
    'Color-coded output for readability',
  ],
  guide: [
    'Upload your JSON file',
    'Click Format Now',
    'View formatted and validated JSON',
    'Download the formatted file',
  ],
  faq: [
    {
      q: 'What if my JSON has errors?',
      a: 'The tool will highlight errors and suggest fixes. You can then correct them.',
    },
    {
      q: 'Can I minify JSON?',
      a: 'Yes! Use the output format selector to choose between pretty print and minified.',
    },
    {
      q: 'Is my JSON private?',
      a: 'Yes, all processing happens in your browser. We do not store or transmit your data.',
    },
  ],
}

export function JSONFormatterClient() {
  return (
    <TransformationTool
      title="JSON Formatter & Validator"
      description="Format, validate, and beautify JSON code instantly. Perfect for developers working with APIs and configuration files."
      acceptedFormats={['json', 'txt']}
      outputFormat="json"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
