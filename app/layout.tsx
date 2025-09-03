import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'RemixFlow - AI Music Remixing Platform',
  description: 'Unleash your inner DJ: Remix, collaborate, and share music effortlessly on Base.',
  keywords: 'music, remix, AI, collaboration, Web3, Base',
  authors: [{ name: 'RemixFlow Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="gradient-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
