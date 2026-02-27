# Longinus - Implementation Plan

## User Context
- Standalone new project, no existing codebase
- Developer building a "second brain" app that aggregates data from various sources
- AI features powered by Vercel AI SDK with `gemini-3-flash-preview` model
- No real integrations for now - CSV upload for data ingestion instead
- Generate realistic test data using gemini-3-flash-preview

## Technical Stack
| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 + lucide-react icons |
| Fonts | Fraunces (serif headings) + Source Sans 3 (body) |
| Database | SQLite via better-sqlite3 + Drizzle ORM |
| Auth | Email/password with bcrypt + JWT (httpOnly cookies) |
| AI | Vercel AI SDK (`ai` + `@ai-sdk/google`) with `gemini-3-flash-preview` |
| PWA | `@ducanh2912/next-pwa` |
| File Upload | CSV parsing with `papaparse` |

## File Structure Plan
```
longinus-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with fonts, metadata
│   │   ├── page.tsx                # Redirect to /feed or /onboarding
│   │   ├── globals.css             # Tailwind imports, custom styles
│   │   ├── manifest.json           # PWA manifest
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── onboarding/
│   │   │   └── page.tsx
│   │   ├── feed/
│   │   │   └── page.tsx
│   │   ├── synthesis/
│   │   │   ├── page.tsx            # Conversation list
│   │   │   └── [id]/page.tsx       # Active chat
│   │   ├── sparks/
│   │   │   ├── page.tsx            # Items list
│   │   │   └── [id]/page.tsx       # Item detail
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   └── api/
│   │       ├── auth/
│   │       │   ├── register/route.ts
│   │       │   ├── login/route.ts
│   │       │   └── me/route.ts
│   │       ├── feed/
│   │       │   ├── route.ts          # GET feed entries
│   │       │   ├── glance/route.ts   # GET AI glance summary
│   │       │   └── [id]/route.ts     # PATCH dismiss/read
│   │       ├── sparks/
│   │       │   ├── route.ts          # GET/POST sparks
│   │       │   └── [id]/route.ts     # GET/PATCH/DELETE spark
│   │       ├── tags/
│   │       │   └── route.ts          # GET/POST tags
│   │       ├── synthesis/
│   │       │   ├── route.ts          # GET/POST conversations
│   │       │   ├── [id]/route.ts     # GET conversation
│   │       │   └── [id]/chat/route.ts # POST streaming chat
│   │       ├── upload/
│   │       │   └── csv/route.ts      # POST CSV upload
│   │       └── ai/
│   │           └── settings/route.ts # GET/PUT AI settings
│   ├── components/
│   │   ├── ui/                       # Shared UI primitives
│   │   │   ├── BottomNav.tsx
│   │   │   ├── FAB.tsx
│   │   │   ├── TagBadge.tsx
│   │   │   └── OrbAvatar.tsx
│   │   ├── feed/
│   │   │   ├── FeedCard.tsx
│   │   │   ├── InsightCard.tsx
│   │   │   ├── GlanceView.tsx
│   │   │   ├── ActivityLog.tsx
│   │   │   └── Heatmap.tsx
│   │   ├── sparks/
│   │   │   ├── SparkCard.tsx
│   │   │   ├── FilterDrawer.tsx
│   │   │   └── TagSelector.tsx
│   │   ├── synthesis/
│   │   │   ├── ChatBubble.tsx
│   │   │   ├── DraftProposal.tsx
│   │   │   └── ContextSelector.tsx
│   │   └── onboarding/
│   │       └── StepIndicator.tsx
│   ├── lib/
│   │   ├── db/
│   │   │   ├── index.ts             # Drizzle client
│   │   │   ├── schema.ts            # All table schemas
│   │   │   └── migrate.ts           # Migration runner
│   │   ├── auth.ts                  # JWT helpers, password hashing
│   │   ├── ai.ts                    # Vercel AI SDK setup
│   │   └── csv.ts                   # CSV parsing helpers
│   └── hooks/
│       ├── useAuth.ts
│       └── useFeed.ts
├── drizzle/                          # Migration files
├── scripts/
│   └── generate-test-data.ts        # Test data generator using Gemini
├── test-data/                        # Generated CSV files
├── drizzle.config.ts
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Data Model

### Users
| Column | Type | Notes |
|--------|------|-------|
| id | text (UUID) | PK |
| email | text | unique |
| passwordHash | text | bcrypt |
| displayName | text | nullable |
| createdAt | integer | unix timestamp |

### AIConfig
| Column | Type | Notes |
|--------|------|-------|
| id | text (UUID) | PK |
| userId | text | FK -> users |
| endpointUrl | text | nullable |
| apiKey | text | nullable, encrypted |
| modelPreference | text | default 'gemini-3-flash-preview' |

### DataSources
| Column | Type | Notes |
|--------|------|-------|
| id | text (UUID) | PK |
| userId | text | FK -> users |
| type | text | 'csv' (for now) |
| name | text | display name |
| config | text | JSON blob |
| lastSyncAt | integer | nullable |
| isActive | integer | boolean |

### FeedEntries
| Column | Type | Notes |
|--------|------|-------|
| id | text (UUID) | PK |
| userId | text | FK -> users |
| sourceId | text | FK -> dataSources, nullable |
| sourceType | text | 'github', 'slack', 'rss', etc. |
| title | text | |
| summary | text | AI-generated |
| originalContent | text | raw content |
| originalUrl | text | nullable |
| timestamp | integer | when the event occurred |
| isRead | integer | boolean |
| isDismissed | integer | boolean |
| createdAt | integer | unix timestamp |

### Tags
| Column | Type | Notes |
|--------|------|-------|
| id | text (UUID) | PK |
| userId | text | FK -> users |
| name | text | |
| color | text | hex color |
| icon | text | lucide icon name |

### Items (Sparks)
| Column | Type | Notes |
|--------|------|-------|
| id | text (UUID) | PK |
| userId | text | FK -> users |
| type | text | 'note', 'todo', 'journal', 'reminder' |
| title | text | |
| content | text | markdown |
| status | text | 'active', 'completed', 'archived' |
| dueDate | integer | nullable, unix timestamp |
| reminderTime | integer | nullable, unix timestamp |
| createdAt | integer | |
| updatedAt | integer | |

### ItemTags
| Column | Type | Notes |
|--------|------|-------|
| itemId | text | FK -> items |
| tagId | text | FK -> tags |
| (itemId, tagId) | | composite PK |

### FeedEntryTags
| Column | Type | Notes |
|--------|------|-------|
| feedEntryId | text | FK -> feedEntries |
| tagId | text | FK -> tags |
| (feedEntryId, tagId) | | composite PK |

### SynthesisConversations
| Column | Type | Notes |
|--------|------|-------|
| id | text (UUID) | PK |
| userId | text | FK -> users |
| title | text | |
| createdAt | integer | |
| updatedAt | integer | |

### SynthesisMessages
| Column | Type | Notes |
|--------|------|-------|
| id | text (UUID) | PK |
| conversationId | text | FK -> conversations |
| role | text | 'user', 'assistant' |
| content | text | |
| metadata | text | nullable, JSON (draft proposals etc.) |
| createdAt | integer | |

### Drafts
| Column | Type | Notes |
|--------|------|-------|
| id | text (UUID) | PK |
| userId | text | FK -> users |
| conversationId | text | FK -> conversations, nullable |
| type | text | 'note', 'todo', 'update' |
| title | text | |
| content | text | |
| sourceContext | text | JSON |
| status | text | 'pending', 'approved', 'rejected' |
| expiresAt | integer | nullable |
| createdAt | integer | |

---

## Implementation Tasks

### Phase 0: Project Scaffolding
- [x] 0.1. Initialize Next.js 15 project with TypeScript, Tailwind CSS v4, App Router
- [x] 0.2. Install dependencies: drizzle-orm, better-sqlite3, bcryptjs, jose, ai, @ai-sdk/google, papaparse, lucide-react, uuid
- [x] 0.3. Configure Tailwind with custom colors/fonts (Fraunces + Source Sans 3)
- [x] 0.4. Set up Drizzle ORM with SQLite: schema, config, migration scripts
- [x] 0.5. Set up database schema and run initial migration
- [x] 0.6. Create shared UI components: BottomNav, FAB, OrbAvatar, TagBadge
- [x] 0.7. Set up PWA manifest and basic configuration

### Phase 1: Authentication (Journey 1.1)
- [x] 1.1. Create auth utility (JWT sign/verify, password hash/compare)
- [x] 1.2. Create API routes: POST /api/auth/register, POST /api/auth/login, GET /api/auth/me
- [x] 1.3. Build registration page with email/password form
- [x] 1.4. Build login page with email/password form
- [x] 1.5. Create useAuth hook and auth middleware for protected routes
- [x] 1.6. Wire up root page to redirect based on auth state

### Phase 2: Onboarding (Journey 1.1-1.3)
- [x] 2.1. Build onboarding page with step indicator and step navigation
- [x] 2.2. Step 1: Welcome screen (hero image, value prop, CTA)
- [x] 2.3. Step 2: AI setup (model info display - we use Gemini, no user config needed beyond API key)
- [x] 2.4. Step 3: Data Sources (CSV upload intro instead of browser extension)
- [x] 2.5. Step 4: Complete screen with sample card preview
- [x] 2.6. API route: PUT /api/ai/settings to save AI config
- [x] 2.7. Mark onboarding complete and redirect to feed

### Phase 3: CSV Data Upload (replaces Journey 1.2-1.3)
- [x] 3.1. Build CSV parser utility with validation for feed entry schema
- [x] 3.2. Create API route: POST /api/upload/csv with file handling
- [x] 3.3. Build CSV upload UI in settings (Data Sources section)
- [x] 3.4. Handle CSV column mapping and preview before import
- [x] 3.5. Insert parsed entries into FeedEntries table with tag extraction

### Phase 4: Feed View (Journey 2)
- [x] 4.1. Create API route: GET /api/feed with pagination, filtering
- [x] 4.2. Create API route: GET /api/feed/glance for AI summary generation
- [x] 4.3. Create API route: PATCH /api/feed/[id] for read/dismiss
- [x] 4.4. Build FeedCard component (source icon, title, summary, time, expand/collapse)
- [x] 4.5. Build InsightCard component (dark themed, AI insight display)
- [x] 4.6. Build GlanceView component (greeting, prose summary, progress bar, priority callout)
- [x] 4.7. Build view mode switcher (Daily Feed / Activity Log toggle)
- [x] 4.8. Build ActivityLog with Heatmap component
- [x] 4.9. Assemble Feed page with all components, real data binding
- [x] 4.10. Implement "Save to Sparks" action from feed cards

### Phase 5: Sparks / Items (Journey 3)
- [x] 5.1. Create API routes: GET/POST /api/sparks, GET/PATCH/DELETE /api/sparks/[id]
- [x] 5.2. Create API routes: GET/POST /api/tags
- [x] 5.3. Build SparkCard component (note/todo/journal/reminder variants)
- [x] 5.4. Build search bar with standard text search
- [x] 5.5. Build filter drawer (type, time range, tags, context filters)
- [x] 5.6. Build Sparks list page with filters, search, sorting
- [x] 5.7. Build Item Detail page - Note mode (title + body editor)
- [x] 5.8. Build Item Detail page - Todo mode (checkbox list)
- [x] 5.9. Build Item Detail page - Journal mode (ruled lines)
- [x] 5.10. Build Item Detail page - Reminder mode
- [x] 5.11. Build tag selector bottom sheet with create new tag
- [x] 5.12. Build FAB -> create new spark flow
- [x] 5.13. Implement type switcher dropdown in detail view

### Phase 6: Synthesis / AI Chat (Journey 4)
- [x] 6.1. Create API routes: GET/POST /api/synthesis (conversation CRUD)
- [x] 6.2. Create API route: POST /api/synthesis/[id]/chat (streaming with Vercel AI SDK)
- [x] 6.3. Build conversation list page
- [x] 6.4. Build active chat interface with message bubbles and orb avatar
- [x] 6.5. Implement streaming AI responses with thinking indicator
- [x] 6.6. Build context selector bottom sheet (attach sparks/feed entries)
- [x] 6.7. Build draft proposal card in chat (AI suggests creating sparks)
- [x] 6.8. Implement draft approval flow (approve/edit/reject)

### Phase 7: Settings (Journey 5)
- [x] 7.1. Build Settings page with collapsible sections
- [x] 7.2. AI Configuration section (endpoint, API key, model, test connection)
- [x] 7.3. Data Sources section with CSV upload integration
- [x] 7.4. Capture Preferences section
- [x] 7.5. Account section (export data, sign out)

### Phase 8: AI Features Integration
- [x] 8.1. Set up Vercel AI SDK with Google provider (gemini-3-flash-preview)
- [x] 8.2. Implement feed glance summary generation (daily briefing)
- [x] 8.3. Implement AI insight generation for feed (pattern detection)
- [x] 8.4. Implement AI smart filter for sparks (natural language query -> filter)
- [x] 8.5. Implement synthesis chat with context awareness (sparks + feed entries in context)
- [x] 8.6. Implement draft proposal generation in synthesis

### Phase 9: Test Data Generation
- [x] 9.1. Create script to generate realistic feed entry CSV using gemini-3-flash-preview
- [x] 9.2. Generate ~50 feed entries across sources (GitHub PRs/issues, Slack messages, RSS articles)
- [x] 9.3. Generate ~20 sparks (mix of notes, todos, journals) as CSV
- [x] 9.4. Include realistic tags, timestamps spanning last 30 days
- [x] 9.5. Document CSV format and upload instructions

### Phase 10: Polish & PWA
- [ ] 10.1. Add loading states and skeleton screens
- [ ] 10.2. Add error boundaries and error states
- [ ] 10.3. Add empty states for all views
- [ ] 10.4. PWA: service worker, offline support, app icons
- [ ] 10.5. Mobile viewport optimization and safe areas
- [ ] 10.6. Final visual polish pass against mockup designs
