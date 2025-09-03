'use client';

import { useState } from 'react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Identity } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';
import { Search, Bell, Settings, HelpCircle } from 'lucide-react';

export function TopNavigation() {
  const { address } = useAccount();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <nav className="h-16 glass border-b border-white/10 px-6 flex items-center justify-between">
      <div className="flex items-center space-x-8">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">R</span>
          </div>
          <h1 className="text-xl font-bold text-text-primary">RemixFlow</h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          <button className="text-text-primary hover:text-accent transition-colors">
            Home
          </button>
          <button className="text-text-secondary hover:text-text-primary transition-colors">
            Studio
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search tracks, artists, or remixes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface/50 border border-white/10 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center space-x-4">
        <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
          <HelpCircle className="w-5 h-5" />
        </button>
        <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        
        {/* Wallet Connection */}
        <div className="ml-4">
          {address ? (
            <Identity address={address}>{address}</Identity>
          ) : (
            <ConnectWallet />
          )}
        </div>
      </div>
    </nav>
  );
}
