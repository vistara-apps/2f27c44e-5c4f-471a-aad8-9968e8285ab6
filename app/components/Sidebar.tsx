'use client';

import { useState } from 'react';
import { 
  Music, 
  Home, 
  Upload, 
  Users, 
  Headphones, 
  Star, 
  History, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  variant?: 'default' | 'compact';
}

export function Sidebar({ variant = 'default' }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(variant === 'compact');

  const menuItems = [
    { icon: Home, label: 'Home', href: '/', active: true },
    { icon: Upload, label: 'Upload', href: '/upload' },
    { icon: Music, label: 'My Remixes', href: '/remixes' },
    { icon: Users, label: 'Collaborations', href: '/collaborations' },
    { icon: Headphones, label: 'Audio Library', href: '/library' },
    { icon: Star, label: 'Favorites', href: '/favorites' },
    { icon: History, label: 'Recent', href: '/recent' },
    { icon: Settings, label: 'Settings', href: '/settings' },
  ];

  return (
    <aside className={cn(
      'glass border-r border-white/10 transition-all duration-300 flex flex-col',
      collapsed ? 'w-16' : 'w-64'
    )}>
      {/* Collapse Toggle */}
      <div className="flex justify-end p-4">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 text-text-secondary hover:text-text-primary transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-4 pb-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.label}>
              <button
                className={cn(
                  'w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200',
                  item.active
                    ? 'bg-accent/20 text-accent border border-accent/30'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                )}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Projects Section */}
      {!collapsed && (
        <div className="px-4 pb-4 border-t border-white/10 pt-4">
          <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wide mb-3">
            Recent Projects
          </h3>
          <ul className="space-y-2">
            {['Summer Vibes Remix', 'Chill Beats v2', 'Collab with @alex'].map((project) => (
              <li key={project}>
                <button className="w-full text-left px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-surface/30 rounded transition-colors">
                  {project}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
