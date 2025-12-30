# DespuConnect

A modern, minimalist discussion forum with AI-assisted content moderation for university students and faculty.

## Overview

DespuConnect is designed for academic discussions with built-in AI content moderation and trust scoring. It focuses on trust, clarity, and intelligence for university students, faculty, and staff to connect, share knowledge, and collaborate.

## Features

- **AI Content Moderation**: Built-in risk scoring and pattern detection for spam, inappropriate content, and academic integrity violations
- **Trust Indicators**: Visual badges showing content trust levels (Low Risk, Medium Risk, Flagged)
- **Clean UI**: Minimalist design with premium aesthetics
- **Dark/Light Mode**: Seamless theme switching
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Google Authentication**: University email-verified access only
- **Admin Dashboard**: Moderator tools for content management and community safety

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database ORM**: Prisma (configured, ready for schema)
- **Auth**: NextAuth.js (ready for Google Sign-In integration)
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Design System

### Typography
- **Primary Font**: Inter
- **Headings**: Medium weight (500-600)
- **Body**: Regular (400)
- **Metadata**: Light/Thin (300)

### Colors
- **Light Mode**: Near-white backgrounds (#FAFAFA), pure white cards
- **Dark Mode**: Near-black backgrounds (#0B0B0C), subtle card colors
- **Accents**: Muted indigo/violet/cyan (light), cool blue/purple (dark)
- **Trust Indicators**: Neutral tones (soft green, amber, soft red)

### Principles
- No heavy shadows → borders + spacing
- Rounded corners: 8-12px
- Generous padding
- Subtle motion (opacity, translateY 2-4px)
- Grid-based layouts

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
# Create .env.local
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
DATABASE_URL=your-database-url
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── admin/          # Admin dashboard
│   ├── auth/           # Authentication page
│   ├── profile/        # User profiles
│   ├── thread/         # Discussion threads
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home/Feed page
│   └── globals.css     # Global styles
├── components/
│   ├── ai-badge.tsx           # Trust indicator badge
│   ├── ai-insights-panel.tsx  # AI insights sidebar
│   ├── comment.tsx            # Comment component
│   ├── mobile-nav.tsx         # Mobile navigation
│   ├── navbar.tsx             # Top navigation
│   ├── post-card.tsx          # Post preview card
│   ├── search-bar.tsx         # Search component
│   ├── sort-selector.tsx      # Sort dropdown
│   ├── tag-pill.tsx           # Tag component
│   ├── theme-provider.tsx     # Theme context
│   └── toast.tsx              # Toast notifications
├── lib/
│   └── utils.ts        # Utility functions
└── tailwind.config.ts  # Tailwind configuration
```

## Core Screens

### Home / Feed
- Clean feed of discussions
- Post cards with AI trust indicators
- Sorting options (Latest, Most Trusted, Most Discussed, AI-Recommended)

### Thread / Discussion
- Main content area with post and comments
- Sticky AI Insights Panel (desktop)
- Mobile modal for AI insights
- Collapsible comment threads

### Authentication
- Google Sign-In integration
- Email verification requirement
- Minimal, clean design

### User Profile
- Avatar and verified email indicator
- AI Trust History timeline
- Posts and comments
- Reputation indicators

### Admin Dashboard
- High-risk post monitoring
- New user tracking
- Activity spike detection
- One-click moderation actions

## AI Content Moderation

The AI system analyzes content for:
- Spam and suspicious links
- Repetitive behavior patterns
- Bot-like posting patterns
- Academic integrity violations (e.g., essay writing services)
- Account age vs. activity anomalies
- Posting velocity

Trust levels are displayed as neutral badges (not aggressive warnings) to maintain a calm, assistive intelligence feel while keeping the community safe.

## Next Steps

1. **Database Setup**: Configure Prisma schema and run migrations
2. **Authentication**: Set up NextAuth with Google provider
3. **AI Integration**: Connect fraud detection API/service
4. **Content Management**: Implement post creation and editing
5. **Real-time Updates**: Add WebSocket support for live discussions

## Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## License

MIT

