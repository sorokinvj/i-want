# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Next.js 15 application with Supabase authentication, styled with Tailwind CSS and shadcn/ui components. Based on the official Next.js + Supabase starter template.

## Tech Stack

- **Framework**: Next.js 15 (App Router, React 19, Turbopack)
- **Authentication**: Supabase Auth with cookie-based sessions
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS with shadcn/ui components ("new-york" style)
- **Theme**: next-themes for dark mode support
- **State Management**: TanStack Query (React Query) for server state
- **Forms**: React Hook Form with Zod validation
- **Code Quality**: ESLint, Prettier with Tailwind plugin

## Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Format code with Prettier
npm run format

# Check formatting
npm run format:check
```

Development server runs on [localhost:3000](http://localhost:3000).

## Environment Setup

Required environment variables (create `.env.local` from `.env.example`):

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY=your-anon-key
```

Get these values from your Supabase project's [API settings](https://supabase.com/dashboard/project/_?showConnect=true).

## Architecture

### Supabase Client Patterns

**Two separate client creation patterns based on context:**

1. **Server Components/Route Handlers** (`lib/supabase/server.ts`):
   - Uses `createServerClient` from `@supabase/ssr` with cookie-based auth
   - IMPORTANT: Always create a new client per function - never store in global variable (critical for Fluid compute)
   - Usage: `const supabase = await createClient()`

2. **Client Components** (`lib/supabase/client.ts`):
   - Uses `createBrowserClient` from `@supabase/ssr`
   - Simpler pattern for client-side auth
   - Usage: `const supabase = createClient()`

### Middleware Authentication

- `middleware.ts` uses `updateSession` from `lib/supabase/middleware.ts` to refresh user sessions across all routes
- Runs on all routes except static files, Next.js internals, and images
- Cookie-based session management ensures auth state works across entire Next.js stack

### Route Organization

```
app/
├── auth/           # Authentication pages (login, sign-up, forgot-password, etc.)
├── protected/      # Routes requiring authentication
│   └── page.tsx    # Protected page example - redirects to /auth/login if unauthenticated
└── page.tsx        # Public landing page
```

Protected routes pattern: Check `supabase.auth.getClaims()` and redirect if not authenticated.

### Component Structure

```
components/
├── ui/             # shadcn/ui components (button, card, input, etc.)
├── tutorial/       # Tutorial step components for onboarding
└── *-form.tsx      # Authentication forms (login, sign-up, forgot-password, update-password)
```

### Path Aliases

Configure via `tsconfig.json` and `components.json`:
- `@/*` - Root directory
- `@/components` - Components directory
- `@/lib` - Library/utility functions
- `@/components/ui` - UI components
- `@/hooks` - Custom hooks (if created)

### Styling

- **Tailwind CSS** with the "new-york" shadcn/ui style
- Global styles in `app/globals.css`
- Uses CSS variables for theming (defined in globals.css)
- Dark mode support via `next-themes`

## Important Implementation Details

### Adding shadcn/ui Components

The project uses the "new-york" style. To add new shadcn/ui components:

```bash
npx shadcn@latest add [component-name]
```

To switch styles, delete `components.json` and [re-install shadcn/ui](https://ui.shadcn.com/docs/installation/next).

### Authentication Flow

- Forms submit to server actions (not shown in starter, but pattern is established)
- Session managed via cookies through Supabase SSR
- Middleware refreshes sessions automatically
- Auth confirmation handled via `/auth/confirm` route handler

## Development Patterns

### TanStack Query Setup

QueryProvider configured in `lib/query-provider.tsx` and wrapped in `app/layout.tsx`:
- Default stale time: 60 seconds
- React Query Devtools included (opens with browser devtools)
- Client-side only (wrapped with `"use client"`)

Usage example:
```tsx
"use client";
import { useQuery } from "@tanstack/react-query";

const { data, isLoading } = useQuery({
  queryKey: ["key"],
  queryFn: async () => {
    // fetch data
  },
});
```

### Form Validation with Zod + React Hook Form

Recommended pattern:
```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
});

const form = useForm({
  resolver: zodResolver(schema),
});
```

### Dark Mode

- Managed by `next-themes` package
- ThemeProvider in `app/layout.tsx`
- Attribute: `class` (Tailwind's dark mode strategy)
- Default: system preference
- Access with `useTheme()` hook in client components
