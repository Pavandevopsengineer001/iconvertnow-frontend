'use client'

import { TransformationTool } from '@/components/transformation-tool'

const settings = (
  <div className="space-y-4">
    <p className="text-sm text-foreground/60">
      Minify your CSS, JavaScript, or HTML code to reduce file size and improve page load times.
    </p>
  </div>
)

const helpContent = {
  features: [
    'Minify JavaScript, CSS, and HTML',
    'Remove unnecessary characters',
    'Reduce file size by 30-50%',
    'Preserve functionality',
    'Support for modern code',
    'No dependencies required',
  ],
  guide: [
    'Upload your code file (JS, CSS, or HTML)',
    'Click Minify Now',
    'Review minified output',
    'Download the minified file',
  ],
  faq: [
    {
      q: 'Will minification break my code?',
      a: 'No, minification only removes whitespace and comments. Functionality remains intact.',
    },
    {
      q: 'How much will the file size reduce?',
      a: 'Typically 30-50% reduction depending on the code quality.',
    },
    {
      q: 'Can I beautify minified code back?',
      a: 'Yes, our code beautifier can help reverse minification.',
    },
  ],
}

export function MinifyCodeClient() {
  return (
    <TransformationTool
      title="Code Minifier"
      description="Minify JavaScript, CSS, and HTML files to reduce size and improve performance. Perfect for web development."
      acceptedFormats={['js', 'css', 'html', 'txt']}
      outputFormat="min.js"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
