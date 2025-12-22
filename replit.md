# ZenNova.App

## Overview

ZenNova is an AI-powered wellness navigation platform designed to replace multiple wellness apps with a single intelligent hub. The application serves as a landing page and waitlist signup system for the ZenNova wellness service, featuring email collection via Resend API and a modern React-based frontend.

The project follows a monorepo structure with a React/Vite frontend, Express.js backend, and PostgreSQL database using Drizzle ORM for schema management.

## Recent Changes (December 22, 2025)

- **CSP Fix**: Fixed Content-Security-Policy to allow inline onclick handlers in demo.html by adding `script-src-attr 'unsafe-inline'` directive
- **Demo Restoration**: Restored working demo from commit cdc512d with EN/RU language switching, screen navigation, and pricing plans
- **Language Support**: Reduced to 2 languages only (EN/RU) - removed DE/FR

## Changes (December 15, 2025)

- **Bilingual Support**: Added EN/RU language toggle in header with full translation system
- **Interactive Demo**: Integrated full interactive demo from uploaded HTML file, accessible via phone mockup click
- **Community Section**: New section targeting wellness influencers with stats and feature cards
- **Feed Section**: New section showcasing user posts/content with likes and comments
- **Responsive Design**: Added responsive CSS for all new sections and demo modal
- **Demo Color Cleanup**: Updated demo.html to use brand palette only (green #00C896, white, beige #FAF8F5, purple #8B5CF6)
- **Demo Content Cleanup**: Removed emotional alerts and stress messaging, replaced with neutral wellness route/journey terminology
- **Updated Messaging**: Landing page now emphasizes "app of apps" / "one window" concept with seamless booking flow (body signals → route → hotel/retreat/flights in one click)

## User Preferences

Preferred communication style: Simple, everyday language.
Target audience: Wellness enthusiasts, fitness fanatics, influencers who are disciplined about fitness.
Design tone: Accessible, friendly, inspiring. Main emotion: "Finally! A truly universal solution!"
Color palette: Green (#00C896), white, beige background (#FAF8F5), purple accent (#8B5CF6)

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with custom plugins for Replit integration
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS v4 with custom CSS variables and a dedicated ZenNova design system
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **State Management**: TanStack React Query for server state
- **Fonts**: Inter, Space Grotesk, and JetBrains Mono

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Development**: tsx for hot-reloading during development
- **Production**: esbuild for bundling the server

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (via Neon serverless driver)
- **Schema Location**: `shared/schema.ts` for shared type definitions
- **Current Storage**: In-memory storage implementation exists as fallback (`server/storage.ts`)

### Key Design Patterns
- **Monorepo Structure**: Client, server, and shared code in separate directories
- **Path Aliases**: `@/` for client source, `@shared/` for shared modules
- **API Pattern**: RESTful endpoints under `/api/` prefix
- **Environment-based Builds**: Separate entry points for development (`index-dev.ts`) and production (`index-prod.ts`)

## External Dependencies

### Third-Party Services
- **Resend**: Email delivery service for waitlist signup confirmations (requires `RESEND_API_KEY` environment variable)
- **Neon Database**: Serverless PostgreSQL hosting (requires `DATABASE_URL` environment variable)

### Key NPM Packages
- **Frontend**: React, Vite, Tailwind CSS, Radix UI components, TanStack Query
- **Backend**: Express.js, Drizzle ORM, Resend SDK
- **Database**: `@neondatabase/serverless`, `drizzle-orm`, `drizzle-kit`
- **Validation**: Zod with drizzle-zod integration

### Development Tools
- **Replit Plugins**: Runtime error overlay, cartographer, dev banner
- **Database Migrations**: Drizzle Kit with `db:push` command