# ZKEncrypt AI - Replit Project Guide

## Overview

ZKEncrypt AI is a production-ready Web3 DApp platform showcasing Fully Homomorphic Encryption (FHE) infrastructure for AI agents on Solana. The project consists of a marketing website and a functional DApp built with React, Express, featuring Solana wallet integration (Phantom, Solflare). The application demonstrates cutting-edge encryption technology with x402 micropayments through an engaging, animated interface with real FHE encryption/decryption capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing (single-page application)
- Framer Motion for sophisticated animations and transitions

**UI Component Library:**
- shadcn/ui component system with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- "New York" style variant configured for modern, clean aesthetics
- Extensive component library including dialogs, dropdowns, forms, cards, and more

**Design System:**
- Dark mode primary with cyberpunk/crypto-tech aesthetic
- Neon green (#D2FD84 / HSL 81 97% 76%) as primary accent color for CTAs and highlights
- Electric blue secondary accent for gradients
- Custom color palette defined via CSS variables for consistent theming
- Typography using Roboto throughout (clean, modern sans-serif)
- Logo: PNG image (Frame 1171274976_1760487531895.png)
- Three.js animated background with privacy-themed visual effects:
  - Rotating grid with neon green accent (#00ff88)
  - 1000-particle system with additive blending
  - Network connection lines representing encrypted data flow
  - Floating hexagonal torus rings symbolizing encryption/security
  - Graceful fallback to CSS gradient for non-WebGL environments
  - Proper memory management with full resource disposal on unmount

**State Management:**
- TanStack Query (React Query) for server state management
- React hooks for local component state
- Custom hooks for mobile detection and toast notifications
- Web3 Context for Solana wallet connection and network management

**Web3 Integration:**
- Solana wallet integration for blockchain interaction
- Phantom, Solflare, and other Solana wallet support
- Solana Mainnet (mainnet-beta) connectivity
- Automatic wallet connection and account detection
- Wallet event listeners for account changes and disconnection

**x402 Micropayments Integration (Production-Ready DApp):**
- Privacy gateway for AI agents with encrypted computation payments
- Micropayments under $0.01 for high-throughput operations on Solana (50k+ TPS)
- Encrypted Agent Economies: AI agents pay for FHE-secured oracles and ML models
- Shielded Micropayments: DeFi apps use x402 for private swaps with encrypted amounts
- Hybrid Privacy Rails: x402 combined with ZK-SNARKs for verifiable yet blinded receipts
- Open-source monetization through pay-per-inference models
- Revenue streams benefit ecosystem with transparent fee structures

**DApp Features (client/src/pages/dapp.tsx):**
- Tab-based navigation with 5 feature sections:
  1. FHE Encryption: Encrypt/decrypt data using Solana-native hex encoding (no EVM-style 0x prefix)
  2. x402 Payments: Send privacy-preserving micropayments with Solana address validation and ZK-proof verification
  3. AI Oracle: Query encrypted AI oracles with dynamically generated Solana addresses in responses
  4. Private Swap: Execute shielded DeFi swaps with user-input receive addresses (Solana or EVM format)
  5. Receipts: View payment history with recipient addresses and Solana-style transaction signatures
- Real-time stats tracking with localStorage persistence (payments, oracle calls, swaps, fees saved)
- Production-ready validation:
  - Solana addresses: base58 format, 32-44 characters
  - EVM addresses: 0x prefix + 40 hex characters (for USDC/USDT/SOL flexibility)
  - Amount limits: positive numbers up to 1,000,000
  - Input sanitization and error messages
- Payment history tracking:
  - Recipient addresses stored and displayed for all transactions
  - Solana-style transaction signatures (base36 encoding, no 0x prefix)
  - Address formatting for readability (shortened display for long addresses)
- Robust error handling with user-friendly messages
- Defensive localStorage parsing with graceful fallbacks
- Functional state updates to prevent race conditions
- Mobile-first responsive design with breakwords and flexible layouts
- Unified Connect Wallet button in navbar (responsive: "Connect Wallet" on desktop, "Connect" on mobile)

### Backend Architecture

**Server Framework:**
- Express.js running on Node.js with ESM module support
- TypeScript for type safety across the stack
- Vite middleware integration in development for seamless full-stack development

**Development vs Production:**
- Development: Vite dev server with HMR, runtime error overlay, and Replit-specific plugins
- Production: Pre-built static assets served by Express with esbuild bundling

**API Structure:**
- RESTful API pattern with `/api` prefix for all endpoints
- Modular route registration system (routes.ts)
- Centralized error handling middleware
- Request/response logging for API routes only

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using JavaScript Map for user data
- IStorage interface pattern for abstraction and future extensibility
- User schema defined with Drizzle ORM for PostgreSQL compatibility

**Database Configuration:**
- Drizzle ORM configured for PostgreSQL (via @neondatabase/serverless)
- Schema-first approach with Drizzle-Zod for runtime validation
- Migration system ready (drizzle-kit with `db:push` script)
- Connection string via DATABASE_URL environment variable

**Planned Schemas:**
- Newsletter subscriptions with email validation
- Contact form submissions with validation rules
- User authentication system (template included but not implemented)

### External Dependencies

**Third-Party UI Libraries:**
- Radix UI: Comprehensive set of accessible, unstyled component primitives (@radix-ui/react-*)
- Framer Motion: Animation library for smooth, performant transitions
- Lucide React: Icon library for consistent iconography
- Embla Carousel: Touch-friendly carousel/slider component
- CMDK: Command palette/search component
- Vaul: Drawer/bottom sheet component

**Development Tools:**
- Replit-specific plugins: Cartographer, Dev Banner, Runtime Error Modal
- ESBuild: Fast JavaScript bundler for production builds
- TSX: TypeScript execution for development server
- Drizzle Kit: Database migration and introspection tool

**CSS & Styling:**
- Tailwind CSS with PostCSS and Autoprefixer
- Class Variance Authority (CVA): Type-safe component variant management
- clsx & tailwind-merge: Utility for conditional className composition

**Database & Session:**
- @neondatabase/serverless: Neon PostgreSQL serverless driver
- connect-pg-simple: PostgreSQL session store (configured but not actively used)

**Form Handling:**
- React Hook Form: Performant form library with minimal re-renders
- @hookform/resolvers: Schema validation integration
- Zod: TypeScript-first schema validation

**Utility Libraries:**
- date-fns: Modern date utility library
- nanoid: Secure, URL-friendly unique ID generator

### Key Architectural Decisions

**Monorepo Structure:**
- Shared schema definitions between client and server (`/shared`)
- Type safety across the full stack via TypeScript path aliases
- Centralized configuration for components, Tailwind, and build tools

**Component Organization:**
- Atomic design pattern with reusable UI components in `/client/src/components/ui`
- Page-level components in `/client/src/pages`:
  - home.tsx: Main landing page with features, technology sections
  - dapp.tsx: Functional DApp with FHE encryption and x402 payments
  - blog.tsx: ZKPaySphere announcement and feature details
  - docs.tsx: Documentation and guides
- Custom hooks in `/client/src/hooks`
- Utility functions in `/client/src/lib`

**Blog Section:**
- **Blog Listing Page (client/src/pages/blog-listing.tsx):**
  - Main blog page accessible at /blog route
  - Grid layout with article cards (2 columns on desktop, 1 on mobile)
  - Each card displays: banner image, date, title, description, "Read Article" CTA
  - Banner images: ZKPaySphere uses Twitter post - 38_1762295098752.png, FHE uses Twitter post - 44_1762378682157.png
  - Hover effects: border color transition, image zoom, spacing changes
  - Interactive dot background matching main site aesthetic
  - All cards have proper data-testid attributes for testing

- **ZKPaySphere Article (client/src/pages/blog-zkpaysphere.tsx):**
  - Accessible at /blog/zkpaysphere
  - Comprehensive article about ZKPaySphere Autonomous Payment Intelligence Platform
  - Hero banner image (Twitter post - 38_1762295098752.png)
  - Detailed content sections:
    - Introduction (4 comprehensive paragraphs):
      * ZKPaySphere as groundbreaking blockchain payment infrastructure
      * Intelligent intermediary layer for AI agent financial interactions
      * Self-evolving architecture with machine learning capabilities
      * Support for emerging autonomous agent economy
    - SDK Integration features:
      * Intelligent Cost Optimization: AI agents dynamically evaluate payment routes across blockchains with FHE-encrypted decision models
      * Lightning-Fast Transaction Processing: x402 settlements in <400ms with zero-knowledge proof validation
      * Privacy-Preserving Risk Assessment: Real-time compliance monitoring with FHE-encrypted analytical frameworks
    - Key Features:
      * Encrypted Payment Pathfinding: Homomorphic computation for optimal routing on encrypted data
      * Multi-Chain Compatibility: Native support for heterogeneous blockchain environments (Solana, EVM chains, L2s)
      * Transparent Transaction Verification: Cryptographic audit trails on x402scan.com with selective disclosure
    - CTA section - "COMING SOON" badge:
      * "Follow Development Updates" button → Twitter link (https://x.com/ZKEncrypt_AI)
      * "Join Our Community" button → X Community link (https://x.com/i/communities/1984974913162432927)

- **FHE Production Article (client/src/pages/blog-fhe.tsx):**
  - Accessible at /blog/fhe-production-solana
  - Article about ZKEncrypt AI as first-mover in production FHE on Solana
  - Hero banner image (Twitter post - 44_1762378682157.png)
  - Content sections:
    - Introduction (4 comprehensive paragraphs):
      * FHE as pinnacle of cryptographic achievement
      * Elimination of vulnerability during computation
      * ZKEncrypt AI as pioneering production-ready FHE infrastructure currently in advanced development
      * High-performance on Solana blockchain with comprehensive, battle-tested system design
    - Comparison Table (4 security challenges):
      * Data exposure during computation: Legacy decrypt→process→re-encrypt vs TFHE-rs lattice operations
      * Oracle trust dependencies: Plaintext API calls vs FHE-encrypted endpoints
      * ZK performance limitations: ZK proofs for verification only vs Hybrid FHE-ZK with Groth16
      * Blockchain scalability: On-chain re-execution vs Off-chain FHE workers
    - Technical Architecture (4 features):
      * TFHE-rs Lattice Cryptography with 128-bit security
      * Hybrid FHE-ZK Verification System with <200ms proof generation
      * Solana-Native Integration with 1M+ daily operations
      * Encrypted AI Oracle Infrastructure for OpenAI/Claude/Gemini
    - CTA section - "COMING SOON" badge:
      * "Follow Development Updates" button → Twitter link (https://x.com/ZKEncrypt_AI)
      * "Join Our Community" button → X Community link (https://x.com/i/communities/1984974913162432927)

- **Navigation Structure:**
  - /blog → Blog listing page with all article cards
  - /blog/zkpaysphere → ZKPaySphere article
  - /blog/fhe-production-solana → FHE production article
  - Blog listing has "Back to Home" button
  - Individual articles have "Back to Blog" button
  - Blog link added to home page footer (first item in 5-column grid)
  - All pages feature consistent navbar and interactive dot backgrounds
  - Mobile-responsive design with break-words throughout
  - All interactive elements have proper data-testid attributes

**Styling Philosophy:**
- Dark-first design system with high contrast for accessibility
- Consistent spacing using Tailwind's spacing scale (4, 8, 12, 16, 20, 24, 32)
- Elevation system with hover and active states (`hover-elevate`, `active-elevate-2`)
- Border treatments using CSS custom properties for theming flexibility

**Performance Optimizations:**
- Static asset pre-building for production
- Code splitting via dynamic imports (Replit plugins only in development)
- Optimized re-renders through React Query caching
- Minimal dependency footprint where possible

**Future Extensibility:**
- Storage interface pattern allows easy swap from in-memory to PostgreSQL
- Newsletter and contact form schemas ready for backend implementation
- Authentication system template present but inactive
- Migration system configured for schema evolution

### Mobile Responsiveness

**Comprehensive Mobile-First Implementation:**
- All documentation page headings fully responsive with sm: breakpoints
  - h1: `text-3xl sm:text-4xl` with `break-words`
  - h2: `text-xl sm:text-2xl` with `break-words`
  - h3 (large): `text-lg sm:text-xl` with `break-words`
  - h3 (base): `text-base sm:text-lg` with `break-words`
  - h4: `text-sm sm:text-base` with `break-words`
- Navigation button optimizations:
  - Previous/Next buttons use flex column on mobile, flex row on desktop
  - Section titles truncated on mobile with ellipsis
  - Icon-only Home button on mobile, full text on desktop
  - "DApp" shortened button text on mobile vs "Enter DApp" on desktop
- DApp mobile navbar optimizations:
  - Truncated wallet addresses on mobile
  - Responsive network badge and connection status
  - Mobile-friendly Connect Wallet button sizing
- All text content uses `break-words` to prevent overflow
- Code blocks have `overflow-x-auto` for horizontal scrolling
- Responsive breakpoints: Mobile (< 640px), Desktop (≥ 640px)