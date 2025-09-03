'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, Pause, Save, Share, Users } from 'lucide-react';
import { StemSeparator } from './StemSeparator';
import { ArrangeGrid } from './ArrangeGrid';
import { CollaboratorList } from './CollaboratorList';
import { ExportButton } from './ExportButton';

interface MainStudioProps {
  project: any;
  onBack: () => void;
}

export function MainStudio({ project, onBack }: MainStudioProps) {
  const [stems, setStems] = useState<any[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(180); // 3 minutes default
  const [arrangement, setArrangement] = useState<any[]>([]);
  const [collaborators] = useState([
    { id: '1', name: 'Sarah', avatar: '/avatars/sarah.jpg', active: true },
    { id: '2', name: 'Mike', avatar: '/avatars/mike.jpg', active: true },
    { id: '3', name: 'Alex', avatar: '/avatars/alex.jpg', active: false },
  ]);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentTime(prev => Math.min(prev + 1, duration));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, duration]);

  const handleStemsGenerated = (generatedStems: any[]) => {
    setStems(generatedStems);
  };

  const handleArrangementChange = (newArrangement: any[]) => {
    setArrangement(newArrangement);
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Studio Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="h-16 glass border-b border-white/10 px-6 flex items-center justify-between"
      >
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-text-primary">
              {project?.name || 'Untitled Remix'}
            </h1>
            <p className="text-sm text-text-secondary">
              Created {new Date(project?.createdAt || Date.now()).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 bg-surface/50 border border-white/10 rounded-lg text-text-primary hover:bg-surface transition-colors flex items-center space-x-2">
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
          <ExportButton
            variant="primary"
            arrangement={arrangement}
            stems={stems}
          />
          <button className="px-4 py-2 bg-surface/50 border border-white/10 rounded-lg text-text-primary hover:bg-surface transition-colors flex items-center space-x-2">
            <Share className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
      </motion.header>

      <div className="flex-1 flex">
        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Playback Controls */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="h-20 glass border-b border-white/10 px-6 flex items-center justify-between"
          >
            <div className="flex items-center space-x-4">
              <button
                onClick={togglePlayback}
                className="w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-full flex items-center justify-center text-white hover:shadow-focus transition-all duration-200"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
              </button>
              
              <div className="flex items-center space-x-2">
                <span className="text-text-primary font-mono text-sm">
                  {formatTime(currentTime)}
                </span>
                <div className="w-64 h-2 bg-surface rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-1000"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
                <span className="text-text-secondary font-mono text-sm">
                  {formatTime(duration)}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-text-secondary text-sm">BPM:</span>
                <span className="text-text-primary font-mono">120</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-text-secondary text-sm">Key:</span>
                <span className="text-text-primary font-mono">C</span>
              </div>
            </div>
          </motion.div>

          {/* Content Area */}
          <div className="flex-1 p-6 space-y-6 overflow-auto">
            {/* Stem Separation */}
            {stems.length === 0 && project?.audioFile && (
              <StemSeparator
                audioFile={project.audioFile}
                onStemsGenerated={handleStemsGenerated}
                variant="processing"
              />
            )}

            {/* Arrangement Grid */}
            {stems.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <ArrangeGrid
                  stems={stems}
                  arrangement={arrangement}
                  onArrangementChange={handleArrangementChange}
                  currentTime={currentTime}
                  duration={duration}
                  variant="beatLoop"
                />
              </motion.div>
            )}
          </div>
        </div>

        {/* Collaboration Panel */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="w-80 glass border-l border-white/10"
        >
          <CollaboratorList
            collaborators={collaborators}
            variant="avatars"
          />
        </motion.aside>
      </div>
    </div>
  );
}
