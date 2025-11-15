# ZKEncrypt AI - Replit Project Guide

## Overview

ZKEncrypt AI is a production-ready Web3 DApp platform on Solana, demonstrating Fully Homomorphic Encryption (FHE) for AI agents. The project includes a marketing website and a functional DApp built with React and Express. It features Solana wallet integration and showcases FHE capabilities with x402 micropayments through an engaging, animated interface. The platform aims to enable encrypted agent economies, allowing AI agents to pay for FHE-secured oracles and ML models, and DeFi apps to use x402 for private swaps.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

The frontend is a React 18 TypeScript application using Vite, Wouter for routing, and Framer Motion for animations. It leverages `shadcn/ui` with Radix UI primitives and Tailwind CSS for a "New York" style dark theme with cyberpunk aesthetics, neon green accents, and a Three.js animated background. State management is handled by TanStack Query for server state and React hooks for local state. Web3 integration includes Solana wallet support (Phantom, Solflare) for Mainnet connectivity. The DApp features tab-based navigation for FHE Encryption, x402 Payments, AI Oracle, Private Swap, and Receipts, all with real-time stats, robust validation, and a mobile-first responsive design.

### Backend

The backend uses Express.js with Node.js and TypeScript. It follows a RESTful API pattern with modular routes, centralized error handling, and request/response logging. The development environment uses Vite middleware for HMR, while production serves pre-built static assets.

### Data Storage

Currently, in-memory storage is used via JavaScript Map, abstracted by an `IStorage` interface. The system is configured for PostgreSQL using Drizzle ORM and `@neondatabase/serverless`, with a schema-first approach and Drizzle-Zod for validation. Planned schemas include newsletter subscriptions and contact form submissions.

### Key Architectural Decisions

The project utilizes a monorepo structure with shared schema definitions and TypeScript for full-stack type safety. Components are organized using an atomic design pattern. The DApp and marketing site are separated into distinct pages. The design emphasizes a dark-first theme with high contrast, consistent spacing, and elevation systems. Performance is optimized through static asset pre-building, code splitting, and React Query caching.

## External Dependencies

### Third-Party UI Libraries

- **Radix UI**: Accessible component primitives.
- **Framer Motion**: Animation library.
- **Lucide React**: Icon library.
- **Embla Carousel**: Touch-friendly carousel.
- **CMDK**: Command palette.
- **Vaul**: Drawer/bottom sheet component.

### Database & Session

- **@neondatabase/serverless**: Neon PostgreSQL serverless driver.

### Form Handling

- **React Hook Form**: Performant form library.
- **@hookform/resolvers**: Schema validation integration.
- **Zod**: TypeScript-first schema validation.

### Utility Libraries

- **date-fns**: Date utility library.
- **nanoid**: Secure, URL-friendly unique ID generator.

## Pages & Features

### Brand Assets Page

- **Location**: client/src/pages/brand-assets.tsx
- **Route**: /brand
- **Purpose**: Official brand resources for consistent brand representation

**Sections:**

1. **Logos**: High-resolution ZKEncrypt AI logos (PNG format)
2. **Color Palette**: Official brand colors with HEX and HSL values
   - Primary Green: #D2FD84 (HSL: 81 97% 76%)
   - Background Black: #000000
   - White: #FFFFFF
   - White/60: Semi-transparent text
   - Primary/20: Subtle backgrounds and borders
3. **Typography**: Official fonts with weights and usage guidelines
   - Orbitron: Headings, logos, accent text (Regular 400, Medium 500, Bold 700, Black 900)
   - Share Tech Mono: Body text, code, technical content (Regular 400)
4. **Usage Guidelines**: Do's and Don'ts for brand usage
   - Clear spacing requirements
   - Color usage rules
   - Logo modification restrictions

**Features:**
- Visual color swatches with usage descriptions
- Font examples with live preview
- Green/red coded guidelines (Do's vs Don'ts)
- Mobile-responsive design
- Consistent dark theme with neon green accents

### IQ Page (AI Chatbot)

- **Location**: client/src/pages/iq.tsx
- **Route**: /iq
- **Purpose**: AI-powered chatbot interface using AIDEN for answering questions about ZKEncrypt AI

**Features:**
- Embedded AIDEN chatbot iframe with custom ZKEncrypt AI branding
- Responsive design: 350px height on mobile, scales up to 650px on desktop
- Custom color scheme matching brand (neon green #d2fd84 header, black cards)
- Info card explaining chatbot capabilities
- Three feature cards highlighting: Real-time Answers, Multi-Source Knowledge, 24/7 Availability
- Knowledge sources include: IQ Wiki, CoinGecko, DefiLlama, DeBank, Frax, IQ Docs, AIDEN, Etherscan, ICP API, IQ AI
- Full data-testid coverage for testing
- Back to Home button for easy navigation

### Blog Section

- **Blog Listing**: /blog - Grid of article cards with banners and descriptions

**Published Articles:**
1. **ZKEncrypt AI vs Zama** (/blog/zkencrypt-vs-zama) - November 15, 2025
   - Comprehensive comparison between cryptographic primitives and protocol infrastructure
   - Details how ZKEncrypt AI extends Zama's TFHE-rs into production-ready Solana infrastructure
   - Covers technical architecture, market positioning, and ecosystem benefits
   - Full comparison table showing infrastructure layer advantages

2. **ZKPaySphere Article** (/blog/zkpaysphere) - November 2025
   - Autonomous Payment Intelligence Platform announcement
   
3. **FHE Article** (/blog/fhe-production-solana) - November 2025
   - Production FHE on Solana technical overview

- All articles feature Twitter and Community CTAs with correct links (@ZKEncrypt_AI)

### Countdown Page (Dashboard Launch)

- **Location**: client/src/pages/countdown.tsx
- **Route**: /app
- **Purpose**: Live countdown timer for dashboard launch announcement

**Features:**
- Real-time countdown to Monday, November 17, 2025 at 15:00 UTC
- Four timer segments: Days, Hours, Minutes, Seconds
- Launch date and time display with Calendar and Clock icons
- Three feature preview cards: FHE Encryption, x402 Payments, Private AI
- Animated transitions with Framer Motion
- Interactive hover effects on timer cards with glow animations
- Auto-switches to "LIVE NOW" when countdown reaches zero
- CTA buttons: "Get Notified on Twitter" (pre-launch) / "Launch Dashboard" (post-launch)
- Mobile-responsive grid layout (2x2 on mobile, 1x4 on desktop)
- Consistent ZKEncrypt AI branding (neon green accents, dark theme, cyber aesthetic)
- Full data-testid coverage for testing

**Technical Implementation:**
- Uses JavaScript Date object for UTC timezone handling
- setInterval updates every 1000ms for real-time accuracy
- Conditional rendering based on timeLeft.total value
- InteractiveDots background component for visual consistency

### Navigation

- **Navbar**: Dashboard, IQ, Blog, Documentation, GitHub links (on large screens)
- **Footer**: Blog, Brand Assets, Docs, GitHub, Contact, Twitter (6-column grid)
- All pages feature consistent navbar with logo and navigation links