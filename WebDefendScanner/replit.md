# WebDefend - Website Vulnerability & Malware Scanner

## Overview

WebDefend is a cloud-based SaaS platform that automatically scans and protects websites from vulnerabilities, malware, and security misconfigurations. The application provides automated security scanning with detailed reports, vulnerability analysis, and AI-based remediation suggestions.

**Core Capabilities:**
- Automated website vulnerability scanning (OWASP Top 10 detection)
- Security header analysis and misconfiguration detection
- Real-time scan status tracking and historical scan management
- Detailed vulnerability reporting with severity classification
- User authentication via Replit OAuth
- Interactive dashboard with security metrics and visualizations

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Application Architecture Pattern

**Monorepo Full-Stack Structure**: The application follows a monorepo pattern with clear separation between client, server, and shared code:
- `client/` - React frontend with TypeScript
- `server/` - Express.js backend with TypeScript
- `shared/` - Shared types, schemas, and utilities

**Why this approach?**
- Type safety across the entire stack with shared schema definitions
- Single source of truth for data models
- Simplified deployment and development workflow
- Better code reuse and maintainability

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for type-safe component development
- **Wouter** for lightweight client-side routing (alternative to React Router)
- **TanStack Query (React Query)** for server state management and caching
- **React Hook Form** with Zod validation for form handling
- **Recharts** for data visualization (bar charts, pie charts)

**UI Component System:**
- **shadcn/ui** component library (Radix UI primitives + Tailwind CSS)
- **Tailwind CSS** for utility-first styling with custom design tokens
- Design system follows "New York" style variant from shadcn
- Custom color system with HSL variables for consistent theming

**State Management Strategy:**
- Server state managed by TanStack Query with optimistic updates
- Form state handled by React Hook Form
- Authentication state derived from `/api/auth/user` endpoint
- No global client state management (Redux/Zustand) - query cache serves this purpose

**Why this approach?**
- TanStack Query eliminates need for complex state management
- Server state stays synchronized automatically
- Reduced boilerplate compared to Redux patterns
- Better developer experience with automatic refetching and caching

### Backend Architecture

**Technology Stack:**
- **Express.js** as the HTTP server framework
- **TypeScript** for type safety
- **Drizzle ORM** for database operations with type-safe queries
- **Neon Serverless PostgreSQL** as the database provider

**Authentication System:**
- **Replit OAuth (OpenID Connect)** for user authentication
- **Passport.js** with OpenID Client strategy
- **Express Session** with PostgreSQL session store (connect-pg-simple)
- JWT tokens managed automatically by OpenID Connect flow

**Why this approach?**
- Replit OAuth provides seamless authentication in Replit environment
- Session-based auth with database persistence for reliability
- No manual JWT handling required - handled by OpenID Connect library

**API Design Pattern:**
- RESTful endpoints under `/api` namespace
- Authentication middleware (`isAuthenticated`) protects routes
- User context available via `req.user.claims.sub`
- Response format: JSON with appropriate HTTP status codes

**Security Scanning Architecture:**
- `SecurityScanner` class in `server/scanner.ts` performs vulnerability detection
- HTTP/HTTPS header analysis for security misconfigurations
- Checks for missing security headers (HSTS, CSP, X-Frame-Options, etc.)
- Severity classification: critical, high, medium, low

**Why this approach?**
- Starting with header-based scanning is lightweight and fast
- Extensible design allows adding more sophisticated scanning tools later
- No external API dependencies for basic scanning functionality
- Can integrate OWASP ZAP, Nmap, or other tools in future iterations

### Database Schema Design

**Core Tables:**

1. **sessions** - Express session storage (required for Replit Auth)
   - Stores encrypted session data
   - Automatic expiration handling

2. **users** - User profiles from Replit OAuth
   - Synced with Replit user data (email, name, profile image)
   - UUID primary keys for scalability

3. **scans** - Website security scan records
   - Links to users via `userId` foreign key
   - Tracks scan status (pending, scanning, completed, failed)
   - Denormalized counts for quick dashboard metrics (critical, high, medium, low)
   - Timestamps for started and completed times

4. **vulnerabilities** - Individual vulnerability findings
   - Links to scans via `scanId` foreign key
   - Structured storage: type, severity, title, description, recommendation
   - Optional affected URL tracking

**Schema Design Decisions:**
- **Drizzle Zod integration** for runtime validation and type safety
- **Cascade deletes** on user deletion to maintain referential integrity
- **Denormalized vulnerability counts** in scans table for performance (avoids aggregation queries)
- **Status enum** for clear scan lifecycle tracking

**Why this approach?**
- Drizzle ORM provides excellent TypeScript integration
- Zod schemas enable validation at API boundaries
- Denormalization trades storage for query performance on dashboard
- Clear relational structure supports future feature expansion

### Build and Development Tooling

**Development Setup:**
- **Vite** for fast development server with HMR
- **tsx** for running TypeScript directly in Node.js (development)
- **esbuild** for production backend bundling
- Custom Vite middleware mode for Express integration

**Production Build Process:**
1. Frontend: Vite builds React app to `dist/public`
2. Backend: esbuild bundles server code to `dist/index.js`
3. Single `npm start` command runs bundled server (serves static + API)

**Why this approach?**
- Vite provides significantly faster development experience than webpack
- esbuild for backend allows ESM output format
- Middleware mode enables single development server for client and API
- Production build creates optimized, self-contained deployment artifact

## External Dependencies

### Cloud Infrastructure
- **Replit Deployment Platform** - Primary hosting environment
- **Neon Serverless PostgreSQL** - Managed PostgreSQL database with HTTP API support
- WebSocket support via `ws` package for Neon serverless connections

### Authentication & Session Management
- **Replit OAuth (OpenID Connect)** - Primary authentication provider
- `openid-client` - OpenID Connect client library
- `passport` + `passport-openid-client` - Authentication middleware
- `express-session` - Session management
- `connect-pg-simple` - PostgreSQL session store

### UI Component Libraries
- **Radix UI** - Headless accessible component primitives (20+ components)
- **shadcn/ui** - Pre-styled component implementations
- **Lucide React** - Icon library
- **Recharts** - React charting library for data visualization

### Development Tools
- **Replit-specific plugins**: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner
- **date-fns** - Date formatting and manipulation
- **nanoid** - Unique ID generation

### Fonts
- **Google Fonts** - Inter (primary UI font) and JetBrains Mono (monospace for technical content)

### Future Extension Points
The architecture document mentions (but does not currently implement):
- **OWASP ZAP API** - For advanced vulnerability scanning
- **Nmap/Nikto/Wapiti** - Additional scanning tools
- **ClamAV + YARA Rules** - Malware detection
- **OpenAI API** - AI-powered remediation suggestions
- **Celery + Redis** - Scheduled background scanning
- **ReportLab/WeasyPrint** - PDF report generation
- **AWS S3/Google Cloud Storage** - Report storage
- **Prometheus + Grafana** - Monitoring and metrics
- **ELK Stack** - Centralized logging