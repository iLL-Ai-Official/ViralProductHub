# ViralSora - AI Video Prompts & Products

## Overview

ViralSora is a Progressive Web Application (PWA) that generates viral-worthy Sora 2 video prompts for trending tech products. The application combines AI-powered creative prompt generation with a product showcase, designed to create engaging, shareable video concepts for various gadgets and tech accessories. Users can browse products, generate creative video prompts, and access the application as an installable mobile app.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing instead of React Router
- Progressive Web App (PWA) capabilities with service worker for offline support and app installation

**UI Component Library**
- shadcn/ui component system (New York style variant) providing pre-built, customizable React components
- Radix UI primitives for accessible, unstyled component foundations
- Tailwind CSS v4 for utility-first styling with custom CSS variables for theming
- Framer Motion for animations and transitions (noted as removed in dependencies but still imported in components)

**State Management & Data Fetching**
- TanStack Query (React Query) v5 for server state management, caching, and data synchronization
- Query client configured with infinite stale time and disabled automatic refetching to minimize unnecessary network requests

**Design System**
- Custom theme using CSS variables for colors, spacing, and radii
- Responsive design with mobile-first approach
- Custom variants for hover, active, and focus states using Tailwind plugins

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Dual-mode server setup: development mode with Vite middleware for HMR, production mode serving static built assets
- Custom logging middleware tracking request duration and response data

**API Structure**
- RESTful API endpoints for prompt generation, product listing, and prompt history
- POST `/api/generate-prompt` - Generates viral video prompts using AI
- GET `/api/products` - Returns list of available products
- GET `/api/prompts` - Retrieves prompt generation history

**AI Integration**
- Groq SDK with Mixtral-8x7b-32768 model for creative prompt generation
- System prompts engineered to generate "insanely viral" video concepts with cinematic descriptions
- Hardcoded product catalog (10 tech products) with specifications

**Server Architecture Decisions**
- Separate entry points for development (`index-dev.ts`) and production (`index-prod.ts`)
- Development mode integrates Vite middleware for seamless frontend HMR
- Production mode serves pre-built static assets from `dist/public`
- Raw body capture in Express for potential webhook integrations

### Data Storage Solutions

**Current Implementation: In-Memory Storage**
- `MemStorage` class implementing `IStorage` interface
- Maps storing users and prompts in-memory with UUID-based keys
- No persistence between server restarts - data is ephemeral

**Configured for PostgreSQL Migration**
- Drizzle ORM v0.39 configured with PostgreSQL dialect
- Neon serverless PostgreSQL adapter included in dependencies
- Schema defined in `shared/schema.ts` with users and prompts tables
- Migration directory configured at `./migrations`
- Database schema uses `gen_random_uuid()` for ID generation

**Schema Design**
- **Users table**: id (UUID primary key), username (unique), password
- **Prompts table**: id (UUID primary key), productId, productName, productSpecs, videoPrompt, createdAt timestamp
- Zod schemas generated from Drizzle tables for runtime validation

**Architecture Decision Rationale**
The application currently uses in-memory storage for rapid prototyping and development. The PostgreSQL infrastructure is fully configured but not yet connected, allowing for easy migration when persistence is needed. This hybrid approach enables fast iteration while maintaining a clear migration path to production-grade data persistence.

### External Dependencies

**AI & Machine Learning**
- Groq API (Mixtral-8x7b-32768 model) - Powers creative video prompt generation with high-token context window
- API key required via `GROQ_API_KEY` environment variable

**Database**
- Neon Serverless PostgreSQL - Configured but not actively used; requires `DATABASE_URL` environment variable
- Drizzle ORM for type-safe database queries and migrations

**Development Tools**
- Replit-specific plugins for development experience:
  - `@replit/vite-plugin-runtime-error-modal` - Enhanced error reporting in development
  - `@replit/vite-plugin-cartographer` - Code navigation assistance
  - `@replit/vite-plugin-dev-banner` - Development mode indicator

**Build & Development**
- ESBuild for production server bundling (server code)
- Vite for frontend bundling and development server
- TypeScript for type checking (noEmit mode)

**Third-Party UI Libraries**
- Lucide React - Icon library
- Embla Carousel - Touch-friendly carousels
- date-fns - Date manipulation utilities
- vaul - Drawer/modal primitives

**Form Handling**
- React Hook Form - Form state management
- @hookform/resolvers - Validation resolver adapters
- Zod - Runtime type validation and schema definition

**Session Management**
- connect-pg-simple - PostgreSQL session store (configured but not actively used with current in-memory storage)

**PWA Capabilities**
- Service Worker (`sw.js`) implements cache-first strategy for offline support
- Web App Manifest for installability on mobile devices
- Cached assets include HTML, icons, and critical routes