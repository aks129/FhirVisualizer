# FHIR Resource Visualizer

## Overview

This is a visually engaging and interactive web application that helps users understand and explore FHIR (Fast Healthcare Interoperability Resources) through a "FHIR Town" metaphor. The application represents different FHIR resources as buildings in neighborhoods, making healthcare data standards more accessible and intuitive.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state
- **Build Tool**: Vite with custom configuration for development and production

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API with `/api` prefix
- **Database**: PostgreSQL with Drizzle ORM
- **Connection**: Neon Database (serverless PostgreSQL)

### UI Component System
- **Design System**: shadcn/ui with Radix UI primitives
- **Theme**: New York style with neutral base color
- **Icons**: Lucide React icons
- **Responsive**: Mobile-first design with custom breakpoints

## Key Components

### Interactive Map System
- **InteractiveMap**: Main visual component rendering the FHIR Town
- **Map Interaction**: Custom hook (`useMapInteraction`) handling zoom, pan, and touch interactions
- **Neighborhoods**: Visual districts representing resource categories (Clinical, Administrative, Financial)
- **Buildings**: Individual FHIR resources with visual representation

### Resource Exploration
- **ResourceModal**: Detailed view for FHIR resources with tabs for overview and JSON exploration
- **JsonExplorer**: Interactive JSON viewer with collapsible tree structure
- **Sidebar**: Navigation and search functionality with resource listings

### Data Management
- **Static Data**: FHIR resource definitions stored in `/client/src/data/fhirResources.ts`
- **Type Definitions**: Comprehensive TypeScript interfaces in `/client/src/types/fhir.ts`
- **Sample Data**: JSON examples for each FHIR resource type

## Data Flow

1. **Initial Load**: Application loads static FHIR resource data and neighborhood configurations
2. **Map Rendering**: Interactive map displays neighborhoods and buildings based on data structure
3. **User Interaction**: Click events on buildings trigger resource detail modals
4. **Resource Detail**: Modal displays resource information, elements, relationships, and sample JSON
5. **JSON Exploration**: Users can expand/collapse JSON nodes and copy values to clipboard

## External Dependencies

### Core Framework Dependencies
- React ecosystem (React, React DOM, React Router via Wouter)
- TypeScript for type safety
- Vite for build tooling and development server

### UI and Styling
- Tailwind CSS for utility-first styling
- Radix UI for accessible component primitives
- shadcn/ui for pre-built component library
- Lucide React for consistent iconography

### Database and ORM
- Drizzle ORM for type-safe database operations
- Drizzle Kit for schema management and migrations
- @neondatabase/serverless for PostgreSQL connection
- connect-pg-simple for session storage (prepared for future auth)

### Development Tools
- ESBuild for production bundling
- PostCSS with Autoprefixer
- TSX for TypeScript execution in development

## Deployment Strategy

### Development
- Vite development server with HMR (Hot Module Replacement)
- Express server running on Node.js with tsx for TypeScript execution
- Environment variables for database connection (`DATABASE_URL`)

### Production Build
1. Frontend: Vite builds React application to `dist/public`
2. Backend: ESBuild bundles Express server to `dist/index.js`
3. Static assets served by Express in production mode
4. Database migrations handled via Drizzle Kit

### Environment Configuration
- Development: Hot reloading with source maps
- Production: Minified bundles with optimized assets
- Database: PostgreSQL connection via environment variable
- Replit-specific: Banner injection and cartographer plugin for development

### Scalability Considerations
- Frontend assets are statically served after build
- Backend uses memory storage as fallback (easily replaceable with database)
- FHIR data currently static but structured for future API integration
- Component architecture supports incremental feature additions