# Yego Solution - Digital Agency Landing Page

## Overview

This is a landing page website for Yego Solution, a digital agency offering web development, mobile apps, marketing, and design services. The application is a full-stack TypeScript project with a React frontend and Express backend, featuring a contact form that stores inquiries in a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives + Tailwind)
- **State Management**: TanStack React Query for server state
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion for scroll animations and transitions
- **Smooth Scrolling**: react-scroll for navigation to page sections

### Backend Architecture
- **Framework**: Express 5 on Node.js
- **Language**: TypeScript with ESM modules
- **API Style**: REST endpoints defined in `shared/routes.ts`
- **Build Tool**: Vite for frontend, esbuild for server bundling

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Schema Location**: `shared/schema.ts` contains table definitions
- **Migrations**: Drizzle Kit for database migrations (`npm run db:push`)

### Project Structure
```
client/           # React frontend application
  src/
    components/   # UI components including shadcn/ui
    hooks/        # Custom React hooks
    pages/        # Page components
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database operations
  db.ts           # Database connection
shared/           # Shared code between frontend and backend
  schema.ts       # Drizzle database schema
  routes.ts       # API route definitions with Zod validation
```

### Key Design Decisions
- **Shared Types**: Schema and route definitions in `shared/` ensure type safety across frontend and backend
- **Validation**: Zod schemas used for both API input validation and form validation
- **Component Library**: shadcn/ui provides accessible, customizable components that work well with Tailwind
- **Single Page App**: React handles all routing client-side with Wouter

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage for PostgreSQL (available but not currently in use)

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **framer-motion**: Animation library for scroll effects
- **react-scroll**: Smooth scrolling navigation
- **react-hook-form**: Form state management
- **zod**: Runtime type validation

### UI Framework
- **Radix UI**: Headless UI primitives (dialogs, dropdowns, tooltips, etc.)
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Icon library

### Build Tools
- **Vite**: Frontend dev server and bundler
- **esbuild**: Server-side bundling for production
- **Drizzle Kit**: Database migration tooling