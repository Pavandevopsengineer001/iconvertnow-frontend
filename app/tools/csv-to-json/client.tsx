'use client'

import { TransformationTool } from '@/components/transformation-tool'

const settings = (
  <div className="space-y-4">
    <p className="text-sm text-foreground/60">
      Convert your CSV spreadsheet data to JSON format for use in APIs and applications.
    </p>
  </div>
)

const helpContent = {
  features: [
    'Convert CSV to JSON format',
    'Support for custom delimiters',
    'Handle complex data types',
    'Maintain data structure and relationships',
    'Support for quoted values',
    'Large file handling',
  ],
  guide: [
    'Upload your CSV file',
    'Verify column headers',
    'Click Convert Now',
    'Download JSON output',
  ],
  faq: [
    {
      q: 'What if my CSV has special characters?',
      a: 'The converter handles special characters and escaping automatically.',
    },
    {
      q: 'Can I customize the JSON output?',
      a: 'Yes, you can choose formatting options and customize structure.',
    },
    {
      q: 'How large can the CSV file be?',
      a: 'Up to 500MB. Larger files may take longer to process.',
    },
  ],
}

export function CSVToJSONClient() {
  return (
    <TransformationTool
      title="CSV to JSON Converter"
      description="Convert CSV spreadsheet data to JSON format instantly. Perfect for data integration and API development."
      acceptedFormats={['csv', 'txt']}
      outputFormat="json"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
