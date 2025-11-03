# ZKEncrypt AI - Replit Project Guide

## Overview
ZKEncrypt AI is a production-ready Web3 DApp platform offering encryption API infrastructure for AI agents on Solana. The platform features a comprehensive backend with PostgreSQL persistence, real-time exchange rates, Solana blockchain integration, and a React-based frontend with interactive architecture visualization. Built for privacy-preserving transactions and computations through encrypted data with architecture designed for Fully Homomorphic Encryption (FHE) integration.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
React 18 with TypeScript, Vite bundling, Wouter routing, and Framer Motion animations. UI built with shadcn/ui and Radix UI primitives, styled with Tailwind CSS in cyberpunk/crypto-tech aesthetic (neon green, electric blue). Three.js animated background with CSS gradient fallback. TanStack Query for server state, React hooks for local state. Solana wallet integration (Phantom, Solflare).

Features tab-based DApp navigation: FHE Encryption (AES-256-GCM with backend API), x402 Payments, AI Oracle, Private Swap, and Receipts. Real-time stats tracking, validation, payment history, error handling. FHE Endpoints documentation page. Privacy Mixer Architecture with interactive SVG zoomable diagram (react-zoom-pan-pinch), ZKSend-inspired flowchart with 14 components showing multi-chain privacy flow. Fully mobile responsive.

### Backend (Production-Ready)

**Core Technologies:**
- Express.js + TypeScript
- PostgreSQL with Drizzle ORM
- Solana Web3.js integration
- Real-time exchange rates (CoinGecko API)
- bcrypt authentication
- Zod validation

**Database Schema (11 Tables):**
1. **users** - User accounts with hashed passwords
2. **api_keys** - API key management with bcrypt hashing, permissions, expiration
3. **wallets** - Multi-chain wallet addresses (Solana, Ethereum, Polygon)
4. **encryption_keys** - FHE key management with rotation support
5. **ciphertexts** - Encrypted data storage with metadata
6. **oracle_requests** - AI oracle request tracking
7. **oracle_jobs** - Computation job queue with status tracking
8. **payment_channels** - x402 payment channel management
9. **payment_transactions** - Payment history with Solana tx hashes
10. **swap_orders** - Cross-chain swap order management
11. **swap_events** - Swap event tracking
12. **audit_logs** - Complete audit trail for all operations

**Service Layer:**
- **AuthService** - API key generation, rotation, bcrypt hashing, HMAC signatures
- **FHEService** - Production-ready AES-256-GCM encryption (FHE-ready architecture)
- **PaymentService** - Solana integration, payment channels, x402 micropayments, transaction tracking
- **OracleService** - AI oracle with job queue, FHE computation, webhook notifications
- **SwapService** - Cross-chain atomic swaps with real exchange rates (CoinGecko), privacy proofs

**API Endpoints:**
- `POST /api/auth/register` - User registration with API key generation
- `POST /api/auth/keys/generate` - Generate new API keys with custom permissions
- `GET /api/auth/keys` - List all API keys
- `DELETE /api/auth/keys/:id` - Revoke API key
- `POST /api/auth/keys/:id/rotate` - Rotate API key

- `POST /api/fhe/encrypt` - Encrypt data with AES-256-GCM
- `POST /api/fhe/decrypt` - Decrypt data
- `POST /api/fhe/compute` - Homomorphic computation (FHE mockup)

- `POST /api/payments/channels` - Create payment channel
- `GET /api/payments/channels` - List user channels
- `POST /api/payments/channels/:id/pay` - Process payment
- `POST /api/payments/channels/:id/close` - Close channel
- `GET /api/payments/transactions` - Payment history

- `POST /api/oracle/requests` - Submit oracle request
- `GET /api/oracle/requests` - List user requests
- `GET /api/oracle/requests/:id` - Get request details with jobs
- `DELETE /api/oracle/requests/:id` - Cancel request

- `POST /api/swaps/orders` - Create swap order with real-time rates
- `GET /api/swaps/orders` - List swap orders
- `POST /api/swaps/orders/:id/execute` - Execute swap
- `DELETE /api/swaps/orders/:id` - Cancel swap
- `GET /api/swaps/rate/:from/:to` - Get real-time exchange rate

**Security Features:**
- API key authentication with bcrypt (12 rounds)
- Permission-based access control
- Rate limiting (100 req/min for payments, 50 req/min for oracle/swaps)
- HMAC signature support
- Comprehensive audit logging
- Zod schema validation on all endpoints

**Production Configuration Requirements:**
- DATABASE_URL - PostgreSQL connection (auto-provisioned in Replit)
- SOLANA_RPC_URL - Solana RPC endpoint (defaults to devnet)
- FHE_MASTER_KEY - Master encryption key (auto-generated or configured)

### Data Storage
Full PostgreSQL persistence with Drizzle ORM. Schema-first approach with Drizzle-Zod validation. 11 production tables with proper relationships, indexes, and constraints. Type-safe queries throughout.

### Key Architectural Decisions
Monorepo structure with shared schemas. TypeScript full-stack type safety. Atomic design for UI components. Dark-first design with elevation system. Performance optimization via static assets, code splitting, React Query caching. Extensible architecture for storage swapping and feature addition.

## External Dependencies

### Backend Services
- @neondatabase/serverless - PostgreSQL driver
- @solana/web3.js - Solana blockchain integration
- bcrypt - Password and API key hashing
- drizzle-orm - Type-safe database ORM
- drizzle-zod - Schema validation
- express - Web framework
- nanoid - Unique ID generation
- zod - Runtime type validation

### Third-Party APIs
- CoinGecko API - Real-time cryptocurrency exchange rates
- Solana RPC - Blockchain interaction (devnet/mainnet)

### Frontend UI
- Radix UI (@radix-ui/react-*)
- Framer Motion
- Lucide React
- Embla Carousel
- CMDK
- Vaul
- react-zoom-pan-pinch

### Development Tools
- ESBuild
- TSX
- Drizzle Kit

### CSS & Styling
- Tailwind CSS
- PostCSS
- Autoprefixer
- Class Variance Authority (CVA)
- clsx
- tailwind-merge

### Form Handling
- React Hook Form
- @hookform/resolvers
- Zod

### Utility Libraries
- date-fns
- nanoid

## Recent Changes (November 2025)
- ✅ Migrated from in-memory to PostgreSQL with 11 comprehensive tables
- ✅ Implemented complete authentication system with API keys, permissions, rotation
- ✅ Built production-ready payment service with Solana integration
- ✅ Created AI Oracle service with job queue and webhook support
- ✅ Implemented private swap service with real-time exchange rates
- ✅ Added comprehensive audit logging across all services
- ✅ Integrated CoinGecko API for real cryptocurrency exchange rates
- ✅ Updated Privacy Mixer diagram to ZKSend-inspired flowchart layout
