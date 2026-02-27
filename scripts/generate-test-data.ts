/**
 * Test Data Generator for Longinus
 *
 * Generates realistic CSV test data using Gemini AI.
 *
 * Usage:
 *   GOOGLE_GENERATIVE_AI_API_KEY=your-key npm run generate-test-data
 *
 * Or without AI (uses hardcoded realistic data):
 *   npm run generate-test-data
 */

import fs from "fs";
import path from "path";

const OUTPUT_DIR = path.join(process.cwd(), "test-data");

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(Math.floor(Math.random() * 14) + 7); // 7am-9pm
  d.setMinutes(Math.floor(Math.random() * 60));
  return d.toISOString();
}

// ─── Feed Entries ────────────────────────────────────────────

const feedEntries = [
  // GitHub entries
  { sourceType: "github", title: "PR #127 Merged: Implement rate limiting middleware", summary: "Added Express rate limiter with Redis backing store. Limits API requests to 100/min per user. Includes bypass for internal services and comprehensive test coverage.", originalContent: "Pull request implementing rate limiting on the API gateway. Uses express-rate-limit with ioredis store. Added 15 unit tests and updated API docs.", originalUrl: "https://github.com/acme/platform/pull/127", timestamp: daysAgo(0), tags: "work,urgent" },
  { sourceType: "github", title: "Issue #89: Memory leak in WebSocket handler", summary: "Production metrics show gradual memory growth in the real-time notification service. Heap snapshots suggest event listeners aren't being cleaned up on disconnect.", originalContent: "Memory leak detected in ws-handler.ts. After 24h uptime, RSS grows from 200MB to 1.2GB. Heap snapshots show detached EventEmitter listeners accumulating.", originalUrl: "https://github.com/acme/platform/issues/89", timestamp: daysAgo(1), tags: "work,urgent" },
  { sourceType: "github", title: "PR #124: Migrate auth to OIDC", summary: "Complete migration from custom JWT auth to OpenID Connect with Keycloak. All existing sessions gracefully migrated. Backwards-compatible token validation for mobile clients.", originalContent: "Major auth infrastructure change. Migrated 12 services to OIDC. Added Keycloak helm chart. Zero-downtime migration strategy with dual-validation period.", originalUrl: "https://github.com/acme/platform/pull/124", timestamp: daysAgo(2), tags: "work" },
  { sourceType: "github", title: "New Release: Platform v3.2.0", summary: "Release includes the new dashboard redesign, improved search with typo tolerance, and 40% faster API response times from query optimization.", originalContent: "Release notes for v3.2.0: Dashboard redesign (React 19), Meilisearch integration replacing Elasticsearch, PostgreSQL query plan optimization reducing p99 latency from 450ms to 270ms.", originalUrl: "https://github.com/acme/platform/releases/tag/v3.2.0", timestamp: daysAgo(3), tags: "work" },
  { sourceType: "github", title: "PR #131: Add OpenTelemetry tracing", summary: "Instrumented all API endpoints with OpenTelemetry spans. Traces export to Jaeger for local dev and Datadog in production. Custom span attributes for business metrics.", originalContent: "OpenTelemetry integration across the Node.js backend. Auto-instrumentation for Express, pg, and ioredis. Custom spans for payment processing and search queries.", originalUrl: "https://github.com/acme/platform/pull/131", timestamp: daysAgo(4), tags: "work" },
  { sourceType: "github", title: "Issue #92: Flaky integration tests on CI", summary: "Test suite has 3 intermittently failing tests related to database transactions. Race condition suspected in the test setup/teardown lifecycle.", originalContent: "Tests test/integration/orders.test.ts, test/integration/inventory.test.ts failing ~15% of CI runs. Likely race condition in database fixture loading when running in parallel.", originalUrl: "https://github.com/acme/platform/issues/92", timestamp: daysAgo(5), tags: "work" },
  { sourceType: "github", title: "PR #128: Implement CSV export for analytics", summary: "Users can now export their analytics data as CSV. Supports filtering by date range and metric type. Background job generates file and emails download link.", originalContent: "New analytics export feature. Uses Bull queue for async CSV generation. Supports datasets up to 1M rows with streaming write. Email notification via SendGrid when ready.", originalUrl: "https://github.com/acme/platform/pull/128", timestamp: daysAgo(7), tags: "work" },
  { sourceType: "github", title: "Dependabot: Bump express from 4.18 to 4.21", summary: "Security update for Express.js addressing CVE-2024-XXXXX. Patch fixes a path traversal vulnerability in static file serving middleware.", originalContent: "Automated security update. Express 4.21.0 patches a moderate-severity path traversal issue. No breaking changes expected.", originalUrl: "https://github.com/acme/platform/pull/132", timestamp: daysAgo(8), tags: "work" },
  { sourceType: "github", title: "PR #130: Dark mode support", summary: "Full dark mode implementation using CSS custom properties. Respects system preference with manual override. Persisted in user settings.", originalContent: "Dark mode using CSS variables and prefers-color-scheme media query. 47 component files updated. New ColorSchemeProvider context. Smooth transition animations.", originalUrl: "https://github.com/acme/platform/pull/130", timestamp: daysAgo(10), tags: "work,personal" },
  { sourceType: "github", title: "Issue #95: API pagination inconsistency", summary: "GET /api/orders uses cursor-based pagination while GET /api/products uses offset-based. Need to standardize across all list endpoints.", originalContent: "Pagination inconsistency across API endpoints. Proposal: standardize on cursor-based pagination for all list endpoints. Migration guide needed for API consumers.", originalUrl: "https://github.com/acme/platform/issues/95", timestamp: daysAgo(12), tags: "work" },

  // Slack entries
  { sourceType: "slack", title: "Ana: Sync on marketing materials", summary: "Ana wants to review the updated branding guidelines before tomorrow's client call. She's shared a Figma link with the new color palette and typography changes.", originalContent: "Hey! Can we sync on the marketing materials before the client call? I've updated the Figma with new branding guidelines: [figma link]. The color palette shifted warmer and we're using Inter now instead of Helvetica. Let me know if the hero section copy works.", timestamp: daysAgo(0), tags: "work,urgent" },
  { sourceType: "slack", title: "Marcus: Standup notes - Auth refactor done", summary: "Marcus confirmed the auth refactor PR is ready for review. Blocking the deployment pipeline until someone approves. He'll be OOO Friday.", originalContent: "Standup update: Auth refactor PR #124 is up and ready for review. It's blocking the release train so please prioritize. I'll be out Friday for a dentist appointment. Also, the new intern starts Monday - who's onboarding them?", timestamp: daysAgo(0), tags: "work" },
  { sourceType: "slack", title: "#engineering: Architecture decision - Event sourcing", summary: "Team discussion about moving the order service to event sourcing. Pros: audit trail, temporal queries. Cons: complexity, eventual consistency challenges.", originalContent: "Long thread about event sourcing for orders. Key points: @sarah suggests CQRS pattern, @james worried about read model consistency lag, @marcus proposes starting with just the payment subdomain as a pilot.", timestamp: daysAgo(1), tags: "work" },
  { sourceType: "slack", title: "Sarah: Design review feedback", summary: "Sarah left detailed feedback on the dashboard mockups. Wants the KPI cards to be more scannable and suggests moving the date picker to a sticky header.", originalContent: "Re: dashboard mockups - love the direction! Few thoughts: 1) KPI cards need more visual hierarchy, the numbers should pop more 2) Date picker should be sticky on scroll 3) Can we add sparklines to the metric cards? 4) The empty states need some love.", timestamp: daysAgo(2), tags: "work" },
  { sourceType: "slack", title: "#general: Team offsite planning", summary: "Team offsite scheduled for March 15-17. Location: Lake Tahoe cabin. Activities include hiking, workshop on system design, and team retrospective.", originalContent: "🏔️ Team offsite confirmed! March 15-17, Lake Tahoe. Agenda: Day 1 - arrive + hike, Day 2 - system design workshop + retro, Day 3 - free time + depart. Budget approved for travel. Please fill out the dietary preferences form.", timestamp: daysAgo(3), tags: "work,personal" },
  { sourceType: "slack", title: "DevOps: Production incident - DB failover", summary: "Brief production incident at 3:47 AM. Primary database failed over to replica. Root cause: disk IOPS throttling on the primary. Resolved within 8 minutes.", originalContent: "Incident report: Production DB primary failed over at 03:47 UTC. Alert fired, on-call (James) responded in 4 min. Root cause: AWS EBS volume hit IOPS limit during batch job. Failover was automatic, 23 seconds of read-only mode. Action items: 1) Upgrade to io2 volumes 2) Move batch jobs to read replica.", timestamp: daysAgo(4), tags: "work,urgent" },
  { sourceType: "slack", title: "James: Lunch recommendation thread", summary: "Team sharing favorite lunch spots near the office. Top picks: Ramen Nagi for the tonkotsu, Sweetgreen for healthy option, and the new Thai place on 3rd.", originalContent: "Anyone tried the new Thai place on 3rd? I went yesterday - the pad see ew is incredible. Also Ramen Nagi finally reopened after renovation. Their tonkotsu is still the best.", timestamp: daysAgo(5), tags: "personal" },
  { sourceType: "slack", title: "#engineering: RFC - API versioning strategy", summary: "RFC proposing URL-based API versioning (v1, v2) with 18-month deprecation windows. Includes header-based version negotiation as fallback.", originalContent: "RFC-2024-07: API Versioning. Proposal: /api/v1/, /api/v2/ URL prefix strategy. 18-month support window per version. Sunset header for deprecation signaling. SDK auto-upgrade hints. Comments due by Friday.", timestamp: daysAgo(6), tags: "work" },
  { sourceType: "slack", title: "Ana: Weekend hiking group", summary: "Ana organizing a group hike to Mission Peak on Saturday. Meeting at 7 AM at the Stanford Ave trailhead. Moderate difficulty, ~3 hours round trip.", originalContent: "Who's in for Mission Peak this Saturday? 7 AM at Stanford Ave trailhead. Moderate difficulty, about 3 hours. Bring water and sunscreen! We can grab brunch after at that place in Fremont.", timestamp: daysAgo(7), tags: "personal" },

  // RSS / Reading entries
  { sourceType: "rss", title: "The Future of Rust in WebAssembly", summary: "Deep dive into WASM's evolution and how Rust's zero-cost abstractions make it ideal for performance-critical web applications. Covers component model, WASI, and real-world benchmarks.", originalContent: "Comprehensive article on Rust + WASM ecosystem. Covers wasm-bindgen improvements, the Component Model proposal, WASI preview 2 for server-side WASM. Benchmarks show 3-5x improvement over JavaScript for compute-heavy tasks like image processing and cryptography.", originalUrl: "https://blog.example.com/rust-wasm-future", timestamp: daysAgo(0), tags: "personal" },
  { sourceType: "rss", title: "Typography Trends 2024: The Return of Serifs", summary: "Analysis of the shift back to serif typefaces in digital design. Features case studies from Apple, Stripe, and Linear showing how serifs convey warmth and authority.", originalContent: "The pendulum swings back to serifs. After a decade of geometric sans-serifs, major tech brands are embracing serifs for warmth and distinction. Case studies: Apple's use of New York, Stripe's custom serif, Linear's GT Super Display.", originalUrl: "https://design.example.com/typography-trends", timestamp: daysAgo(1), tags: "personal" },
  { sourceType: "rss", title: "Practical Guide to Database Indexing", summary: "Hands-on guide covering B-tree vs hash indexes, composite index strategies, partial indexes, and common antipatterns. PostgreSQL-focused with explain plan analysis.", originalContent: "Guide to database indexing beyond the basics. Covers: multi-column index ordering, covering indexes, partial indexes for soft-delete patterns, GIN indexes for JSONB, and how to read EXPLAIN ANALYZE output effectively.", originalUrl: "https://database.example.com/indexing-guide", timestamp: daysAgo(3), tags: "work,personal" },
  { sourceType: "rss", title: "Why We Moved from Microservices Back to a Monolith", summary: "Engineering team at a Series B startup shares their journey from 23 microservices back to a modular monolith. Reduced operational overhead by 60% and deployment time by 80%.", originalContent: "Post-mortem on premature microservices adoption. Team of 8 engineers managing 23 services. Moved to modular monolith with clear domain boundaries. Deploy went from 45min to 8min. On-call incidents dropped 70%.", originalUrl: "https://eng.example.com/monolith-return", timestamp: daysAgo(5), tags: "work" },
  { sourceType: "rss", title: "Building a Personal Knowledge Graph", summary: "Tutorial on creating a Zettelkasten-inspired knowledge graph using Obsidian and custom plugins. Covers linking strategies, spaced repetition integration, and AI-assisted tagging.", originalContent: "Step-by-step guide to building a personal knowledge graph. Uses Obsidian with Dataview and Templater plugins. Covers atomic note principles, bidirectional linking, MOCs (Maps of Content), and integrating Anki for spaced repetition.", originalUrl: "https://productivity.example.com/knowledge-graph", timestamp: daysAgo(6), tags: "personal" },
  { sourceType: "rss", title: "The State of AI Code Assistants in 2024", summary: "Comparative analysis of GitHub Copilot, Cursor, Cody, and Claude Code. Benchmarks on code completion accuracy, refactoring capabilities, and context window utilization.", originalContent: "Comprehensive benchmark of AI coding tools. Tests: function completion, bug detection, refactoring, documentation generation. Results: all tools excel at different tasks. Context window size correlates strongly with refactoring quality.", originalUrl: "https://devtools.example.com/ai-assistants-2024", timestamp: daysAgo(8), tags: "work,personal" },
  { sourceType: "rss", title: "Designing for Calm Technology", summary: "Exploration of design principles that minimize attention demands. How ambient interfaces, progressive disclosure, and respectful notifications reduce cognitive load.", originalContent: "Amber Case's calm technology principles applied to modern app design. Key concepts: peripheral awareness displays, attention-respectful notifications, progressive disclosure patterns, and the ethics of engagement metrics.", originalUrl: "https://ux.example.com/calm-technology", timestamp: daysAgo(10), tags: "personal" },
  { sourceType: "rss", title: "Edge Computing with Cloudflare Workers", summary: "Tutorial on deploying globally distributed applications with Workers, Durable Objects, and D1. Includes patterns for data consistency at the edge.", originalContent: "Building edge-first applications. Covers Workers for compute, Durable Objects for coordination, D1 for SQL at the edge, R2 for storage. Pattern: edge-optimistic with origin-authoritative fallback. Includes full code examples.", originalUrl: "https://cloud.example.com/edge-workers", timestamp: daysAgo(11), tags: "work" },
  { sourceType: "rss", title: "The Neuroscience of Flow States", summary: "Research summary on achieving and maintaining flow states. Key findings: 4% challenge increase over current ability, elimination of task-switching, and the role of norepinephrine.", originalContent: "Meta-analysis of flow state research. Conditions: clear goals, immediate feedback, challenge-skill balance (4% rule). Neurochemistry: norepinephrine + dopamine cocktail. Environmental factors: 90-minute uninterrupted blocks, reduced ambient noise to 50-70dB.", originalUrl: "https://science.example.com/flow-states", timestamp: daysAgo(14), tags: "personal" },
  { sourceType: "rss", title: "SQLite: The Most Deployed Database", summary: "Deep appreciation of SQLite's engineering. Covers its testing methodology (100% branch coverage), WAL mode performance, and why it's perfect for edge and embedded use cases.", originalContent: "SQLite appreciation post. 711x more tests than source code lines. WAL mode enables concurrent reads. Perfect for: mobile apps, edge computing, embedded systems, testing. Not suitable for: high-write concurrency, multi-server deployments.", originalUrl: "https://database.example.com/sqlite-appreciation", timestamp: daysAgo(16), tags: "work,personal" },

  // More varied sources
  { sourceType: "pocket", title: "Saved: How to Write Technical RFCs", summary: "Template and best practices for writing engineering RFCs. Covers problem statement, proposed solution, alternatives considered, and rollout plan sections.", originalContent: "RFC writing guide. Template sections: Context, Problem Statement, Goals/Non-Goals, Proposed Solution, Alternatives Considered, Rollout Plan, Open Questions. Tips: keep under 6 pages, include diagrams, set review deadline.", originalUrl: "https://engineering.example.com/rfc-guide", timestamp: daysAgo(2), tags: "work" },
  { sourceType: "pocket", title: "Saved: Beginner's Guide to Sourdough", summary: "Complete guide to starting and maintaining a sourdough starter. Covers feeding schedules, hydration ratios, and troubleshooting common problems like sluggish fermentation.", originalContent: "Sourdough guide: Day 1-7 starter creation. 1:1:1 feeding ratio (starter:flour:water). Signs of readiness: doubles in 4-6 hours, pleasant tangy smell. Common issues: hooch (pour off), sluggish rise (use warmer spot), mold (start over).", originalUrl: "https://bread.example.com/sourdough-guide", timestamp: daysAgo(9), tags: "personal" },
  { sourceType: "email", title: "Newsletter: This Week in Tech Leadership", summary: "Weekly roundup covering engineering management topics: skip-level meeting templates, building psychological safety, and handling underperformance conversations.", originalContent: "This Week in Tech Leadership: 1) Skip-level meeting template with 5 key questions 2) Research on psychological safety - Google's Project Aristotle follow-up 3) Framework for underperformance conversations 4) Book review: An Elegant Puzzle by Will Larson.", timestamp: daysAgo(4), tags: "work" },
  { sourceType: "chatgpt", title: "Research: Optimal database schema for time-series data", summary: "ChatGPT conversation exploring TimescaleDB vs ClickHouse for storing application metrics. Concluded TimescaleDB better for the team's PostgreSQL expertise.", originalContent: "Compared TimescaleDB (PostgreSQL extension) vs ClickHouse (columnar OLAP) for metrics storage. TimescaleDB wins for: existing PG expertise, SQL compatibility, hypertable partitioning. ClickHouse better for: massive scale (>1TB/day), complex aggregations.", timestamp: daysAgo(6), tags: "work" },
];

// ─── Sparks ──────────────────────────────────────────────────

const sparks = [
  { type: "note", title: "Meeting Notes: Q4 Planning", content: "## Attendees\nSarah, Marcus, James, Ana\n\n## Key Decisions\n- Budget increase approved for cloud infrastructure (+20%)\n- New hire approved: Senior Backend Engineer\n- Q4 OKR: Reduce p99 latency to <200ms\n- Dashboard redesign shipping by Nov 15\n\n## Action Items\n- Marcus: Draft job description by Friday\n- Sarah: Finalize dashboard mockups\n- James: Set up load testing environment\n- Ana: Prepare client presentation deck", status: "active", tags: "work,urgent", createdAt: daysAgo(0) },
  { type: "note", title: "Project Architecture Notes", content: "Key decisions for the new platform:\n\n1. **API Layer**: Express.js with OpenAPI spec-first design\n2. **Database**: PostgreSQL with Drizzle ORM\n3. **Cache**: Redis for sessions + API response caching\n4. **Queue**: BullMQ for async job processing\n5. **Search**: Meilisearch (replacing Elasticsearch)\n\nPerformance targets:\n- API p50 < 50ms\n- API p99 < 200ms\n- Search results < 100ms\n- Dashboard load < 2s", status: "active", tags: "work", createdAt: daysAgo(2) },
  { type: "note", title: "Book Notes: Designing Data-Intensive Applications", content: "Chapter 5 - Replication\n\n- Leader-based replication: one leader accepts writes, followers replicate\n- Multi-leader: useful for multi-datacenter, but conflict resolution is hard\n- Leaderless: Dynamo-style, quorum reads/writes\n- Eventual consistency is not just a database property - it's a UX concern\n- Read-your-writes consistency matters most for user experience", status: "active", tags: "personal", createdAt: daysAgo(5) },
  { type: "note", title: "Sourdough Recipe - Attempt #3", content: "## Timeline\n- 8:00 AM - Mix levain (1:5:5)\n- 12:00 PM - Autolyse (flour + water, no salt)\n- 12:30 PM - Add levain + salt\n- 1:00-5:00 PM - Bulk ferment with 4 stretch & folds every 30 min\n- 5:00 PM - Pre-shape\n- 5:20 PM - Final shape\n- 5:30 PM - Cold retard in fridge overnight\n- Next morning - Bake at 500°F with steam for 20 min, then 450°F for 25 min\n\n## Notes\n- Increased hydration to 78% - much better open crumb\n- Dutch oven gave better oven spring than baking stone\n- Salt: 2% of flour weight", status: "active", tags: "personal", createdAt: daysAgo(9) },
  { type: "note", title: "Vim Keybindings Cheatsheet", content: "Custom keybindings I keep forgetting:\n\n- `<leader>ff` - Find files\n- `<leader>fg` - Live grep\n- `<leader>ca` - Code action\n- `gd` - Go to definition\n- `gr` - Go to references\n- `K` - Hover docs\n- `<C-k>` - Signature help\n- `[d` / `]d` - Prev/next diagnostic\n- `<leader>rn` - Rename symbol", status: "active", tags: "work,personal", createdAt: daysAgo(15) },

  // Todos
  { type: "todo", title: "Review auth module PR before Friday", content: "- [ ] Check OIDC token validation logic\n- [ ] Verify backwards compatibility with mobile clients\n- [ ] Run load tests on staging\n- [ ] Check for proper error handling on token refresh\n- [ ] Approve and merge", status: "active", dueDate: daysAgo(-1), tags: "work,urgent", createdAt: daysAgo(1) },
  { type: "todo", title: "Update API documentation", content: "- [ ] Document new rate limiting headers\n- [ ] Add examples for pagination cursor format\n- [ ] Update authentication section with OIDC flow\n- [ ] Add WebSocket API docs\n- [x] Fix broken links in quickstart guide", status: "active", dueDate: daysAgo(-3), tags: "work", createdAt: daysAgo(2) },
  { type: "todo", title: "Set up monitoring dashboards", content: "- [ ] Create Grafana dashboard for API latency (p50, p95, p99)\n- [ ] Add error rate panel with alerting threshold\n- [ ] Set up business metrics dashboard (signups, active users, revenue)\n- [ ] Configure PagerDuty integration\n- [ ] Document runbook for common alerts", status: "active", dueDate: daysAgo(-5), tags: "work", createdAt: daysAgo(3) },
  { type: "todo", title: "Grocery run", content: "- [ ] Bread flour (King Arthur)\n- [ ] Whole milk\n- [ ] Eggs (pasture-raised)\n- [ ] Avocados\n- [ ] Cherry tomatoes\n- [ ] Fresh basil\n- [x] Olive oil\n- [x] Parmesan", status: "active", tags: "personal", createdAt: daysAgo(0) },
  { type: "todo", title: "Prepare conference talk proposal", content: "- [ ] Choose topic: Either 'Scaling SQLite' or 'Event Sourcing in Practice'\n- [ ] Write abstract (300 words)\n- [ ] Create outline with 5 key sections\n- [ ] Prepare 2-3 code demos\n- [ ] Submit to StrangeLoop and QCon", status: "active", dueDate: daysAgo(-7), tags: "work,personal", createdAt: daysAgo(4) },
  { type: "todo", title: "Dentist appointment", content: "- [x] Schedule cleaning - March 8th, 2:00 PM\n- [ ] Fill out new patient form online\n- [ ] Check if insurance covers the visit", status: "active", dueDate: daysAgo(-10), tags: "personal", createdAt: daysAgo(8) },
  { type: "todo", title: "Email marketing team final assets", content: "- [x] Export hero banner at 2x resolution\n- [x] Prepare social media image variants\n- [ ] Write alt text for all images\n- [ ] Send via shared Drive folder", status: "completed", tags: "work", createdAt: daysAgo(3) },

  // Journals
  { type: "journal", title: "Tuesday Reflection", content: "Felt particularly productive in the morning block today. Got through the entire auth refactor review in one sitting - something about that deep focus state just clicked.\n\nThe standup went long because of the event sourcing debate. I think Marcus has a good point about starting small with just the payment domain. James seems worried about consistency but I think eventual consistency is fine for our use case.\n\nNeed to be better about taking breaks. Skipped lunch again and felt the energy crash around 3 PM. Maybe I should set a timer.\n\nHighlight of the day: Ana's marketing materials look incredible. The new branding direction is warm and approachable - exactly what we needed.\n\nTomorrow: Focus on the monitoring dashboard setup. Block 2 hours in the morning for it.", status: "active", tags: "personal", createdAt: daysAgo(0) },
  { type: "journal", title: "Weekend Reflection", content: "Good weekend overall. The hike to Mission Peak was challenging but the view from the top was worth it. Need to do more outdoor activities - I've been too screen-heavy lately.\n\nSpent Saturday afternoon experimenting with sourdough again. Third attempt was the best yet - the higher hydration really made a difference. The crumb was much more open and the crust had that satisfying crackle.\n\nRead half of 'Designing Data-Intensive Applications' Chapter 5 on replication. The section on consistency models is making me rethink our caching strategy.\n\nFeeling good about the week ahead. The Q4 planning meeting set clear direction and I'm excited about the dashboard redesign project.", status: "active", tags: "personal", createdAt: daysAgo(2) },
  { type: "journal", title: "Monthly Review - January", content: "## What went well\n- Shipped the rate limiting feature on time\n- Started sourdough hobby - 3 bakes, each better than the last\n- Read 2 technical books (DDIA, Staff Engineer)\n- Morning gym routine is sticking (4x/week)\n\n## What could improve\n- Still struggling with context switching between projects\n- Need to delegate more - tried to do everything on the auth migration myself\n- Sleep schedule slipped - averaging 6.5h instead of target 7.5h\n\n## Goals for February\n- Ship dashboard redesign\n- Write and submit conference talk proposal\n- Start meditation practice (10 min/day)\n- Read 'An Elegant Puzzle' by Will Larson", status: "active", tags: "personal", createdAt: daysAgo(14) },

  // Reminders
  { type: "reminder", title: "Team standup", content: "Daily standup at 9:30 AM. Prepare update on monitoring dashboard progress.", status: "active", tags: "work", createdAt: daysAgo(0) },
  { type: "reminder", title: "Submit conference talk proposal", content: "Deadline for StrangeLoop CFP is March 1st. Need to finalize abstract and submit.", status: "active", dueDate: daysAgo(-3), tags: "work,personal", createdAt: daysAgo(4) },
];

// ─── Generate CSVs ───────────────────────────────────────────

function escapeCSV(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function generateFeedCSV(): string {
  const headers = ["sourceType", "title", "summary", "originalContent", "originalUrl", "timestamp", "tags"];
  const rows = feedEntries.map((e) =>
    [
      escapeCSV(e.sourceType),
      escapeCSV(e.title),
      escapeCSV(e.summary),
      escapeCSV(e.originalContent),
      escapeCSV(e.originalUrl || ""),
      escapeCSV(e.timestamp),
      escapeCSV(e.tags),
    ].join(","),
  );
  return [headers.join(","), ...rows].join("\n");
}

function generateSparksCSV(): string {
  const headers = ["type", "title", "content", "status", "dueDate", "tags", "createdAt"];
  const rows = sparks.map((s) =>
    [
      escapeCSV(s.type),
      escapeCSV(s.title),
      escapeCSV(s.content),
      escapeCSV(s.status || "active"),
      escapeCSV(s.dueDate || ""),
      escapeCSV(s.tags),
      escapeCSV(s.createdAt),
    ].join(","),
  );
  return [headers.join(","), ...rows].join("\n");
}

// ─── Main ────────────────────────────────────────────────────

const feedCSV = generateFeedCSV();
const sparksCSV = generateSparksCSV();

fs.writeFileSync(path.join(OUTPUT_DIR, "feed-entries.csv"), feedCSV);
fs.writeFileSync(path.join(OUTPUT_DIR, "sparks.csv"), sparksCSV);

console.log(`Generated test data in ${OUTPUT_DIR}/`);
console.log(`  feed-entries.csv: ${feedEntries.length} entries`);
console.log(`  sparks.csv: ${sparks.length} items`);
console.log();
console.log("To upload:");
console.log("  1. Start the app: npm run dev");
console.log("  2. Register an account and complete onboarding");
console.log("  3. Go to Settings > Data Sources");
console.log("  4. Upload feed-entries.csv as 'Feed Entries'");
console.log("  5. Upload sparks.csv as 'Sparks'");
