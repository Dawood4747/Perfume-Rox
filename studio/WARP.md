# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a Next.js 15 application for Perfume Rox - a luxury fragrance brand website with AI-powered fragrance recommendations powered by Google's Genkit framework.

## Common Development Commands

### Core Development
```bash
# Start Next.js development server with Turbopack on port 9002
npm run dev

# Build production bundle
npm run build

# Start production server
npm start

# Run type checking without emitting files
npm run typecheck

# Run Next.js linter
npm run lint
```

### AI/Genkit Development
```bash
# Start Genkit development server
npm run genkit:dev

# Start Genkit with file watching for hot reload
npm run genkit:watch
```

### Dependency Management
```bash
# Install dependencies (using npm with package-lock.json)
npm install

# Add new dependency
npm install [package-name]

# Add dev dependency
npm install -D [package-name]
```

## Architecture Overview

### Tech Stack
- **Framework**: Next.js 15 with App Router and Turbopack
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS with custom theming
- **UI Components**: Radix UI primitives with custom shadcn/ui components
- **AI Framework**: Google Genkit with Gemini 2.5 Flash model
- **Forms**: React Hook Form with Zod validation
- **Backend**: Server Actions (Next.js server components)

### Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── page.tsx        # Landing page with all sections
│   ├── layout.tsx      # Root layout
│   └── actions.ts      # Server actions for forms
├── ai/                  # AI/Genkit integration
│   ├── genkit.ts       # Genkit configuration
│   ├── dev.ts          # Development entry point
│   └── flows/          # Genkit flows
│       └── personalized-fragrance-recommendations.ts
├── components/
│   ├── landing/        # Landing page sections
│   │   ├── header.tsx
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── services.tsx
│   │   ├── fragrance-recommender.tsx  # AI-powered tool
│   │   ├── vision.tsx
│   │   ├── testimonials.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   └── ui/             # Reusable UI components (shadcn/ui)
├── hooks/              # Custom React hooks
└── lib/                # Utility functions
```

### Key Architectural Patterns

1. **Server Components & Actions**: The app uses Next.js 15's server components with server actions for form handling and AI interactions. All AI processing happens server-side through the `actions.ts` file.

2. **AI Integration**: Genkit flows are defined in `src/ai/flows/` and are called through server actions. The main AI feature is the personalized fragrance recommendation system that processes user preferences.

3. **Component Architecture**: Landing page sections are modular components in `src/components/landing/`. UI components follow the shadcn/ui pattern with Radix UI primitives.

4. **Styling System**: Uses Tailwind CSS with custom theme configuration including:
   - Custom fonts: Playfair Display (headlines) and PT Sans (body)
   - Design tokens for colors using HSL CSS variables
   - Luxury brand colors: Gold (#D4AF37), Black (#000000), Deep Red (#8B0000)

5. **Path Aliases**: TypeScript is configured with `@/` alias pointing to `./src/` for cleaner imports.

### Configuration Notes

- **TypeScript**: Build errors are ignored (`ignoreBuildErrors: true`) - consider fixing for production
- **ESLint**: Linting errors are ignored during builds (`ignoreDuringBuilds: true`)
- **Images**: Configured to allow remote images from placehold.co, unsplash.com, and picsum.photos
- **Port**: Development server runs on port 9002 (not the default 3000)

### AI/Genkit Workflow

The AI recommendation flow:
1. User submits preferences via the fragrance recommender form
2. Form data is validated with Zod schema in `actions.ts`
3. Server action calls the Genkit flow in `personalized-fragrance-recommendations.ts`
4. Genkit uses Gemini 2.5 Flash to generate recommendations
5. Results are returned to the client component

To modify the AI behavior, edit the prompt in `personalized-fragrance-recommendations.ts` or adjust the Genkit model configuration in `genkit.ts`.