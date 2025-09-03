'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Music, AlertCircle } from 'lucide-react';

interface AudioUploaderProps {
  onFileUploaded: (file: File) => void;
  onClose: () => void;
  variant?: 'dropzone';
}

export function AudioUploader({ onFileUploaded, onClose, variant = 'dropzone' }: AudioUploaderProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setIsUploading(true);
    setUploadError(null);

    try {
      // Validate file size (max 50MB)
      if (file.size > 50 * 1024 * 1024) {
        throw new Error('File size must be less than 50MB');
      }

      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onFileUploaded(file);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  }, [onFileUploaded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav', '.flac', '.m4a', '.ogg']
    },
    multiple: false,
  });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-xl p-8 w-full max-w-md"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Upload Audio</h2>
            <button
              onClick={onClose}
              className="p-1 text-text-secondary hover:text-text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Upload Area */}
          <div
            {...getRootProps()}
            className={`
              border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200
              ${isDragActive 
                ? 'border-accent bg-accent/10' 
                : 'border-white/20 hover:border-accent/50 hover:bg-white/5'
              }
              ${isUploading ? 'pointer-events-none opacity-50' : ''}
            `}
          >
            <input {...getInputProps()} />
            
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full flex items-center justify-center">
                {isUploading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full"
                  />
                ) : (
                  <Upload className="w-6 h-6 text-accent" />
                )}
              </div>
              
              <div>
                <p className="text-text-primary font-medium mb-1">
                  {isUploading 
                    ? 'Uploading...' 
                    : isDragActive 
                      ? 'Drop your audio file here' 
                      : 'Drag & drop your audio file'
                  }
                </p>
                <p className="text-text-secondary text-sm">
                  or click to browse • MP3, WAV, FLAC up to 50MB
                </p>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {uploadError && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center space-x-2"
            >
              <AlertCircle className="w-4 h-4 text-red-400" />
              <span className="text-red-400 text-sm">{uploadError}</span>
            </motion.div>
          )}

          {/* Supported Formats */}
          <div className="mt-6 pt-4 border-t border-white/10">
            <p className="text-text-secondary text-xs mb-2">Supported formats:</p>
            <div className="flex items-center space-x-3 text-xs">
              {['MP3', 'WAV', 'FLAC', 'M4A', 'OGG'].map((format) => (
                <div key={format} className="flex items-center space-x-1">
                  <Music className="w-3 h-3 text-accent" />
                  <span className="text-text-secondary">{format}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
