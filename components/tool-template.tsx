'use client'

import { useState } from 'react'
import { FileUpload } from '@/components/file-upload'
import { ConversionProgress, type ConversionStatus } from '@/components/conversion-progress'
import { DownloadSection, type DownloadFile } from '@/components/download-section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ToolLayout } from '@/components/tool-layout'

interface FileProgress {
  id: string
  name: string
  progress: number
  status: ConversionStatus
  error?: string
}

interface ProcessedFile extends DownloadFile {
  id: string
  name: string
  size: string
  url: string
  status: 'ready' | 'downloading'
}

interface ToolTemplateProps {
  title: string
  description: string
  acceptedFormats: string[]
  outputFormat?: string
  features: { title: string; description: string }[]
  guide: { title: string; description: string }[]
  faq: { question: string; answer: string }[]
}

export function ToolTemplate({
  title,
  description,
  acceptedFormats,
  outputFormat = 'output',
  features,
  guide,
  faq,
}: ToolTemplateProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [conversionProgress, setConversionProgress] = useState<FileProgress[]>([])
  const [downloadedFiles, setDownloadedFiles] = useState<ProcessedFile[]>([])
  const [isConverting, setIsConverting] = useState(false)

  const handleFilesSelect = (files: File[]) => {
    setSelectedFiles(files)
  }

  const handleConvert = async () => {
    if (selectedFiles.length === 0) return

    setIsConverting(true)
    const newDownloadedFiles: ProcessedFile[] = []

    // Initialize progress for each file
    const initialProgress: FileProgress[] = selectedFiles.map((file, i) => ({
      id: `${i}-${file.name}`,
      name: file.name,
      progress: 0,
      status: 'pending' as ConversionStatus,
    }))
    setConversionProgress(initialProgress)

    // Simulate conversion process
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i]
      const fileId = `${i}-${file.name}`

      // Update status to processing
      setConversionProgress((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, status: 'processing' as ConversionStatus } : f
        )
      )

      // Simulate progress
      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 30
        if (progress > 90) progress = 90

        setConversionProgress((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, progress: Math.round(progress) } : f
          )
        )
      }, 500)

      // Simulate conversion completion
      await new Promise((resolve) => setTimeout(resolve, 2500))
      clearInterval(interval)

      setConversionProgress((prev) =>
        prev.map((f) =>
          f.id === fileId
            ? { ...f, progress: 100, status: 'completed' as ConversionStatus }
            : f
        )
      )

      // Add to downloaded files
      const originalExt = file.name.split('.').pop() || 'file'
      const baseNameWithoutExt = file.name.replace(`.${originalExt}`, '')
      const outputName = `${baseNameWithoutExt}-converted.${outputFormat}`

      newDownloadedFiles.push({
        id: fileId,
        name: outputName,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        url: `blob:/${fileId}`,
        status: 'ready',
      })
    }

    setDownloadedFiles(newDownloadedFiles)
    setIsConverting(false)
  }

  const handleDownload = (fileId: string) => {
    const file = downloadedFiles.find((f) => f.id === fileId)
    if (file) {
      const link = document.createElement('a')
      link.href = file.url
      link.download = file.name
      link.click()
    }
  }

  const handleDownloadAll = () => {
    downloadedFiles.forEach((file) => {
      handleDownload(file.id)
    })
  }

  const handleCopyUrl = (fileId: string) => {
    const file = downloadedFiles.find((f) => f.id === fileId)
    if (file) {
      navigator.clipboard.writeText(file.url)
    }
  }

  const resetConversion = () => {
    setSelectedFiles([])
    setConversionProgress([])
    setDownloadedFiles([])
  }

  return (
    <ToolLayout title={title} description={description}>
      <div className="space-y-12">
        {/* Upload Section */}
        <div>
          <FileUpload
            onFilesSelect={handleFilesSelect}
            acceptedFormats={acceptedFormats}
            maxSize={500 * 1024 * 1024}
            multiple={true}
          />
        </div>

        {/* Convert Button */}
        {selectedFiles.length > 0 && !isConverting && downloadedFiles.length === 0 && (
          <button
            onClick={handleConvert}
            className="w-full px-4 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-colors"
          >
            Convert Now
          </button>
        )}

        {/* Conversion Progress */}
        {conversionProgress.length > 0 && downloadedFiles.length === 0 && (
          <div className="p-6 rounded-xl bg-secondary/30 border border-border">
            <ConversionProgress files={conversionProgress} />
          </div>
        )}

        {/* Download Section */}
        {downloadedFiles.length > 0 && (
          <div className="space-y-6">
            <DownloadSection
              files={downloadedFiles}
              isProcessing={isConverting}
              onDownload={handleDownload}
              onDownloadAll={handleDownloadAll}
              onCopyUrl={handleCopyUrl}
            />
            <button
              onClick={resetConversion}
              className="w-full px-4 py-2 text-foreground/60 hover:text-foreground border border-border rounded-lg transition-colors"
            >
              Convert Another File
            </button>
          </div>
        )}

        {/* Info Tabs */}
        <Tabs defaultValue="features" className="mt-12">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="guide">How to Use</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
          </TabsList>

          <TabsContent value="features" className="space-y-4 mt-6">
            {features.map((feature, i) => (
              <div key={i}>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-foreground/60">{feature.description}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="guide" className="space-y-4 mt-6">
            <ol className="space-y-3 list-decimal list-inside">
              {guide.map((step, i) => (
                <li key={i} className="text-sm text-foreground/60">
                  <span className="font-medium text-foreground">{step.title}</span> - {step.description}
                </li>
              ))}
            </ol>
          </TabsContent>

          <TabsContent value="faq" className="space-y-4 mt-6">
            {faq.map((item, i) => (
              <div key={i}>
                <h4 className="font-semibold text-foreground mb-2">{item.question}</h4>
                <p className="text-sm text-foreground/60">{item.answer}</p>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </ToolLayout>
  )
}
