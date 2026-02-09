'use client'

import { motion } from 'framer-motion'
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

export type ConversionStatus = 'pending' | 'processing' | 'completed' | 'error'

interface ConversionFile {
  id: string
  name: string
  progress: number
  status: ConversionStatus
  error?: string
}

interface ConversionProgressProps {
  files: ConversionFile[]
}

export function ConversionProgress({ files }: ConversionProgressProps) {
  const totalFiles = files.length
  const completedFiles = files.filter((f) => f.status === 'completed').length
  const errorFiles = files.filter((f) => f.status === 'error').length
  const processingFiles = files.filter((f) => f.status === 'processing').length

  const overallProgress = totalFiles > 0 ? (completedFiles / totalFiles) * 100 : 0

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-foreground">
            Conversion Progress
          </h3>
          <span className="text-sm text-foreground/60">
            {completedFiles + errorFiles} of {totalFiles}
          </span>
        </div>

        <div className="relative w-full h-2 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${overallProgress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-3 rounded-lg bg-secondary/50">
          <p className="text-xs text-foreground/60 mb-1">Processing</p>
          <p className="text-lg font-semibold text-primary">{processingFiles}</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/50">
          <p className="text-xs text-foreground/60 mb-1">Completed</p>
          <p className="text-lg font-semibold text-green-600">{completedFiles}</p>
        </div>
        <div className="p-3 rounded-lg bg-secondary/50">
          <p className="text-xs text-foreground/60 mb-1">Errors</p>
          <p className="text-lg font-semibold text-red-600">{errorFiles}</p>
        </div>
      </div>

      {/* File Progress List */}
      <div className="space-y-3">
        {files.map((file) => (
          <motion.div
            key={file.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-lg border border-border bg-card"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  {file.status === 'processing' && (
                    <Loader2 className="h-4 w-4 text-primary animate-spin flex-shrink-0" />
                  )}
                  {file.status === 'completed' && (
                    <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                  )}
                  {file.status === 'error' && (
                    <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                  )}
                  {file.status === 'pending' && (
                    <div className="h-4 w-4 rounded-full border-2 border-border flex-shrink-0" />
                  )}
                  <p className="text-sm font-medium text-foreground truncate">
                    {file.name}
                  </p>
                </div>

                {file.status !== 'completed' && file.status !== 'error' && (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${file.progress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    <span className="text-xs text-foreground/60 flex-shrink-0 w-8 text-right">
                      {file.progress}%
                    </span>
                  </div>
                )}

                {file.status === 'error' && file.error && (
                  <p className="text-xs text-red-600 mt-1">{file.error}</p>
                )}
              </div>

              {file.status === 'completed' && (
                <button className="px-3 py-1 rounded-md bg-primary/10 hover:bg-primary/20 text-primary text-xs font-medium transition-colors flex-shrink-0">
                  Download
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
