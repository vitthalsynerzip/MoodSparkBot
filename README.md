# MoodQuote - AI-Powered Motivational Quote Chatbot

## Overview

MoodQuote is an AI-powered motivational quote application that generates personalized inspirational quotes based on users' current emotional state. The application features a calming, wellness-focused interface with a chat-like interaction pattern, combining modern chat UX with mindfulness app aesthetics. Users can select their mood or provide custom prompts to receive AI-generated motivational quotes tailored to their emotional needs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing (single-page application)
- **TanStack Query v5** for server state management, caching, and data fetching

**UI Component System**
- **shadcn/ui** component library (New York style variant) built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- Component architecture follows atomic design principles with reusable UI primitives
- Custom CSS variables for theming (light/dark mode support via CSS classes)
- Typography system uses Inter and Plus Jakarta Sans fonts for clean, modern readability

**State Management Strategy**
- Local component state with React hooks for UI interactions
- TanStack Query for remote data fetching and caching
- No global state management library (Redux/Zustand) - state is kept close to components

**Design Philosophy**
- Wellness app-inspired design (Calm, Headspace aesthetic)
- Focus on emotional comfort with soft corners, generous spacing, and calming gradients
- Progressive disclosure pattern: hero → mood selection → quote generation → history
- Mobile-first responsive design with intentional breakpoints

### Backend Architecture

**Server Framework**
- **Express.js** running on Node.js with TypeScript
- ESM module system for modern JavaScript features
- Custom middleware for request logging and JSON response capture

**API Design**
- RESTful API endpoints under `/api` namespace
- Single primary endpoint: `POST /api/quotes/generate` for quote generation
- Request/response validation using Zod schemas from shared types
- Error handling with appropriate HTTP status codes

**Development Setup**
- Vite dev server proxy integration for seamless frontend/backend communication
- Hot module replacement (HMR) for frontend during development
- TSX for running TypeScript server code without compilation step

### Data Layer

**Database Configuration**
- **Drizzle ORM** configured for PostgreSQL with schema definitions
- Database schema location: `shared/schema.ts` for type sharing between client/server
- User authentication schema defined (users table with username/password)
- Migration system via drizzle-kit (migrations output to `./migrations`)

**Current Storage Implementation**
- In-memory storage implementation (`MemStorage`) for development
- User management methods (getUser, getUserByUsername, createUser)
- Quote history stored client-side (not persisted to database yet)

**Database Provider**
- Configured for Neon serverless PostgreSQL (`@neondatabase/serverless`)
- Connection via `DATABASE_URL` environment variable

### External Dependencies

**AI/ML Services**
- **OpenAI GPT-4o-mini** for motivational quote generation
- API key managed via `OPENAI_API_KEY` environment variable
- Temperature set to 0.9 for creative, varied responses
- Max tokens: 150 for concise quote generation
- Mood-specific system prompts for contextual quote generation

**Design System & UI Libraries**
- **Radix UI** primitives (27+ components) for accessible, unstyled UI components
- **Lucide React** for consistent iconography
- **cmdk** for command palette functionality
- **Embla Carousel** for carousel/slider interactions
- **Vaul** for drawer components

**Styling & Utilities**
- **Tailwind CSS v3** with custom configuration
- **class-variance-authority** for component variant management
- **clsx** and **tailwind-merge** for conditional className composition
- **date-fns** for date formatting and manipulation

**Form Management**
- **React Hook Form** for form state management
- **@hookform/resolvers** with Zod for schema-based validation
- Zod schemas shared between frontend and backend via `shared/schema.ts`

**Development Tools**
- **Replit-specific plugins** for Cartographer and dev banner (development only)
- **@replit/vite-plugin-runtime-error-modal** for enhanced error handling
- **esbuild** for production server bundling

**Session Management**
- **connect-pg-simple** for PostgreSQL session storage (configured but not actively used)
- Session infrastructure prepared for future authentication implementation

## Running the App Locally

### Prerequisites

- **Node.js** version 20.x or higher
- **npm** (comes with Node.js)
- **OpenAI API key** (get one from https://platform.openai.com)

### Setup Instructions

1. **Download or Clone the Project**
   ```bash
   # If using git
   git clone <repository-url>
   cd <project-directory>
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Up Environment Variables**
   
   Create a `.env` file in the root directory with the following variables:
   ```env
   # Required: Your OpenAI API key
   OPENAI_API_KEY=your_openai_api_key_here
   
   # Required: Session secret (use any random string)
   SESSION_SECRET=your_random_session_secret_here
   
   # Optional: Database URL (only needed if using PostgreSQL)
   # DATABASE_URL=postgresql://user:password@host:port/database
   ```

   **Important Security Notes:**
   - Never commit your `.env` file to version control
   - Keep your `OPENAI_API_KEY` private
   - Use a strong, random string for `SESSION_SECRET`

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   
   This command:
   - Starts the Express backend server on port 5000
   - Starts the Vite development server with hot module replacement
   - Automatically opens your browser to http://localhost:5000

5. **Access the Application**
   
   Open your browser and navigate to:
   ```
   http://localhost:5000
   ```

### Production Build

To create an optimized production build:

```bash
# Build the frontend and backend
npm run build

# Start the production server
npm start
```

The production server will run on port 5000 by default.

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Run production server
- `npm run db:push` - Push database schema changes (if using PostgreSQL)
- `npm run db:studio` - Open Drizzle Studio for database management

### Troubleshooting

**Port 5000 already in use:**
- Stop any other applications using port 5000
- Or modify the port in `server/index.ts`

**OpenAI API errors:**
- Verify your `OPENAI_API_KEY` is correct in `.env`
- Check that you have credits available in your OpenAI account
- Ensure the API key has permissions for chat completions

**Dependencies not installing:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure you're using Node.js 20.x or higher

### Environment-Specific Notes

**Development Mode:**
- Frontend runs with Vite dev server (HMR enabled)
- Backend runs with TSX for TypeScript execution
- Both servers communicate through Vite proxy configuration

**Production Mode:**
- Frontend is pre-built and served as static assets
- Backend is bundled with esbuild for optimal performance
- Single server serves both frontend and API endpoints