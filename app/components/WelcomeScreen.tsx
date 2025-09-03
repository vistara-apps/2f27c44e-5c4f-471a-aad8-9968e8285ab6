'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Mic, Users, Sparkles } from 'lucide-react';
import { AudioUploader } from './AudioUploader';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { useAccount } from 'wagmi';

interface WelcomeScreenProps {
  onStartRemixing: (project?: any) => void;
}

export function WelcomeScreen({ onStartRemixing }: WelcomeScreenProps) {
  const { address } = useAccount();
  const [showUploader, setShowUploader] = useState(false);

  const features = [
    {
      icon: Sparkles,
      title: 'AI Stem Separation',
      description: 'Isolate vocals, drums, bass, and instruments from any track',
    },
    {
      icon: Users,
      title: 'Real-time Collaboration',
      description: 'Work on remixes simultaneously with other creators',
    },
    {
      icon: Mic,
      title: 'Intuitive Interface',
      description: 'Drag-and-drop arrangement with professional tools',
    },
  ];

  const handleFileUploaded = (file: File) => {
    // Create a project from the uploaded file
    const project = {
      id: Date.now().toString(),
      name: file.name.replace(/\.[^/.]+$/, ""),
      audioFile: file,
      createdAt: new Date(),
    };
    onStartRemixing(project);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-4xl mx-auto mb-12"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center shadow-card"
        >
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-4xl">🎵</span>
          </div>
        </motion.div>

        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-text-primary via-accent to-primary bg-clip-text text-transparent">
          RemixFlow
        </h1>
        <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
          Unleash your inner DJ: Remix, collaborate, and share music effortlessly on Base.
        </p>

        {/* CTA Section */}
        {!address ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <p className="text-text-secondary mb-4">Connect your wallet to start remixing</p>
            <ConnectWallet />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <button
              onClick={() => setShowUploader(true)}
              className="px-8 py-4 bg-gradient-to-r from-accent to-primary text-white font-semibold rounded-lg hover:shadow-focus transition-all duration-200 flex items-center gap-2"
            >
              <Upload className="w-5 h-5" />
              Upload & Remix
            </button>
            <button className="px-8 py-4 bg-surface/50 border border-white/10 text-text-primary font-semibold rounded-lg hover:bg-surface transition-all duration-200">
              Browse Library
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16"
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
            className="glass rounded-lg p-6 text-center hover:bg-white/10 transition-all duration-300"
          >
            <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center">
              <feature.icon className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {feature.title}
            </h3>
            <p className="text-text-secondary text-sm">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Audio Uploader Modal */}
      {showUploader && (
        <AudioUploader
          onFileUploaded={handleFileUploaded}
          onClose={() => setShowUploader(false)}
        />
      )}

      {/* Floating Orb Animation */}
      <motion.div
        className="fixed top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 -z-10"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  );
}
