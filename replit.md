# Overview

This is a full-stack web application for a Persian mirror and glass manufacturing company called "Persepuzzle". The application serves as a business showcase website with an admin panel for content management. It features a modern React-based frontend with a Node.js/Express backend, designed to display products like puzzle mirrors, big light mirrors, console frames, and various specialized glass products.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent UI design
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation schemas
- **UI Components**: Radix UI primitives via shadcn/ui for accessibility-first components

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Session Management**: Express sessions with PostgreSQL session store
- **Authentication**: Simple session-based auth with hardcoded admin credentials
- **API Design**: RESTful API structure with centralized route handling

## Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage fallback for development/testing

## Database Schema Design
The application uses four main entities:
- **Users**: Admin authentication (currently hardcoded)
- **Products**: Product catalog with categories, images, and features
- **Gallery Items**: Project showcase with categorization
- **Content**: Dynamic content management for homepage sections

## Authentication and Authorization
- **Strategy**: Session-based authentication using express-session
- **Authorization**: Simple admin role check via session flags
- **Security**: Hardcoded admin credentials (not production-ready)
- **Session Storage**: PostgreSQL-backed session persistence

## Development and Build System
- **Frontend Build**: Vite with React plugin and TypeScript support
- **Backend Build**: esbuild for production bundling
- **Development**: Concurrent development server with HMR
- **Path Aliases**: Configured for clean imports (@/ for client, @shared for shared code)

## Internationalization
- **Language**: Persian (RTL) interface with Persian fonts (Vazir)
- **Direction**: Right-to-left layout support throughout the application

## Key Architectural Decisions

### Monorepo Structure
The project uses a monorepo approach with shared TypeScript schemas between frontend and backend, enabling type safety across the full stack while maintaining code reuse.

### Component-Based UI
Uses shadcn/ui for consistent, accessible components with Tailwind CSS for styling. This provides a professional look while maintaining design system consistency.

### Type-Safe Database Operations
Drizzle ORM provides compile-time type safety for database operations, reducing runtime errors and improving developer experience.

### Lightweight Dependencies
Chose Wouter over React Router for smaller bundle size, and TanStack Query for efficient server state management without additional complexity.

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Connection**: Via @neondatabase/serverless driver

## UI and Styling
- **shadcn/ui**: Component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Headless UI components for accessibility

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the application
- **Drizzle Kit**: Database schema management and migrations

## Authentication
- **bcrypt**: Password hashing (prepared for future user system)
- **express-session**: Session management
- **connect-pg-simple**: PostgreSQL session store

## Fonts and Assets
- **Google Fonts**: Vazir Persian font family
- **Lucide React**: Icon library for consistent iconography