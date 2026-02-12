# Synthetic Learner Dashboard

## What This Is
Next.js frontend for the Synthetic Learner Agent. Lets users launch AI tutor evaluations, watch them happen live via SSE, and browse past results with scores and recommendations.

The backend lives in a separate repo (`synthetic-learner-agent`) and is deployed on Railway at `https://synthetic-learner-agent-production.up.railway.app`.

## Stack
- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** (CSS-first config, no `tailwind.config.js`)
- **shadcn/ui** (new-york style, zinc base color)
- **No state management library** — React useState + custom hooks

## Commands
- `npm run dev` — start dev server on localhost:3000
- `npm run build` — production build (verifies types + compiles)
- `npm run lint` — ESLint
- `npm start` — serve production build

## Environment
- `NEXT_PUBLIC_API_URL` — backend API base URL (set in `.env.local`)

## File Map

### Pages (`src/app/`)
| Route | File | Description |
|-------|------|-------------|
| `/` | `page.tsx` | Launch page — select persona, objectives, max turns, run evaluation |
| `/live` | `live/page.tsx` | Live SSE stream viewer — real-time chat + observations + final report |
| `/results` | `results/page.tsx` | Past evaluations list — card grid with scores |
| `/results/[id]` | `results/[id]/page.tsx` | Result detail — full report with conversation replay |
| — | `layout.tsx` | Root layout with Nav and max-w-5xl container |

### Components (`src/components/`)
| File | Description |
|------|-------------|
| `nav.tsx` | Top nav bar with Launch/Results links, active state via `usePathname()` |
| `persona-card.tsx` | Selectable persona card with domain/trait badges |
| `objective-checkbox.tsx` | Objective checkbox with name and description |
| `message-bubble.tsx` | Chat bubble — learner (indigo, left) or tutor (emerald, right) |
| `observation-note.tsx` | Amber annotation card with boolean indicator badges |
| `score-display.tsx` | Color-coded score badge (green >=4, amber >=3, red <3) |
| `report-panel.tsx` | Full report: scores grid, summary, recommendations, optional conversation replay |
| `ui/` | Auto-generated shadcn/ui primitives (card, button, badge, etc.) |

### Lib (`src/lib/`)
| File | Description |
|------|-------------|
| `types.ts` | TypeScript interfaces matching all backend API shapes |
| `api.ts` | Typed fetch wrappers for GET endpoints (personas, objectives, results) |
| `use-evaluation-stream.ts` | Custom hook for POST+SSE via fetch ReadableStream |

## Key Patterns

### SSE Consumption
The `/live` page uses a custom hook (`use-evaluation-stream.ts`) that does a POST fetch and reads the response body as a ReadableStream. It manually parses SSE lines (split on `\n\n`, extract `event:` and `data:` fields). This is necessary because the browser `EventSource` API only supports GET requests.

### All Pages Are Client Components
Every page uses `"use client"` because they need state (selections, streaming events, fetched data). The layout is a server component.

### URL-Based Evaluation Config
The Launch page encodes the evaluation config as URL search params and navigates to `/live?persona=...&objectives=...&max_turns=...`. The Live page reads these params and starts the SSE stream. This means evaluations are shareable/bookmarkable by URL.

## Backend API Endpoints
| Method | Path | Description |
|--------|------|-------------|
| GET | `/personas` | Available learner personas |
| GET | `/objectives` | Evaluation objectives with rubrics |
| POST | `/evaluate` | Start evaluation, returns SSE stream |
| GET | `/results` | List past evaluations (summaries) |
| GET | `/results/{id}` | Single evaluation with full report |

## Style Guidelines
- Components are small and focused — one component per file
- shadcn/ui primitives in `components/ui/`, custom components at `components/` root
- Tailwind utility classes directly in JSX, no separate CSS files
- Types are centralized in `lib/types.ts`, not co-located
