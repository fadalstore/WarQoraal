# Overview

This is a modern full-stack web application built as a Somali news platform ("Wararka Somali"). The system provides a complete news management solution with article creation, categorization, search functionality, and a responsive user interface. The application follows a clean architecture pattern with separate client and server layers, utilizing modern web technologies for both frontend and backend development.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built using React 18 with TypeScript, implementing a single-page application (SPA) architecture. The application uses Vite as the build tool and development server, providing fast hot module replacement and optimized builds. The UI is constructed with shadcn/ui components built on top of Radix UI primitives, offering accessible and customizable interface elements. Styling is handled through Tailwind CSS with a comprehensive design system including custom color schemes, typography, and spacing variables.

The application uses Wouter for client-side routing, which is lightweight compared to React Router. State management is handled by TanStack Query (React Query) for server state management, providing caching, synchronization, and background updates. The component architecture follows a modular approach with reusable UI components and feature-specific components.

## Backend Architecture
The server is built with Express.js and TypeScript, providing a RESTful API architecture. The server implements middleware for request logging, JSON parsing, and error handling. The application uses a clean separation between routes and business logic, with a storage abstraction layer that currently implements in-memory storage but can be easily swapped for persistent storage solutions.

The server includes development-specific features like Vite integration for SSR during development, hot module replacement support, and comprehensive request/response logging. Error handling is centralized with proper HTTP status codes and JSON error responses.

## Data Storage Architecture
The application is designed with Drizzle ORM for database operations, configured for PostgreSQL. The schema defines a comprehensive article structure with fields for title, content, excerpt, category, author, image URLs, view counts, and timestamps. The system uses UUID primary keys for articles and implements proper timestamp handling for published dates.

Currently, the application runs with an in-memory storage implementation (MemStorage) for development purposes, which includes sample article data for testing. This abstraction allows for easy migration to persistent database storage without changing the application logic.

## Component Design System
The UI components follow a consistent design pattern using the shadcn/ui library, which provides:
- Accessible components built on Radix UI primitives
- Consistent styling with CSS variables for theming
- TypeScript support for type safety
- Customizable variants using class-variance-authority
- Dark mode support through CSS variable switching

## API Structure
The RESTful API provides endpoints for:
- GET /api/articles - Retrieve all articles with optional category and search filtering
- GET /api/articles/:id - Retrieve a specific article by ID with view count increment
- POST /api/articles - Create new articles with validation

The API implements proper error handling, request validation using Zod schemas, and consistent JSON response formats.

# External Dependencies

## Frontend Dependencies
- **React Ecosystem**: React 18, React DOM for the core framework
- **TanStack Query**: Server state management, caching, and synchronization
- **Wouter**: Lightweight client-side routing
- **Radix UI**: Accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **React Hook Form**: Form state management and validation
- **Date-fns**: Date manipulation and formatting utilities

## Backend Dependencies
- **Express.js**: Web application framework for Node.js
- **Drizzle ORM**: Type-safe ORM for database operations
- **Neon Database**: PostgreSQL serverless database provider
- **Zod**: Runtime type validation and schema definition
- **TypeScript**: Type safety and developer experience

## Development Tools
- **Vite**: Build tool and development server with HMR support
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **Replit Plugins**: Development environment enhancements for Replit

## Database Configuration
The application is configured to use PostgreSQL through Neon Database with connection pooling and serverless architecture. Drizzle Kit is used for database migrations and schema management, with migrations stored in the `/migrations` directory.

## Styling and Design
The design system uses Google Fonts (Inter) for typography and implements a comprehensive color palette with CSS custom properties for theming. The application supports both light and dark mode themes through CSS variable switching.