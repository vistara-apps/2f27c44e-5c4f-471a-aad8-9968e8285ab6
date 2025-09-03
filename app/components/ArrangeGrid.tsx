'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Headphones } from 'lucide-react';
import * as Slider from '@radix-ui/react-slider';

interface ArrangeGridProps {
  stems: any[];
  arrangement: any[];
  onArrangementChange: (arrangement: any[]) => void;
  currentTime: number;
  duration: number;
  variant?: 'beatLoop';
}

export function ArrangeGrid({ 
  stems, 
  arrangement, 
  onArrangementChange, 
  currentTime, 
  duration,
  variant = 'beatLoop'
}: ArrangeGridProps) {
  const [selectedStem, setSelectedStem] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleStemToggle = (stemId: string, property: 'muted' | 'solo') => {
    // Update stem properties
    // This would integrate with audio engine
  };

  const handleVolumeChange = (stemId: string, volume: number[]) => {
    // Update stem volume
    // This would integrate with audio engine
  };

  const timelineMarks = Array.from({ length: Math.ceil(duration / 10) }, (_, i) => i * 10);

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">Arrangement</h2>
        <div className="flex items-center space-x-4">
          <button className="text-text-secondary hover:text-accent transition-colors">
            Loop
          </button>
          <button className="text-text-secondary hover:text-accent transition-colors">
            Snap to Grid
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-4 relative">
        <div className="flex justify-between text-xs text-text-secondary mb-2">
          {timelineMarks.map(time => (
            <span key={time}>{Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}</span>
          ))}
        </div>
        <div className="h-1 bg-surface rounded-full relative">
          <motion.div
            className="absolute top-0 w-1 h-6 bg-accent rounded-full -translate-y-2"
            style={{ left: `${(currentTime / duration) * 100}%` }}
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </div>
      </div>

      {/* Stems and Arrangement */}
      <div className="space-y-4" ref={gridRef}>
        {stems.map((stem, stemIndex) => (
          <motion.div
            key={stem.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: stemIndex * 0.1 }}
            className="flex items-center space-x-4"
          >
            {/* Stem Controls */}
            <div className="w-48 flex items-center space-x-3 p-3 glass rounded-lg">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" 
                   style={{ backgroundColor: stem.color + '20' }}>
                <stem.icon className="w-4 h-4" style={{ color: stem.color }} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-text-primary text-sm truncate">
                  {stem.name}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <button
                    onClick={() => handleStemToggle(stem.id, 'muted')}
                    className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                      stem.muted 
                        ? 'bg-red-500/20 text-red-400' 
                        : 'bg-surface hover:bg-accent/20 text-text-secondary hover:text-accent'
                    }`}
                  >
                    {stem.muted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                  </button>
                  <button
                    onClick={() => handleStemToggle(stem.id, 'solo')}
                    className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                      stem.solo 
                        ? 'bg-accent/20 text-accent' 
                        : 'bg-surface hover:bg-accent/20 text-text-secondary hover:text-accent'
                    }`}
                  >
                    <Headphones className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Volume Slider */}
            <div className="w-20">
              <Slider.Root
                className="relative flex items-center h-5 w-full"
                value={[stem.volume * 100]}
                onValueChange={(value) => handleVolumeChange(stem.id, value)}
                max={100}
                step={1}
              >
                <Slider.Track className="bg-surface relative grow rounded-full h-1">
                  <Slider.Range className="absolute bg-accent rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb 
                  className="block w-3 h-3 bg-accent shadow-focus rounded-full hover:bg-accent/80 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  aria-label="Volume"
                />
              </Slider.Root>
            </div>

            {/* Waveform/Pattern Area */}
            <div className="flex-1 h-16 bg-surface/30 rounded-lg relative overflow-hidden">
              {/* Waveform Visualization */}
              <div className="flex items-center h-full px-2">
                {stem.waveform.map((amplitude: number, i: number) => (
                  <div
                    key={i}
                    className="w-1 mx-px rounded-full waveform-bar"
                    style={{
                      backgroundColor: stem.color,
                      height: `${amplitude * 100}%`,
                      opacity: 0.6,
                      animationDelay: `${i * 0.05}s`,
                    }}
                  />
                ))}
              </div>

              {/* Beat Loop Indicators */}
              {variant === 'beatLoop' && (
                <div className="absolute inset-0 flex">
                  {Array.from({ length: 16 }, (_, i) => (
                    <div
                      key={i}
                      className="flex-1 border-l border-white/10 first:border-l-0"
                    />
                  ))}
                </div>
              )}

              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 w-px bg-accent opacity-80"
                style={{ left: `${(currentTime / duration) * 100}%` }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Arrangement Instructions */}
      {stems.length > 0 && arrangement.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 p-4 border border-dashed border-accent/30 rounded-lg text-center"
        >
          <p className="text-text-secondary">
            Drag and drop stems to create your arrangement, or use the controls above to mix in real-time
          </p>
        </motion.div>
      )}
    </div>
  );
}
