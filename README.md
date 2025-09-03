# RemixFlow - AI Music Remixing Base Mini App

RemixFlow is a cutting-edge Base Mini App that empowers users to creatively remix music using AI-powered stem separation, real-time collaboration, and seamless sharing capabilities.

## Features

### 🎵 AI Stem Separation
- Leverage AI to isolate vocals, drums, bass, and instruments from any uploaded audio track
- Provides clean stems for professional remixing capabilities
- Supports MP3, WAV, FLAC, M4A, and OGG formats up to 50MB

### 🎛️ Intuitive Remix Studio
- Drag-and-drop interface for arranging stems and creating loops
- Visual waveform representation with beat-sync capabilities
- Real-time audio controls (mute, solo, volume adjustment)
- Professional timeline with precise timing controls

### 👥 Real-time Collaboration
- Work on remixes simultaneously with other creators
- Live cursor tracking and activity feeds
- Voice chat integration for seamless communication
- Permission-based access control

### 📤 Seamless Sharing & Export
- One-click export to MP3, WAV, or individual stems
- Direct sharing to social platforms and music communities
- IPFS-based decentralized storage for your creations
- Integration with Audius for music distribution

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Animation**: Framer Motion
- **Web3**: OnchainKit, Wagmi, Viem
- **Backend**: Supabase (Database, Auth, Real-time)
- **AI Processing**: OpenAI API via OpenRouter
- **Storage**: Pinata (IPFS)
- **Audio**: Web Audio API

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd remixflow
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Fill in your API keys and configuration in `.env.local`:
- Supabase: Database and real-time features
- OnchainKit: Base blockchain integration  
- OpenAI/OpenRouter: AI stem separation
- Pinata: IPFS storage for audio files

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── components/          # React components
│   ├── AppShell.tsx    # Main app layout
│   ├── AudioUploader.tsx # File upload interface
│   ├── StemSeparator.tsx # AI processing component
│   ├── ArrangeGrid.tsx # Remix arrangement interface
│   ├── CollaboratorList.tsx # Real-time collaboration
│   └── ExportButton.tsx # Export functionality
├── lib/                # Utility libraries
│   ├── supabase.ts    # Database operations
│   ├── openai.ts      # AI processing
│   ├── pinata.ts      # IPFS storage
│   └── utils.ts       # Helper functions
├── providers.tsx      # Web3 and app providers
├── globals.css        # Global styles
└── page.tsx          # Main app page
```

## Features Implementation

### User Onboarding Flow
1. User connects wallet via OnchainKit
2. Upload audio file or select from library
3. AI processes and separates stems
4. Drag-and-drop arrangement interface
5. Real-time collaboration with invited users
6. Export and share finished remixes

### Data Model
- **Users**: Wallet-based identity with Farcaster integration
- **RemixProjects**: Audio files with separated stems data  
- **RemixVersions**: Different arrangements of the same project
- **Collaborators**: Permission-based project access

### AI Integration
- OpenAI API for audio analysis and stem separation suggestions
- Custom waveform generation and visualization
- Intelligent remix arrangement recommendations

## Contributing

We welcome contributions! Please see our contributing guidelines and code of conduct.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please join our community or open an issue on GitHub.

---

Built with ❤️ for the Base ecosystem and music creators everywhere.
