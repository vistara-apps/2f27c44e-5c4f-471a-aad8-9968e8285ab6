'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, MoreVertical, Mic, MicOff } from 'lucide-react';

interface Collaborator {
  id: string;
  name: string;
  avatar: string;
  active: boolean;
  speaking?: boolean;
}

interface CollaboratorListProps {
  collaborators: Collaborator[];
  variant?: 'avatars';
}

export function CollaboratorList({ collaborators, variant = 'avatars' }: CollaboratorListProps) {
  const [showInvite, setShowInvite] = useState(false);

  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold text-text-primary">Collaboration</h2>
        </div>
        <button
          onClick={() => setShowInvite(true)}
          className="p-2 bg-accent/20 hover:bg-accent/30 text-accent rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Active Collaborators */}
      <div className="flex-1">
        <div className="mb-4">
          <p className="text-sm text-text-secondary mb-3">
            Online ({collaborators.filter(c => c.active).length})
          </p>
          <div className="space-y-3">
            {collaborators.filter(c => c.active).map((collaborator, index) => (
              <motion.div
                key={collaborator.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-3 p-3 glass rounded-lg hover:bg-white/10 transition-colors"
              >
                {/* Avatar */}
                <div className="relative">
                  <div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white font-semibold"
                  >
                    {collaborator.name.charAt(0)}
                  </div>
                  {collaborator.active && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-bg rounded-full" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-text-primary truncate">
                    {collaborator.name}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {collaborator.speaking ? 'Speaking...' : 'Online'}
                  </p>
                </div>

                {/* Voice Status */}
                <button className="p-1 text-text-secondary hover:text-accent transition-colors">
                  {collaborator.speaking ? 
                    <Mic className="w-4 h-4" /> : 
                    <MicOff className="w-4 h-4" />
                  }
                </button>

                {/* More Options */}
                <button className="p-1 text-text-secondary hover:text-text-primary transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Offline Collaborators */}
        {collaborators.filter(c => !c.active).length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-text-secondary mb-3">
              Offline ({collaborators.filter(c => !c.active).length})
            </p>
            <div className="space-y-2">
              {collaborators.filter(c => !c.active).map((collaborator, index) => (
                <motion.div
                  key={collaborator.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3 p-2 opacity-60"
                >
                  <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-text-secondary text-sm font-medium">
                    {collaborator.name.charAt(0)}
                  </div>
                  <span className="text-sm text-text-secondary">
                    {collaborator.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Real-time Activity Feed */}
      <div className="mt-auto pt-4 border-t border-white/10">
        <p className="text-sm text-text-secondary mb-3">Recent Activity</p>
        <div className="space-y-2 text-xs">
          <div className="text-text-secondary">
            <span className="text-accent">Sarah</span> adjusted vocals volume
          </div>
          <div className="text-text-secondary">
            <span className="text-accent">Mike</span> added drum loop at 1:30
          </div>
          <div className="text-text-secondary">
            <span className="text-accent">You</span> muted bass track
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      {showInvite && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
          onClick={() => setShowInvite(false)}
        >
          <div
            className="glass p-6 rounded-xl w-80"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Invite Collaborators
            </h3>
            <input
              type="text"
              placeholder="Enter Farcaster username or wallet address"
              className="w-full p-3 bg-surface border border-white/10 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent"
            />
            <div className="flex space-x-3 mt-4">
              <button
                onClick={() => setShowInvite(false)}
                className="flex-1 py-2 border border-white/10 rounded-lg text-text-secondary hover:text-text-primary transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 py-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-colors">
                Send Invite
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
