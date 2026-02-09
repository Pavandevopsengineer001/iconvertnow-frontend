'use client'

import React from "react"

import { useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FileUpload } from '@/components/file-upload'
import { ConversionProgress, type ConversionStatus } from '@/components/conversion-progress'
import { DownloadSection, type DownloadFile } from '@/components/download-section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { motion } from 'framer-motion'
import { Share2, Copy, Eye } from 'lucide-react'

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

export interface TransformationToolProps {
  title: string
  description: string
  acceptedFormats: string[]
  outputFormat: string
  maxSize?: number
  settings?: React.ReactNode
  onConvert?: (files: File[], settings: any) => Promise<ProcessedFile[]>
  helpContent?: {
    features: string[]
    guide: string[]
    faq: { q: string; a: string }[]
  }
}

export function TransformationTool({
  title,
  description,
  acceptedFormats,
  outputFormat,
  maxSize = 500 * 1024 * 1024,
  settings,
  onConvert,
  helpContent,
}: TransformationToolProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [conversionProgress, setConversionProgress] = useState<FileProgress[]>([])
  const [downloadedFiles, setDownloadedFiles] = useState<ProcessedFile[]>([])
  const [isConverting, setIsConverting] = useState(false)
  const [shareLink, setShareLink] = useState('')
  const [copied, setCopied] = useState(false)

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
        prev.map((f) => (f.id === fileId ? { ...f, status: 'processing' as ConversionStatus } : f))
      )

      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 30
        if (progress > 90) progress = 90

        setConversionProgress((prev) =>
          prev.map((f) => (f.id === fileId ? { ...f, progress: Math.round(progress) } : f))
        )
      }, 500)

      await new Promise((resolve) => setTimeout(resolve, 3000))
      clearInterval(interval)

      setConversionProgress((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, progress: 100, status: 'completed' as ConversionStatus } : f
        )
      )

      const outputName = file.name.replace(/\.[^/.]+$/, `.${outputFormat}`)
      const fileUrl = `${Math.random().toString(36).substring(2)}-${outputName}`
      newDownloadedFiles.push({
        id: fileId,
        name: outputName,
        size: '2.4 MB',
        url: `blob:/${fileUrl}`,
        status: 'ready',
      })
    }

    setDownloadedFiles(newDownloadedFiles)
    setShareLink(window.location.href)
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

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: title,
        text: `I just converted files using ${title}!`,
        url: shareLink,
      })
    }
  }

  const resetConversion = () => {
    setSelectedFiles([])
    setConversionProgress([])
    setDownloadedFiles([])
    setShareLink('')
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-balance">{title}</h1>
            <p className="text-lg text-foreground/60 text-balance">{description}</p>
          </motion.div>

          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <FileUpload
              onFilesSelect={handleFilesSelect}
              acceptedFormats={acceptedFormats}
              maxSize={maxSize}
              multiple={true}
            />
          </motion.div>

          {/* Conversion Settings */}
          {selectedFiles.length > 0 && !isConverting && downloadedFiles.length === 0 && settings && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-8 p-6 rounded-xl bg-secondary/30 border border-border space-y-6"
            >
              {settings}
            </motion.div>
          )}

          {/* Conversion Settings & Button */}
          {selectedFiles.length > 0 && !isConverting && downloadedFiles.length === 0 && (
            <motion.button
              onClick={handleConvert}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full px-4 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-colors mb-12"
            >
              Convert Now
            </motion.button>
          )}

          {/* Conversion Progress */}
          {conversionProgress.length > 0 && downloadedFiles.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 p-6 rounded-xl bg-secondary/30 border border-border"
            >
              <ConversionProgress files={conversionProgress} />
            </motion.div>
          )}

          {/* Download & Share Section */}
          {downloadedFiles.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Download Section */}
              <DownloadSection
                files={downloadedFiles}
                isProcessing={isConverting}
                onDownload={handleDownload}
                onDownloadAll={handleDownloadAll}
                onCopyUrl={handleCopyUrl}
              />

              {/* Share & Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Share Button */}
                <button
                  onClick={handleShare}
                  className="flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <Share2 className="h-4 w-4" />
                  Share
                </button>

                {/* Copy Link Button */}
                <button
                  onClick={handleCopyShareLink}
                  className="flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <Copy className="h-4 w-4" />
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>

                {/* View More Tools */}
                <button
                  onClick={resetConversion}
                  className="flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                  Another File
                </button>
              </div>
            </motion.div>
          )}

          {/* Help Tabs */}
          {helpContent && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-16"
            >
              <Tabs defaultValue="features" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="guide">How to Use</TabsTrigger>
                  <TabsTrigger value="faq">FAQ</TabsTrigger>
                </TabsList>

                <TabsContent value="features" className="mt-6 space-y-4">
                  {helpContent.features?.map((feature, idx) => (
                    <div key={idx}>
                      <p className="text-sm text-foreground/60">{feature}</p>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="guide" className="mt-6">
                  <ol className="space-y-3 list-decimal list-inside">
                    {helpContent.guide?.map((step, idx) => (
                      <li key={idx} className="text-sm text-foreground/60">
                        {step}
                      </li>
                    ))}
                  </ol>
                </TabsContent>

                <TabsContent value="faq" className="mt-6 space-y-6">
                  {helpContent.faq?.map((item, idx) => (
                    <div key={idx}>
                      <h4 className="font-semibold text-foreground mb-2">{item.q}</h4>
                      <p className="text-sm text-foreground/60">{item.a}</p>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
