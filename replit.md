# ZKEncrypt AI - Replit Project Guide

## Overview

ZKEncrypt AI is a Web3 DApp platform with encryption API infrastructure designed for AI agents on Solana. The project consists of a marketing website and a functional DApp built with React, Express, featuring Solana wallet integration (Phantom, Solflare). 

**Current Implementation Status:**
- **Encryption**: AES-256-GCM authenticated encryption (production-ready mockup, NOT true FHE)
- **Backend**: Real encryption/decryption API endpoints using symmetric cryptography
- **FHE Integration**: Architecture ready for replacement with actual FHE libraries (TFHE-rs, Microsoft SEAL, Sunscreen FHE)
- **x402 Payments**: UI mockup (backend integration pending)
- **AI Oracle**: UI mockup (backend integration pending)
- **Private Swaps**: UI mockup (backend integration pending)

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
  1. FHE Encryption: **Production-ready encryption using AES-256-GCM** with backend API integration (/api/fhe/encrypt, /api/fhe/decrypt)
     - Real authenticated encryption (NOT hex encoding)
     - Secure key derivation with PBKDF2
     - IV and authentication tag management
     - API key authentication
     - Ready to swap with real FHE libraries (TFHE-rs, Microsoft SEAL)
  2. x402 Payments: Send privacy-preserving micropayments with Solana address validation (UI mockup - backend integration pending)
  3. AI Oracle: Query encrypted AI oracles (UI mockup - backend integration pending)
  4. Private Swap: Execute shielded DeFi swaps (UI mockup - backend integration pending)
  5. Receipts: View payment history with localStorage persistence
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

**FHE Endpoints Page (client/src/pages/fhe.tsx):**
- Comprehensive API documentation for encryption endpoints (AES-256-GCM mockup)
- Base URL: https://zk-labs.network/fhe
- Authentication guide with X-API-Key header format
- Three main API endpoints with full documentation:
  1. POST /encrypt - Encrypt data using AES-256-GCM authenticated encryption
  2. POST /decrypt - Decrypt AES-256-GCM encrypted data
  3. POST /compute - Compute operations (DEMO: decrypts server-side, NOT homomorphic)
- Clear warnings about mockup status (NOT true FHE)
- Supported encryption types (euint8, euint16, euint32, euint64, ebool) for future FHE integration
- Request/response examples matching actual backend implementation
- Rate limiting documentation (production deployment requires proper validation)
- Error code documentation (400, 401, 429, 500)
- Mobile-responsive design with tabs for each endpoint
- Links to DApp, SDK, and examples in footer CTA section
- Accessible via /fhe route and footer Resources link

**Privacy Mixer Architecture Page (client/src/pages/mixer.tsx):**
- Visual interactive diagram of Privacy Mixer architecture
- Four-layer architecture visualization:
  1. Frontend Layer: Multichain wallet support (Solana, Ethereum, Polygon, Arbitrum)
  2. Orchestration Layer: ZK Circuit, FHE Service, x402 Payments
  3. Bridge Layer: Wormhole, LayerZero, Axelar, Chainlink CCIP
  4. Destination Layer: 8 supported chains at launch
- Animated flow simulation showing transaction path through all layers
- Performance metrics display (<5s proofs, <10m transfers, 99%+ success rate)
- Interactive hover effects on all components
- Framer Motion animations for smooth transitions
- Gradient color-coded components matching tech stack
- Mobile-responsive grid layouts
- CTA buttons for documentation and beta waitlist
- Accessible via /mixer route and navigation menu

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

**FHE Service (server/services/fhe.ts & server/routes/fhe.ts):**
- Production-ready encryption service using AES-256-GCM
- Three main endpoints:
  - POST /api/fhe/encrypt - Encrypt data with authenticated encryption
  - POST /api/fhe/decrypt - Decrypt data with key validation
  - POST /api/fhe/compute - Compute operations (DEMO ONLY: decrypts server-side, NOT homomorphic)
- API key authentication middleware
- Secure key derivation using PBKDF2
- Request/response validation with proper error handling
- IMPORTANT: Current implementation is AES-256-GCM mockup, NOT true FHE
- Compute endpoint decrypts data, performs plaintext operations, and re-encrypts (not homomorphic)
- Ready to integrate real FHE libraries: TFHE-rs, Microsoft SEAL, or Sunscreen FHE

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
- Page-level components in `/client/src/pages`
- Custom hooks in `/client/src/hooks`
- Utility functions in `/client/src/lib`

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