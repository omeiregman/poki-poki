# Poki Poki

A Pokemon search and exploration app built with Next.js 16, React 19, and the PokeAPI.

Search for Pokemon by name, browse featured Pokemon, and view detailed sprite galleries.

## Features

- Search Pokemon by name with real-time Zod validation
- Featured Pokemon grid on the home page (Pikachu, Charizard, Bulbasaur, Gengar, Eevee, Snorlax)
- Detail pages with default and alternate sprite galleries
- Skeleton loading states and image placeholders
- Responsive, mobile-first design

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Forms:** react-hook-form + Zod
- **HTTP:** Axios
- **Icons:** lucide-react
- **Testing:** Jest + React Testing Library

## Getting Started

```bash
# Install dependencies
pnpm install

# Run the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command             | Description              |
| ------------------- | ------------------------ |
| `pnpm dev`          | Start dev server         |
| `pnpm build`        | Production build         |
| `pnpm start`        | Start production server  |
| `pnpm lint`         | Run ESLint               |
| `pnpm test`         | Run tests                |
| `pnpm test:watch`   | Run tests in watch mode  |

## Project Structure

```
app/
  api/pokemon/[name]/route.ts   # API proxy to PokeAPI
  pokemon/[name]/page.tsx       # Pokemon detail page
  page.tsx                      # Home page
  layout.tsx                    # Root layout with nav
components/
  layout/NavSearch.tsx          # Nav search bar
  pokemon/PokemonCard.tsx       # Pokemon card
  pokemon/SearchForm.tsx        # Search form
  ui/                           # Reusable UI primitives
lib/
  pokemon.ts                    # Data fetching
  constants.ts                  # App constants
  types/                        # TypeScript types
  schemas/                      # Zod schemas
__tests__/                      # Jest test suites
```

## API

**`GET /api/pokemon/[name]`** — Fetches Pokemon data from [PokeAPI](https://pokeapi.co) and returns the name plus default and alternate sprites. Returns `404` if the Pokemon is not found.

## Thoughts & Experience

I started by scaffolding the project with Next.js 16 and the App Router to take advantage of server components and the file-based routing conventions. 
The PokeAPI was straightforward to work with, so I wrapped it behind a thin API route to keep the external dependency in one place and have a consistent response shape for the frontend.

For the UI, I went with Tailwind CSS and kept things component-driven — small, reusable pieces (`Button`, `Card`, `Input`, etc.) that compose into the pages. 
I added react-hook-form with Zod for search validation because I wanted the form handling to be declarative and type-safe rather than ad-hoc.

On the testing side, I wrote unit tests for the UI components and the API route using Jest and React Testing Library. The focus was on covering the key interactions (search submission, error states, rendering) rather than chasing coverage numbers.