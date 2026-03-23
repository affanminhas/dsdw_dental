# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

DSDW Dental Hospital is a Next.js 13 frontend application for a dental clinic website. The project uses the App Router, TypeScript, Tailwind CSS, and Framer Motion for animations. Supabase integration stubs are in place but not yet connected.

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Run linter
npm run lint
```

## Architecture

### Directory Structure

- **`app/`** - Next.js App Router pages using TypeScript
  - `layout.tsx` - Root layout with metadata
  - `page.tsx` - Homepage (assembles multiple components)
  - `appointments/page.tsx` - Client-side appointment booking flow
  - `contact/page.tsx` - Contact page
  - `settings/page.tsx` - Settings page
  - `globals.css` - Global styles and Tailwind directives

- **`components/`** - Reusable React components
  - All components are client-side by default unless marked with `"use client"`
  - Key components: `Navbar`, `Footer`, `Hero`, `Services`, `Team`, `Chatbot`, `AppointmentForm`, etc.
  - `ScrollReveal.tsx` - Wrapper component for scroll-based animations using Framer Motion

- **`lib/`** - Utility and configuration files
  - `supabase.ts` - Supabase client initialization and types (requires env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)

- **`services/`** - API service layer
  - `appointments.ts` - Supabase CRUD operations for appointments table
  - Functions: `listAppointments()`, `createAppointment()`, `checkSlotTaken()`

- **`public/`** - Static assets (logo.svg, logo.png, cover.jpg)

### Key Patterns

**Animations:**
- Custom Tailwind animation classes defined in `tailwind.config.js`:
  - `animate-fade-in`, `animate-slide-up`, `animate-slide-left`, `animate-slide-right`
  - `animate-float`, `animate-pulse-slow`
- Framer Motion used for scroll-reveal effects via `ScrollReveal` component
- Use these existing animation utilities for consistency

**Color Scheme:**
- Navy (`navy-50` through `navy-900`) - Primary brand color
- Brand orange (`brand-orange`, `brand-orange-light`, `brand-orange-dark`) - Accent color
- Brand gold (`brand-gold`) - Secondary accent
- These are defined in `tailwind.config.js` under `theme.extend.colors`

**Typography:**
- Custom font stack: Poppins, Inter, system fonts
- Defined in `tailwind.config.js` under `theme.extend.fontFamily.sans`

### Appointments System

The appointments page (`app/appointments/page.tsx`) is a **client-side only** demo implementation:
- Uses local state with demo pre-booked slots
- Does NOT currently connect to Supabase
- Implements a 3-step booking flow: Select Slot → Your Details → Confirmed
- Slot format: `YYYY-MM-DD-HH` (e.g., "2026-02-09-10")
- Available slots: Morning (10 AM - 2 PM), Evening (4 PM - 10 PM)

To connect to Supabase:
1. Set environment variables in `.env.local`
2. Update `app/appointments/page.tsx` to call `services/appointments.ts` functions
3. Ensure Supabase has an `appointments` table matching the `AppointmentRecord` type

### Chatbot

`components/Chatbot.tsx` is a keyword-based FAQ bot:
- Purely client-side, no API calls
- FAQ responses defined in-component
- Handles common queries about services, timings, pricing, appointments
- Uses floating button toggle UI pattern

### Supabase Integration

**Status:** Stubs in place, but NOT connected (missing env vars)

Required environment variables (create `.env.local`):
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

Expected Supabase schema:
```sql
create table appointments (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  contact text,
  datetime text not null,
  created_at timestamp default now()
);
```

## GitHub Actions

The repo includes `.github/workflows/claude.yml` for Claude Code GitHub integration:
- Triggers on issue/PR comments containing `@claude`
- Includes Playwright MCP setup for browser automation
- Custom setup steps: `npm run setup` and `npm run dev:daemon` (NOTE: these scripts don't exist in package.json yet)
- Expects a development server at `localhost:3000`

If working with GitHub Actions, you'll need to add the missing npm scripts.

## Common Tasks

**Adding a new page:**
1. Create `app/your-page/page.tsx`
2. Import and use existing components (`Navbar`, `Footer`, `Chatbot`)
3. Follow the existing layout pattern (see `app/page.tsx`)

**Adding a new component:**
1. Create `components/YourComponent.tsx`
2. Use `"use client"` directive if it needs hooks or interactivity
3. Apply custom animations from Tailwind config or use `ScrollReveal` wrapper
4. Follow the navy/orange color scheme

**Styling guidelines:**
- Use Tailwind utility classes
- Prefer custom animation classes over inline styles
- Use the defined color palette (navy, brand-orange, brand-gold)
- Responsive breakpoints: `sm:`, `md:`, `lg:` prefixes

## Notes

- TypeScript strict mode is enabled (`strict: true` in tsconfig.json)
- `allowJs: false` - Only TypeScript files are allowed
- The project uses Next.js 13.5.6 with React 18.2.0
- No test framework is currently set up
