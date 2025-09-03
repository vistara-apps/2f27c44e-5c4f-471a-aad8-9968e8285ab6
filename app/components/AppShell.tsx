'use client';

import { ReactNode } from 'react';
import { TopNavigation } from './TopNavigation';
import { Sidebar } from './Sidebar';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'compact';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <TopNavigation />
      <div className="flex flex-1">
        <Sidebar variant={variant} />
        <main className="flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
