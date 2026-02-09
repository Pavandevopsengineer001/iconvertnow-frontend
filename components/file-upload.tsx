'use client'

import React from "react"

import { useCallback, useState } from 'react'
import { Upload, X, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'

interface FileUploadProps {
  onFilesSelect: (files: File[]) => void
  acceptedFormats?: string[]
  maxSize?: number
  multiple?: boolean
}

export function FileUpload({
  onFilesSelect,
  acceptedFormats = ['*'],
  maxSize = 100 * 1024 * 1024, // 100MB
  multiple = true,
}: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<string[]>([])

  const validateFiles = (files: File[]) => {
    const newErrors: string[] = []
    const validFiles: File[] = []

    files.forEach((file) => {
      // Check file size
      if (file.size > maxSize) {
        newErrors.push(
          `${file.name} is too large (max ${Math.round(maxSize / 1024 / 1024)}MB)`
        )
        return
      }

      // Check file format
      if (acceptedFormats[0] !== '*') {
        const fileExtension = file.name.split('.').pop()?.toLowerCase()
        const isAccepted = acceptedFormats.some((format) =>
          format.toLowerCase().includes(fileExtension || '')
        )

        if (!isAccepted) {
          newErrors.push(
            `${file.name} format not supported (${acceptedFormats.join(', ')})`
          )
          return
        }
      }

      validFiles.push(file)
    })

    setErrors(newErrors)
    return validFiles
  }

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return

      const fileArray = Array.from(files)
      const validFiles = validateFiles(fileArray)

      if (validFiles.length > 0) {
        const newFiles = multiple
          ? [...selectedFiles, ...validFiles]
          : validFiles

        setSelectedFiles(newFiles)
        onFilesSelect(newFiles)
      }
    },
    [selectedFiles, multiple, onFilesSelect]
  )

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    handleFiles(e.dataTransfer.files)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files)
  }

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    setSelectedFiles(newFiles)
    onFilesSelect(newFiles)
  }

  const clearAll = () => {
    setSelectedFiles([])
    setErrors([])
    onFilesSelect([])
  }

  return (
    <div className="w-full">
      {/* Upload Area */}
      <motion.div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative rounded-xl border-2 border-dashed transition-all duration-200 p-8 sm:p-12 text-center cursor-pointer ${
          dragActive
            ? 'border-primary bg-primary/5'
            : 'border-border bg-secondary/30 hover:border-primary/50'
        }`}
        animate={dragActive ? { scale: 1.02 } : { scale: 1 }}
      >
        <input
          type="file"
          multiple={multiple}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          accept={acceptedFormats[0] === '*' ? undefined : acceptedFormats.join(',')}
        />

        <div className="pointer-events-none">
          <motion.div
            animate={dragActive ? { scale: 1.2 } : { scale: 1 }}
            className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 mb-4"
          >
            <Upload className="h-8 w-8 text-primary" />
          </motion.div>

          <h3 className="text-lg font-semibold text-foreground mb-2">
            Drop files here or click to upload
          </h3>
          <p className="text-sm text-foreground/60 mb-4">
            {acceptedFormats[0] === '*'
              ? 'Supported formats: All'
              : `Supported formats: ${acceptedFormats.join(', ')}`}
          </p>
          <p className="text-xs text-foreground/50">
            Maximum file size: {Math.round(maxSize / 1024 / 1024)}MB
          </p>
        </div>
      </motion.div>

      {/* Error Messages */}
      <AnimatePresence>
        {errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 space-y-2 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-lg"
          >
            {errors.map((error, i) => (
              <p key={i} className="text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selected Files */}
      <AnimatePresence>
        {selectedFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-foreground">
                {selectedFiles.length} file{selectedFiles.length !== 1 ? 's' : ''} selected
              </h4>
              <button
                onClick={clearAll}
                className="text-sm text-foreground/60 hover:text-foreground transition-colors"
              >
                Clear all
              </button>
            </div>

            <div className="space-y-2">
              {selectedFiles.map((file, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center justify-between p-3 bg-secondary rounded-lg border border-border"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-foreground/60">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(i)}
                    className="flex-shrink-0 p-1 hover:bg-border rounded transition-colors"
                  >
                    <X className="h-4 w-4 text-foreground/60 hover:text-foreground" />
                  </button>
                </motion.div>
              ))}
            </div>

            <Button
              className="w-full mt-6 bg-primary hover:bg-primary/90 text-white font-semibold py-6 text-base"
              disabled={selectedFiles.length === 0}
            >
              Convert {selectedFiles.length} file{selectedFiles.length !== 1 ? 's' : ''}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
