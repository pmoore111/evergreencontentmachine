# Evergreen Content Machine

## Overview

The Evergreen Content Machine is an internal tool for ContractorMax that generates social media content campaigns for contractors across different trades. Users navigate through a three-step selection process: Trade → Quarter → Month to view or generate AI-powered social media posts organized by week (4 weeks per month) and platform (Facebook, Instagram, TikTok, YouTube, X).

The application uses a React frontend with a Node.js/Express backend, PostgreSQL database, and OpenAI (GPT-5.1) integration for content generation.

## Recent Changes (December 20, 2025)

- Implemented monthly drill-down navigation: Users now select Trade → Quarter → Month → Week
- Connected frontend to backend OpenAI API for generating detailed social media content
- Created database schema for storing generated posts with trade, quarter, month, week, and platform organization
- Added "Generate Content" button that uses OpenAI to create 4 weeks × 5 platforms = 20 detailed posts per month
- Posts include platform-specific titles, content, hashtags, best posting times, and visual/video prompts

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom theme variables
- **Fonts**: Oswald (headings) and Roboto (body text)
- **Build Tool**: Vite

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful endpoints under `/api/` prefix
- **Development**: Uses Vite middleware for HMR in development mode
- **Production**: Serves static files from built `dist/public` directory

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` defines all database tables
- **Migrations**: Managed via `drizzle-kit push` command
- **Key Tables**:
  - `users`: Basic user authentication
  - `social_posts`: Generated content with trade, quarter, month, week, platform, and content fields
  - `conversations` and `messages`: Chat functionality tables

### Content Generation
- **AI Integration**: OpenAI GPT-5.1 via Replit AI Integrations
- **Generation Pattern**: On-demand generation per trade/quarter/month combination
- **Caching**: Generated content is stored in database to avoid regeneration
- **Output Format**: Each post includes platform-specific title, content, 4 hashtags, best posting time, and image/video prompts
- **Content Structure**: 4 weeks per month, 5 social platforms per week (Facebook, Instagram, TikTok, YouTube, X)
- **API Endpoints**:
  - `GET /api/posts/:trade/:quarter/:month` - Retrieve posts for a specific month
  - `POST /api/generate/:trade/:quarter/:month` - Generate new content using OpenAI
  - `GET /api/posts/:trade/:quarter` - Retrieve all posts for a quarter

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (Shadcn + custom)
    pages/        # Route pages
    lib/          # Utilities and API client
    hooks/        # Custom React hooks
server/           # Express backend
  routes.ts       # API endpoint definitions
  storage.ts      # Database access layer
  db.ts           # Database connection
  replit_integrations/  # AI feature modules (chat, image, batch)
shared/           # Shared types and schemas
  schema.ts       # Drizzle database schema
```

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### AI Services
- **OpenAI API**: Content generation via Replit AI Integrations
- **Environment Variables**: `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL`
- **Models Used**: GPT for text generation, `gpt-image-1` for image generation

### Key NPM Packages
- `@tanstack/react-query`: Server state management
- `drizzle-orm` / `drizzle-zod`: Database ORM and validation
- `openai`: AI API client
- `wouter`: Client-side routing
- `framer-motion`: Animations
- `zod`: Schema validation