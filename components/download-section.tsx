'use client'

import { Download, Copy, Share2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { useState } from 'react'

export interface DownloadFile {
  id: string
  name: string
  size: string
  url: string
  status: 'ready' | 'downloading'
}

interface DownloadSectionProps {
  files: DownloadFile[]
  isProcessing?: boolean
  onDownload?: (fileId: string) => void
  onDownloadAll?: () => void
  onCopyUrl?: (fileId: string) => void
  onShare?: (fileId: string) => void
}

export function DownloadSection({
  files,
  isProcessing = false,
  onDownload,
  onDownloadAll,
  onCopyUrl,
  onShare,
}: DownloadSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (fileId: string) => {
    setCopiedId(fileId)
    onCopyUrl?.(fileId)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  }

  if (files.length === 0) {
    return null
  }

  return (
    <motion.div
      className="space-y-6 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Download className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">
            {files.length === 1 ? 'Download Your File' : 'Download Your Files'}
          </h3>
          <p className="text-sm text-foreground/60">
            {isProcessing ? 'Processing...' : 'Ready to download'}
          </p>
        </div>
      </div>

      {/* Files List */}
      <div className="space-y-3">
        {files.map((file, index) => (
          <motion.div
            key={file.id}
            className="flex items-center justify-between p-4 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <Download className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground truncate">{file.name}</p>
                <p className="text-sm text-foreground/50">{file.size}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 ml-4">
              {file.status === 'downloading' ? (
                <Button
                  disabled
                  size="sm"
                  className="gap-2 bg-transparent"
                  variant="outline"
                >
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Downloading
                </Button>
              ) : (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopy(file.id)}
                    title="Copy download link"
                  >
                    {copiedId === file.id ? (
                      <>
                        <Copy className="h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy
                      </>
                    )}
                  </Button>
                  {onShare && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onShare(file.id)}
                      title="Share file"
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    size="sm"
                    onClick={() => onDownload?.(file.id)}
                    className="gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Download All Button */}
      {files.length > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            onClick={onDownloadAll}
            className="w-full gap-2"
            disabled={isProcessing || files.some((f) => f.status === 'downloading')}
          >
            <Download className="h-4 w-4" />
            Download All ({files.length} files)
          </Button>
        </motion.div>
      )}

      {/* Info Message */}
      <div className="flex items-start gap-2 p-3 rounded-lg bg-foreground/5 text-sm text-foreground/70">
        <div className="h-4 w-4 rounded-full bg-primary/30 flex items-center justify-center flex-shrink-0 mt-0.5">
          <span className="text-xs font-semibold text-primary">i</span>
        </div>
        <p>
          Your files are temporary and will be automatically deleted after 24 hours for privacy and security.
        </p>
      </div>
    </motion.div>
  )
}
