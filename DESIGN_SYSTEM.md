# Design System Documentation

## Overview

DespuConnect follows a minimalist, premium design philosophy inspired by Linear, Notion, and Stripe Dashboard. The UI prioritizes clarity, trust, and intelligence for university students and faculty.

## Color System

### Light Mode
- **Background**: `#FAFAFA` - Near-white for calm, spacious feel
- **Cards**: `#FFFFFF` - Pure white for content separation
- **Text**: `#111111` - Near-black for excellent readability
- **Borders**: `#E5E7EB` - Soft gray for subtle separation
- **Accent**: `#6366F1` (Indigo) - Primary action color

### Dark Mode
- **Background**: `#0B0B0C` - Near-black for reduced eye strain
- **Cards**: `#121214` - Slightly lighter for depth
- **Text**: `#EDEDED` - Off-white for comfortable reading
- **Borders**: `#1F2937` - Subtle gray for boundaries
- **Accent**: `#818CF8` (Cool Blue) - Glowing accent

### Trust Indicators (Neutral Tones)
- **Low Risk**: Soft green (`#10B981`) - Calm, positive
- **Medium Risk**: Amber (`#F59E0B`) - Cautionary, not alarming
- **Flagged**: Soft red (`#EF4444`) - Used sparingly, never aggressive

## Typography

### Font Family
- **Primary**: Inter (via Next.js Google Fonts)
- **Weights**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semibold)

### Scale
- **H1**: 32-36px, Medium (500)
- **H2**: 24-28px, Medium (500)
- **H3**: 18-20px, Medium (500)
- **Body**: 15-16px, Regular (400)
- **Subtext**: 12-13px, Light (300)

### Usage Rules
- Headings: Medium weight for hierarchy
- Body: Regular for readability
- Metadata/Timestamps: Light weight for subtlety
- Fraud signals: Medium/Semibold (never bold-red)

## Spacing & Layout

### Border Radius
- **Default**: 8px
- **Medium**: 10px
- **Large**: 12px

### Padding
- **Generous**: Consistent breathing room
- **Cards**: 24px (p-6)
- **Sections**: 32px (py-8)

### Grid System
- **Desktop**: 3-column layout (2/3 main, 1/3 sidebar)
- **Tablet**: 2-column layout
- **Mobile**: Single column with bottom navigation

## Components

### AI Badge
- Small, neutral indicator
- Icon + text label
- Color-coded by risk level
- Never aggressive or scary
- Used for content moderation (spam, inappropriate content, academic integrity)

### Post Card
- Clean white card with subtle border
- Hover: slight lift (translateY -2px)
- Avatar, title, excerpt, tags, comment count
- AI trust badge in header

### AI Insights Panel
- Sticky on desktop (right sidebar)
- Modal on mobile
- Explains AI content moderation analysis without being intimidating
- "Assistive intelligence" tone
- Focuses on community safety and academic integrity

### Comment System
- Clean indentation for replies
- Collapse/expand functionality
- Subtle divider lines
- Flagged comments: soft border highlight

### Navigation
- Sticky top navbar (desktop)
- Bottom navigation (mobile)
- Minimal, icon-focused

## Interaction States

### Hover
- Subtle opacity changes (0.9)
- Border color shifts to accent
- TranslateY -2px for cards

### Focus
- Ring-2 with accent color
- No heavy outlines

### Active
- Slight opacity reduction
- Maintains hover state

## Motion

### Principles
- Subtle and purposeful
- Opacity transitions: 200ms
- Transform: translateY 2-4px max
- No bouncy or excessive animations

### Transitions
- Background colors: 200ms ease-in-out
- Border colors: 200ms ease-in-out
- Opacity: 200ms ease-in-out
- Transform: 200ms ease-in-out

## Responsive Breakpoints

- **Mobile**: < 768px
  - Bottom navigation
  - AI insights as modal
  - Single column layout
  - Stacked components

- **Tablet**: 768px - 1024px
  - 2-column layouts
  - Sidebar becomes collapsible

- **Desktop**: > 1024px
  - 3-column layouts
  - Sticky sidebars
  - Full feature set

## Accessibility

### Color Contrast
- All text meets WCAG AA standards
- Trust indicators use sufficient contrast
- Dark mode maintains readability

### Keyboard Navigation
- All interactive elements focusable
- Logical tab order
- Clear focus indicators

### Screen Readers
- Semantic HTML
- ARIA labels where needed
- Alt text for avatars

## Design Principles

1. **Trust First**: AI features feel assistive, not policing
2. **Minimal**: No visual noise, clean layouts
3. **Premium**: High-quality feel without being flashy
4. **Intelligent**: UI reflects the academic, thoughtful audience
5. **Calm**: No aggressive warnings or alarming colors
6. **Professional**: Suitable for university students, faculty, and staff

## Microcopy Examples

### AI Insights
- "This content has been analyzed by our AI system for potential fraud indicators."
- "AI analysis helps maintain trust and quality in our community. This is assistive intelligence, not automated moderation."

### Authentication
- "Verified Email Required"
- "Only Google accounts with verified email addresses can access DespuConnect."

### Empty States
- "No discussions yet"
- "Be the first to start a conversation"

### Trust Badges
- "Low Risk"
- "Medium Risk"
- "Flagged"

## Component Hierarchy

```
RootLayout
├── ThemeProvider
├── Navbar
│   ├── Logo
│   ├── SearchBar
│   └── ThemeToggle
├── Main Content
│   ├── HomePage
│   │   ├── SortSelector
│   │   └── PostCard[]
│   ├── ThreadPage
│   │   ├── Thread Content
│   │   ├── Comments
│   │   └── AIInsightsPanel (desktop) / Modal (mobile)
│   ├── AuthPage
│   ├── ProfilePage
│   └── AdminPage
└── MobileNav (mobile only)
```

## Implementation Notes

### Tailwind Classes
- Use design system colors via `bg-light-*` / `dark:bg-dark-*`
- Typography via custom font sizes: `text-h1`, `text-body`, etc.
- Spacing via Tailwind scale: `p-6`, `gap-4`, etc.

### Dark Mode
- Implemented via `class` strategy
- ThemeProvider manages state
- Smooth transitions between modes

### State Management
- React hooks for local state
- Context API for theme
- Ready for global state (Zustand/Redux) if needed

