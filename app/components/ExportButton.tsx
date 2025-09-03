'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Share, Upload, Music, Check } from 'lucide-react';

interface ExportButtonProps {
  variant?: 'primary';
  arrangement: any[];
  stems: any[];
}

export function ExportButton({ variant = 'primary', arrangement, stems }: ExportButtonProps) {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  const exportOptions = [
    {
      id: 'mp3',
      label: 'Export as MP3',
      description: 'High quality, widely compatible',
      icon: Music,
    },
    {
      id: 'wav',
      label: 'Export as WAV',
      description: 'Uncompressed, studio quality',
      icon: Music,
    },
    {
      id: 'stems',
      label: 'Export Individual Stems',
      description: 'All tracks as separate files',
      icon: Upload,
    },
  ];

  const handleExport = async (format: string) => {
    setIsExporting(true);
    setShowExportMenu(false);

    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Here you would integrate with your audio processing service
      // to actually render and export the remix
      
      setExportComplete(true);
      setTimeout(() => setExportComplete(false), 3000);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  if (isExporting) {
    return (
      <div className="px-4 py-2 bg-accent/20 border border-accent/30 rounded-lg text-accent flex items-center space-x-2">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full"
        />
        <span>Exporting...</span>
      </div>
    );
  }

  if (exportComplete) {
    return (
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg text-green-400 flex items-center space-x-2"
      >
        <Check className="w-4 h-4" />
        <span>Export Complete!</span>
      </motion.div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowExportMenu(!showExportMenu)}
        disabled={stems.length === 0}
        className={`
          px-4 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center space-x-2
          ${variant === 'primary' 
            ? 'bg-gradient-to-r from-accent to-primary text-white hover:shadow-focus' 
            : 'bg-surface/50 border border-white/10 text-text-primary hover:bg-surface'
          }
          ${stems.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <Download className="w-4 h-4" />
        <span>Export</span>
      </button>

      <AnimatePresence>
        {showExportMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="absolute top-full right-0 mt-2 w-64 glass rounded-xl p-2 z-50 border border-white/10"
          >
            {exportOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleExport(option.id)}
                className="w-full flex items-center space-x-3 p-3 text-left hover:bg-white/10 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                  <option.icon className="w-4 h-4 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-text-primary text-sm">
                    {option.label}
                  </p>
                  <p className="text-text-secondary text-xs">
                    {option.description}
                  </p>
                </div>
              </button>
            ))}

            <hr className="my-2 border-white/10" />

            <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-white/10 rounded-lg transition-colors">
              <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                <Share className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary text-sm">
                  Share to Platforms
                </p>
                <p className="text-text-secondary text-xs">
                  SoundCloud, Audius, socials
                </p>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close */}
      {showExportMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowExportMenu(false)}
        />
      )}
    </div>
  );
}
