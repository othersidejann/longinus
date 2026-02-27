# Longinus

**A second brain for notes, journals, todos, reminders, and a powerful AI Synthesis feature that helps you be better every day.**

Longinus aggregates your digital life into a unified feed, lets you capture thoughts frictionlessly, and uses AI to surface patterns and insights you'd otherwise miss.

## Features

### Daily Feed
- Aggregated feed from multiple sources (GitHub, Slack, RSS, AI chats)
- **Glance View** -- AI-generated morning briefing with narrative summary and priority callouts
- **Activity Log** -- GitHub-style contribution heatmap with tag-colored dots
- AI-generated insight cards interspersed in your feed

### Sparks (Knowledge Base)
- Flexible item types: Notes, Todos, Journals, Reminders
- Type conversion on the fly (Note <-> Todo <-> Journal)
- Tag-based organization with a 4-color palette
- Advanced filtering by type, time range, tags, and context
- AI-powered smart filter with natural language queries

### Synthesis (AI Chat)
- Conversational AI interface with streaming responses
- Context-aware querying -- attach your Sparks and Feed entries for the AI to reason over
- Draft proposal workflow: the AI suggests new items, you approve/edit/reject
- Full conversation history

### Data Ingestion
- CSV upload for feed entries and sparks
- Configurable data sources in settings
- Test data generation script using Gemini

### Other
- Email/password auth with JWT sessions
- Step-by-step onboarding flow
- Settings page with AI config, data source management, and account options

## Current Status

### What's working
- Full authentication system (register, login, sessions)
- Onboarding flow
- CSV data upload and parsing
- Feed view with Glance summaries and Activity Log
- Sparks/Items CRUD with filtering, search, tagging
- Synthesis AI chat with streaming and draft proposals
- Settings page with AI config and data sources
- Test data generation

### What's in progress
- **AI features** are functional but rough around the edges -- glance summaries, insight generation, smart filtering, and synthesis all work, but need more tuning and polish
- **Data connectors** are still WIP; all data ingestion currently goes through CSV upload rather than live integrations with GitHub/Slack/RSS
- Loading states and skeleton screens
- Error boundaries and empty state UIs
- PWA support (service worker, offline, app icons)
- Mobile viewport optimization
- Final visual polish pass

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + Lucide icons |
| Fonts | Fraunces (serif headings) + Source Sans 3 (body) |
| Database | SQLite via better-sqlite3 + Drizzle ORM |
| Auth | bcrypt + JWT (httpOnly cookies) |
| AI | Vercel AI SDK + Google Gemini (`gemini-3-flash-preview`) |
| Animations | Framer Motion |
| CSV parsing | PapaParse |

## Getting Started

### Prerequisites
- Node.js 18+
- A Google AI API key ([get one here](https://aistudio.google.com/apikey))

### Setup

```bash
# Install dependencies
npm install

# Copy env file and fill in your API key
cp .env.example .env

# Run database migrations
npm run db:migrate

# (Optional) Generate test data
npm run generate-test-data

# Start the dev server
npm run dev
```

The app will be running at [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Variable | Description |
|----------|-------------|
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google AI API key for Gemini (required for AI features) |
| `JWT_SECRET` | Secret for signing JWT tokens (change in production) |

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run tests |
| `npm run db:generate` | Generate Drizzle migrations |
| `npm run db:migrate` | Run database migrations |
| `npm run generate-test-data` | Generate realistic test CSV data using Gemini |

## Development Process

The spec and initial UI design for Longinus were created in [Mowgli](https://mowgli.ai), a design tool that produces detailed application specifications along with static React + Tailwind screen mockups. The Mowgli export (spec, screen mockups, and agent instructions) served as the starting blueprint.

From there, the application was iteratively implemented using [Claude Code](https://claude.ai/claude-code), Anthropic's AI coding agent. Claude Code read the spec and mockups, generated an implementation plan, then worked through it phase by phase -- scaffolding the project, wiring up auth, building out each screen, and integrating AI features -- with the developer reviewing and steering along the way.

The original Mowgli artifacts are still in the repo for reference:
- `SPEC.md` -- full application specification (user journeys, data model, screen definitions)
- `screens/` -- static React + Tailwind design mockups used as visual reference
- `AGENTS.md` -- agent instructions from the Mowgli export
- `IMPLEMENTATION_PLAN.md` -- the phased plan with progress checkboxes

## Project Structure

```
src/
├── app/
│   ├── (auth)/           # Login and register pages
│   ├── feed/             # Daily feed view
│   ├── sparks/           # Items list and detail views
│   ├── synthesis/        # AI chat conversations
│   ├── settings/         # App settings
│   ├── onboarding/       # First-run onboarding flow
│   └── api/              # API routes (auth, feed, sparks, synthesis, tags, upload, ai)
├── components/
│   ├── ui/               # Shared primitives (BottomNav, FAB, OrbAvatar, TagBadge)
│   ├── feed/             # FeedCard, InsightCard, GlanceView, ActivityLog, Heatmap
│   ├── sparks/           # SparkCard, FilterDrawer, TagSelector, CalendarPicker
│   └── synthesis/        # ChatBubble, ContextSelector, DraftProposal
├── lib/
│   ├── db/               # Drizzle client, schema, migrations
│   ├── auth.ts           # JWT and password utilities
│   ├── ai.ts             # Vercel AI SDK setup
│   ├── cache.ts          # In-memory caching
│   └── csv.ts            # CSV parsing helpers
└── hooks/                # React hooks (useAuth)
```

## License

MIT -- see [LICENSE](LICENSE).
