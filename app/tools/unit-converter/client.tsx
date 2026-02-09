'use client'

import { TransformationTool } from '@/components/transformation-tool'

const settings = (
  <div className="space-y-4">
    <p className="text-sm text-foreground/60">
      Convert between different units including length, weight, temperature, volume, and time.
    </p>
  </div>
)

const helpContent = {
  features: [
    'Convert length (meters, feet, miles, km)',
    'Convert weight (kg, lbs, stones, tons)',
    'Convert temperature (Celsius, Fahrenheit, Kelvin)',
    'Convert volume (liters, gallons, ml)',
    'Convert time (seconds, minutes, hours, days)',
    'Real-time conversion',
  ],
  guide: [
    'Select the type of unit to convert',
    'Enter the value',
    'Choose source and target units',
    'View instant conversion results',
  ],
  faq: [
    {
      q: 'What units are supported?',
      a: 'We support length, weight, temperature, volume, time, speed, and more.',
    },
    {
      q: 'Is the conversion accurate?',
      a: 'Yes, we use standard conversion factors. Results are rounded to 4 decimal places.',
    },
    {
      q: 'Can I convert multiple values at once?',
      a: 'Yes! Convert multiple values in the batch converter.',
    },
  ],
}

export function UnitConverterClient() {
  return (
    <TransformationTool
      title="Unit Converter"
      description="Convert between different measurement units instantly. Perfect for students, engineers, and anyone needing quick conversions."
      acceptedFormats={['txt']}
      outputFormat="txt"
      settings={settings}
      helpContent={helpContent}
    />
  )
}
