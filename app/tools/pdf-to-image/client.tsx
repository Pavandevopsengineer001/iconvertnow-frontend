'use client'

import { useState } from 'react'
import { ToolLayout } from '@/components/tool-layout'
import { FileUpload } from '@/components/file-upload'
import { ConversionProgress, type ConversionStatus } from '@/components/conversion-progress'
import { DownloadSection, type DownloadFile } from '@/components/download-section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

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

export function PDFToImageClient() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [conversionProgress, setConversionProgress] = useState<FileProgress[]>([])
  const [downloadedFiles, setDownloadedFiles] = useState<ProcessedFile[]>([])
  const [outputFormat, setOutputFormat] = useState<'png' | 'jpg'>('png')
  const [quality, setQuality] = useState(90)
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
      await new Promise((resolve) => setTimeout(resolve, 3000))
      clearInterval(interval)

      setConversionProgress((prev) =>
        prev.map((f) =>
          f.id === fileId
            ? { ...f, progress: 100, status: 'completed' as ConversionStatus }
            : f
        )
      )

      // Add to downloaded files
      const outputName = file.name.replace('.pdf', `.${outputFormat}`)
      newDownloadedFiles.push({
        id: fileId,
        name: outputName,
        size: '2.4 MB',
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
      // Simulate download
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
    <ToolLayout
      title="PDF to Image Converter"
      description="Convert PDF pages to high-quality PNG or JPG images. Perfect for sharing, editing, or archiving."
    >
      <div className="space-y-12">
        {/* Upload Section */}
        <div>
          <FileUpload
            onFilesSelect={handleFilesSelect}
            acceptedFormats={['pdf']}
            maxSize={500 * 1024 * 1024}
            multiple={true}
          />
        </div>

        {/* Conversion Settings */}
        {selectedFiles.length > 0 && !isConverting && conversionProgress.length === 0 && (
          <div className="space-y-6 p-6 rounded-xl bg-secondary/30 border border-border">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Output Format
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="png"
                    checked={outputFormat === 'png'}
                    onChange={(e) => setOutputFormat(e.target.value as 'png')}
                    className="cursor-pointer"
                  />
                  <span className="text-sm text-foreground">PNG (Lossless)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="jpg"
                    checked={outputFormat === 'jpg'}
                    onChange={(e) => setOutputFormat(e.target.value as 'jpg')}
                    className="cursor-pointer"
                  />
                  <span className="text-sm text-foreground">JPG (Compressed)</span>
                </label>
              </div>
            </div>

            {outputFormat === 'jpg' && (
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Quality: {quality}%
                </label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            )}

            <button
              onClick={handleConvert}
              disabled={isConverting || selectedFiles.length === 0}
              className="w-full px-4 py-3 bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {isConverting ? 'Converting...' : 'Convert Now'}
            </button>
          </div>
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
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-foreground mb-2">High-Quality Conversion</h3>
                <p className="text-sm text-foreground/60">
                  Maintains image quality and preserves text clarity from your PDFs.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Batch Processing</h3>
                <p className="text-sm text-foreground/60">
                  Convert multiple PDFs at once to save time and effort.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Flexible Formats</h3>
                <p className="text-sm text-foreground/60">
                  Choose between PNG for lossless quality or JPG for smaller file sizes.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">No Installation</h3>
                <p className="text-sm text-foreground/60">
                  Everything happens in your browser. No software to download or install.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="guide" className="space-y-4 mt-6">
            <ol className="space-y-3 list-decimal list-inside">
              <li className="text-sm text-foreground/60">
                <span className="font-medium text-foreground">Upload your PDF</span> - Click the upload area or drag and drop your PDF file.
              </li>
              <li className="text-sm text-foreground/60">
                <span className="font-medium text-foreground">Choose output format</span> - Select PNG or JPG based on your needs.
              </li>
              <li className="text-sm text-foreground/60">
                <span className="font-medium text-foreground">Adjust settings</span> - Set quality if using JPG format.
              </li>
              <li className="text-sm text-foreground/60">
                <span className="font-medium text-foreground">Convert</span> - Click Convert Now and wait for processing.
              </li>
              <li className="text-sm text-foreground/60">
                <span className="font-medium text-foreground">Download</span> - Once complete, download your converted images.
              </li>
            </ol>
          </TabsContent>

          <TabsContent value="faq" className="space-y-4 mt-6">
            <div>
              <h4 className="font-semibold text-foreground mb-2">What's the maximum file size?</h4>
              <p className="text-sm text-foreground/60">
                You can upload PDF files up to 500MB in size.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Is my data secure?</h4>
              <p className="text-sm text-foreground/60">
                Yes! All files are processed securely and deleted immediately after conversion.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Can I convert multiple PDFs?</h4>
              <p className="text-sm text-foreground/60">
                Absolutely! Upload multiple PDFs and convert them all at once.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </ToolLayout>
  )
}
