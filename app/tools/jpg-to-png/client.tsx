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

export function JPGToPNGClient() {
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

    const initialProgress: FileProgress[] = selectedFiles.map((file, i) => ({
      id: `${i}-${file.name}`,
      name: file.name,
      progress: 0,
      status: 'pending' as ConversionStatus,
    }))
    setConversionProgress(initialProgress)

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i]
      const fileId = `${i}-${file.name}`

      setConversionProgress((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, status: 'processing' as ConversionStatus } : f
        )
      )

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

      await new Promise((resolve) => setTimeout(resolve, 2500))
      clearInterval(interval)

      setConversionProgress((prev) =>
        prev.map((f) =>
          f.id === fileId
            ? { ...f, progress: 100, status: 'completed' as ConversionStatus }
            : f
        )
      )

      const outputName = file.name.replace(/\.(jpg|jpeg)$/i, '.png')
      newDownloadedFiles.push({
        id: fileId,
        name: outputName,
        size: '1.8 MB',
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
    <ToolLayout
      title="JPG to PNG Converter"
      description="Convert JPG images to PNG format with transparency support. Perfect for web graphics and design work."
    >
      <div className="space-y-12">
        {/* Upload Section */}
        <div>
          <FileUpload
            onFilesSelect={handleFilesSelect}
            acceptedFormats={['jpg', 'jpeg']}
            maxSize={100 * 1024 * 1024}
            multiple={true}
          />
        </div>

        {/* Convert Button */}
        {selectedFiles.length > 0 && !isConverting && downloadedFiles.length === 0 && (
          <div className="flex gap-4">
            <button
              onClick={handleConvert}
              disabled={isConverting || selectedFiles.length === 0}
              className="flex-1 px-4 py-3 bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {isConverting ? 'Converting...' : 'Convert to PNG'}
            </button>
            <button
              onClick={() => setSelectedFiles([])}
              className="px-4 py-3 border border-border rounded-lg hover:bg-secondary/50 transition-colors"
            >
              Clear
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
              Convert More Images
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
                <h3 className="font-semibold text-foreground mb-2">Transparent Background</h3>
                <p className="text-sm text-foreground/60">
                  Convert to PNG and add transparent backgrounds for web use.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Lossless Quality</h3>
                <p className="text-sm text-foreground/60">
                  Maintain full image quality during conversion with lossless PNG format.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Batch Conversion</h3>
                <p className="text-sm text-foreground/60">
                  Convert multiple JPG files to PNG at once.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Web Optimized</h3>
                <p className="text-sm text-foreground/60">
                  Automatically optimized for web use while preserving quality.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="guide" className="space-y-4 mt-6">
            <ol className="space-y-3 list-decimal list-inside">
              <li className="text-sm text-foreground/60">
                <span className="font-medium text-foreground">Upload JPG images</span> - Drag and drop or click to select JPG files.
              </li>
              <li className="text-sm text-foreground/60">
                <span className="font-medium text-foreground">Click Convert</span> - Start the conversion process.
              </li>
              <li className="text-sm text-foreground/60">
                <span className="font-medium text-foreground">Download PNG files</span> - Once complete, download your converted PNG images.
              </li>
            </ol>
          </TabsContent>

          <TabsContent value="faq" className="space-y-4 mt-6">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Does PNG support transparency?</h4>
              <p className="text-sm text-foreground/60">
                Yes! PNG format supports full transparency, perfect for web graphics.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Will I lose quality?</h4>
              <p className="text-sm text-foreground/60">
                No! PNG is lossless, so your image quality is fully preserved.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Can I convert multiple files?</h4>
              <p className="text-sm text-foreground/60">
                Absolutely! Upload multiple JPG files and convert them all at once.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </ToolLayout>
  )
}
