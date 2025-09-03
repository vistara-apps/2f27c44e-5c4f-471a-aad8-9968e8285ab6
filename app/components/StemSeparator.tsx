'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Music, Mic, Drum, Volume2 } from 'lucide-react';
import * as Progress from '@radix-ui/react-progress';

interface StemSeparatorProps {
  audioFile: File;
  onStemsGenerated: (stems: any[]) => void;
  variant?: 'processing' | 'results';
}

export function StemSeparator({ audioFile, onStemsGenerated, variant = 'processing' }: StemSeparatorProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('Analyzing audio...');
  const [isProcessing, setIsProcessing] = useState(true);

  const steps = [
    'Analyzing audio structure...',
    'Detecting instruments...',
    'Separating vocal stems...',
    'Isolating drum patterns...',
    'Extracting bass lines...',
    'Processing instrumental tracks...',
    'Finalizing stems...',
  ];

  useEffect(() => {
    if (!isProcessing) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 15;
        if (next >= 100) {
          setIsProcessing(false);
          generateStems();
          return 100;
        }
        
        // Update current step based on progress
        const stepIndex = Math.floor((next / 100) * steps.length);
        setCurrentStep(steps[Math.min(stepIndex, steps.length - 1)]);
        
        return next;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [isProcessing, steps]);

  const generateStems = async () => {
    // Simulate AI stem separation
    const mockStems = [
      {
        id: '1',
        name: 'Vocals',
        type: 'vocals',
        icon: Mic,
        color: 'hsl(345 77% 53%)',
        waveform: Array.from({ length: 100 }, () => Math.random()),
        volume: 0.8,
        muted: false,
        solo: false,
      },
      {
        id: '2',
        name: 'Drums',
        type: 'drums',
        icon: Drum,
        color: 'hsl(220 84% 51%)',
        waveform: Array.from({ length: 100 }, () => Math.random()),
        volume: 0.9,
        muted: false,
        solo: false,
      },
      {
        id: '3',
        name: 'Bass',
        type: 'bass',
        icon: Volume2,
        color: 'hsl(160 84% 51%)',
        waveform: Array.from({ length: 100 }, () => Math.random()),
        volume: 0.7,
        muted: false,
        solo: false,
      },
      {
        id: '4',
        name: 'Instruments',
        type: 'instruments',
        icon: Music,
        color: 'hsl(45 84% 51%)',
        waveform: Array.from({ length: 100 }, () => Math.random()),
        volume: 0.6,
        muted: false,
        solo: false,
      },
    ];

    onStemsGenerated(mockStems);
  };

  if (variant === 'results' || !isProcessing && progress === 100) {
    return null; // Results will be shown in ArrangeGrid
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-xl p-8 text-center max-w-2xl mx-auto"
    >
      {/* AI Processing Animation */}
      <motion.div
        className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full flex items-center justify-center"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Sparkles className="w-10 h-10 text-accent" />
      </motion.div>

      <h2 className="text-2xl font-bold text-text-primary mb-2">
        AI Stem Separation
      </h2>
      <p className="text-text-secondary mb-8">
        Our AI is analyzing "{audioFile.name}" and separating it into individual stems
      </p>

      {/* Progress Bar */}
      <div className="mb-6">
        <Progress.Root className="relative h-3 w-full overflow-hidden rounded-full bg-surface">
          <Progress.Indicator
            className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-500 ease-out"
            style={{ transform: `translateX(-${100 - progress}%)` }}
          />
        </Progress.Root>
        <div className="mt-2 flex justify-between text-sm">
          <span className="text-text-secondary">{Math.round(progress)}% complete</span>
          <span className="text-text-primary font-medium">
            {isProcessing ? 'Processing...' : 'Complete!'}
          </span>
        </div>
      </div>

      {/* Current Step */}
      <motion.p
        key={currentStep}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-accent font-medium"
      >
        {currentStep}
      </motion.p>

      {/* Processing Steps Preview */}
      <div className="mt-8 grid grid-cols-4 gap-4">
        {[
          { icon: Mic, label: 'Vocals' },
          { icon: Drum, label: 'Drums' },
          { icon: Volume2, label: 'Bass' },
          { icon: Music, label: 'Instruments' },
        ].map((stem, index) => (
          <motion.div
            key={stem.label}
            initial={{ opacity: 0.3, scale: 0.9 }}
            animate={{ 
              opacity: progress > (index + 1) * 20 ? 1 : 0.3,
              scale: progress > (index + 1) * 20 ? 1 : 0.9,
            }}
            transition={{ duration: 0.3 }}
            className="glass p-4 rounded-lg"
          >
            <stem.icon className="w-6 h-6 mx-auto mb-2 text-accent" />
            <p className="text-xs text-text-secondary">{stem.label}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
