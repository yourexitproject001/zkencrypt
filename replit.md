# ZKEncrypt AI - Replit Project Guide

## Overview
ZKEncrypt AI is a Web3 DApp platform offering encryption API infrastructure for AI agents on Solana. It comprises a marketing website and a functional DApp built with React, Express, and Solana wallet integration. The project aims to enable privacy-preserving transactions and computations for AI agents through encrypted data, with an architecture designed for future integration of Fully Homomorphic Encryption (FHE). Key capabilities include a production-ready AES-256-GCM encryption mockup, planned x402 micropayments, AI oracle integration, and private swaps. The business vision is to create a secure, private, and efficient ecosystem for AI agents operating on Web3.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
The frontend uses React 18 with TypeScript, Vite for bundling, Wouter for routing, and Framer Motion for animations. The UI is built with shadcn/ui and Radix UI primitives, styled with Tailwind CSS in a dark mode, cyberpunk/crypto-tech aesthetic featuring neon green and electric blue accents. Typography uses Roboto. A Three.js animated background visualizes privacy-themed effects, with a CSS gradient fallback. State management employs TanStack Query for server state and React hooks for local state. Solana wallet integration (Phantom, Solflare) is included for Web3 interactions.

The DApp features tab-based navigation for FHE Encryption (using AES-256-GCM with backend API), x402 Payments (UI mockup), AI Oracle (UI mockup), Private Swap (UI mockup), and Receipts. It includes real-time stats tracking, robust validation, payment history tracking, and error handling. An FHE Endpoints page documents the API, while a Privacy Mixer Architecture page provides an interactive SVG-based zoomable diagram using react-zoom-pan-pinch library, featuring a ZKSend-inspired dynamic flowchart layout with 14 scattered components showing multi-chain privacy flow with curved dotted connections, zoom/pan controls, and flow simulation. The entire frontend is designed for comprehensive mobile responsiveness.

### Backend
The backend is built with Express.js on Node.js using TypeScript. It provides a RESTful API with modular routing and centralized error handling. A production-ready AES-256-GCM encryption service is implemented with `/api/fhe/encrypt`, `/api/fhe/decrypt`, and `/api/fhe/compute` endpoints, featuring API key authentication and secure key derivation. The `compute` endpoint currently performs server-side decryption and re-encryption, acting as a mockup for future true FHE integration with libraries like TFHE-rs or Microsoft SEAL.

### Data Storage Solutions
Currently, in-memory storage is used for user data, with an `IStorage` interface for abstraction. The project is configured for PostgreSQL using Drizzle ORM, with a schema-first approach and Drizzle-Zod for validation. Planned schemas include newsletter subscriptions and contact form submissions.

### Key Architectural Decisions
The project utilizes a monorepo structure with shared schema definitions and TypeScript for full-stack type safety. An atomic design pattern organizes UI components. The styling prioritizes a dark-first design with consistent spacing and an elevation system. Performance is optimized through static asset pre-building, code splitting, and React Query caching. The architecture is designed for future extensibility, allowing easy swapping of storage solutions and future implementation of authentication and other features.

## External Dependencies

### Third-Party UI Libraries
- Radix UI (@radix-ui/react-*)
- Framer Motion
- Lucide React
- Embla Carousel
- CMDK
- Vaul
- react-zoom-pan-pinch (for zoomable SVG diagrams)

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

### Database & Session
- @neondatabase/serverless
- connect-pg-simple

### Form Handling
- React Hook Form
- @hookform/resolvers
- Zod

### Utility Libraries
- date-fns
- nanoid