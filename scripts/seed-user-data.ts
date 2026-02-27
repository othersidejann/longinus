/**
 * Seeds test data directly into the database for an existing user.
 *
 * Usage: USER_ID=<uuid> npx tsx scripts/seed-user-data.ts
 * Or: npx tsx scripts/seed-user-data.ts  (auto-detects first user)
 */

import Database from "better-sqlite3";
import path from "path";
import { v4 as uuid } from "uuid";

const dbPath = path.join(process.cwd(), "longinus.db");
const sqlite = new Database(dbPath);
sqlite.pragma("foreign_keys = ON");

// Find user
const userId =
  process.env.USER_ID ||
  (sqlite.prepare("SELECT id FROM users LIMIT 1").get() as { id: string })?.id;

if (!userId) {
  console.error("No user found. Create a user first.");
  process.exit(1);
}

console.log(`Seeding data for user: ${userId}`);

function daysAgo(n: number): number {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(Math.floor(Math.random() * 14) + 7);
  d.setMinutes(Math.floor(Math.random() * 60));
  return Math.floor(d.getTime() / 1000);
}

function now(): number {
  return Math.floor(Date.now() / 1000);
}

// ─── Tags ────────────────────────────────────────────────────

const tagDefs = [
  { name: "work", color: "#2E5A7C", icon: "Briefcase" },
  { name: "urgent", color: "#C46B4A", icon: "AlertCircle" },
  { name: "personal", color: "#6B9B7C", icon: "User" },
  { name: "project-titan", color: "#4A7A9C", icon: "Rocket" },
  { name: "ideas", color: "#7A7470", icon: "Lightbulb" },
  { name: "learning", color: "#4A7A9C", icon: "Book" },
];

const tagMap: Record<string, string> = {};

const insertTag = sqlite.prepare(
  "INSERT OR IGNORE INTO tags (id, user_id, name, color, icon) VALUES (?, ?, ?, ?, ?)",
);

for (const t of tagDefs) {
  const id = uuid();
  insertTag.run(id, userId, t.name, t.color, t.icon);
  tagMap[t.name] = id;
}

// Re-fetch in case some existed
const existingTags = sqlite
  .prepare("SELECT id, name FROM tags WHERE user_id = ?")
  .all(userId) as Array<{ id: string; name: string }>;
for (const t of existingTags) {
  tagMap[t.name] = t.id;
}

console.log(`Tags: ${Object.keys(tagMap).length}`);

// ─── Feed Entries ────────────────────────────────────────────

interface FeedEntry {
  sourceType: string;
  title: string;
  summary: string;
  originalContent: string;
  originalUrl: string;
  daysAgo: number;
  tags: string[];
}

const feedEntries: FeedEntry[] = [
  { sourceType: "github", title: "PR #127 Merged: Implement rate limiting middleware", summary: "Added Express rate limiter with Redis backing store. Limits API requests to 100/min per user. Includes bypass for internal services and comprehensive test coverage.", originalContent: "Pull request implementing rate limiting on the API gateway. Uses express-rate-limit with ioredis store. Added 15 unit tests and updated API docs.", originalUrl: "https://github.com/acme/platform/pull/127", daysAgo: 0, tags: ["work", "urgent"] },
  { sourceType: "github", title: "Issue #89: Memory leak in WebSocket handler", summary: "Production metrics show gradual memory growth in the real-time notification service. Heap snapshots suggest event listeners aren't being cleaned up on disconnect.", originalContent: "Memory leak detected in ws-handler.ts. After 24h uptime, RSS grows from 200MB to 1.2GB. Heap snapshots show detached EventEmitter listeners accumulating.", originalUrl: "https://github.com/acme/platform/issues/89", daysAgo: 1, tags: ["work", "urgent"] },
  { sourceType: "github", title: "PR #124: Migrate auth to OIDC", summary: "Complete migration from custom JWT auth to OpenID Connect with Keycloak. All existing sessions gracefully migrated.", originalContent: "Major auth infrastructure change. Migrated 12 services to OIDC. Added Keycloak helm chart. Zero-downtime migration strategy.", originalUrl: "https://github.com/acme/platform/pull/124", daysAgo: 2, tags: ["work"] },
  { sourceType: "github", title: "New Release: Platform v3.2.0", summary: "Dashboard redesign, improved search with typo tolerance, and 40% faster API response times.", originalContent: "Release notes for v3.2.0. Dashboard redesign (React 19), Meilisearch integration, PostgreSQL query plan optimization.", originalUrl: "https://github.com/acme/platform/releases/tag/v3.2.0", daysAgo: 3, tags: ["work"] },
  { sourceType: "github", title: "PR #131: Add OpenTelemetry tracing", summary: "Instrumented all API endpoints with OpenTelemetry spans. Traces export to Jaeger for local dev and Datadog in production.", originalContent: "OpenTelemetry integration across the Node.js backend. Auto-instrumentation for Express, pg, and ioredis.", originalUrl: "https://github.com/acme/platform/pull/131", daysAgo: 4, tags: ["work"] },
  { sourceType: "github", title: "Issue #92: Flaky integration tests on CI", summary: "Test suite has 3 intermittently failing tests related to database transactions. Race condition suspected.", originalContent: "Tests failing ~15% of CI runs. Likely race condition in database fixture loading when running in parallel.", originalUrl: "https://github.com/acme/platform/issues/92", daysAgo: 5, tags: ["work"] },
  { sourceType: "github", title: "PR #128: Implement CSV export for analytics", summary: "Users can now export analytics data as CSV. Supports filtering by date range and metric type.", originalContent: "New analytics export feature. Uses Bull queue for async CSV generation. Supports datasets up to 1M rows.", originalUrl: "https://github.com/acme/platform/pull/128", daysAgo: 7, tags: ["work"] },
  { sourceType: "github", title: "PR #130: Dark mode support", summary: "Full dark mode using CSS custom properties. Respects system preference with manual override.", originalContent: "Dark mode using CSS variables. 47 component files updated. New ColorSchemeProvider context.", originalUrl: "https://github.com/acme/platform/pull/130", daysAgo: 10, tags: ["work", "personal"] },
  { sourceType: "slack", title: "Ana: Sync on marketing materials", summary: "Ana wants to review the updated branding guidelines before tomorrow's client call. She's shared a Figma link with the new color palette.", originalContent: "Hey! Can we sync on the marketing materials before the client call? I've updated the Figma with new branding guidelines.", daysAgo: 0, tags: ["work", "urgent"], originalUrl: "" },
  { sourceType: "slack", title: "Marcus: Standup notes - Auth refactor done", summary: "Marcus confirmed the auth refactor PR is ready for review. Blocking the deployment pipeline until someone approves.", originalContent: "Standup update: Auth refactor PR #124 is up and ready for review. It's blocking the release train.", daysAgo: 0, tags: ["work"], originalUrl: "" },
  { sourceType: "slack", title: "#engineering: Architecture decision - Event sourcing", summary: "Team discussion about moving the order service to event sourcing. Pros: audit trail, temporal queries.", originalContent: "Long thread about event sourcing for orders. Key points: @sarah suggests CQRS pattern, @james worried about consistency.", daysAgo: 1, tags: ["work"], originalUrl: "" },
  { sourceType: "slack", title: "Sarah: Design review feedback", summary: "Sarah left detailed feedback on the dashboard mockups. Wants the KPI cards to be more scannable.", originalContent: "Re: dashboard mockups - love the direction! KPI cards need more visual hierarchy, date picker should be sticky.", daysAgo: 2, tags: ["work"], originalUrl: "" },
  { sourceType: "slack", title: "#general: Team offsite planning", summary: "Team offsite scheduled for March 15-17. Location: Lake Tahoe cabin. Activities include hiking and workshop.", originalContent: "Team offsite confirmed! March 15-17, Lake Tahoe. Agenda: Day 1 - arrive + hike, Day 2 - system design workshop.", daysAgo: 3, tags: ["work", "personal"], originalUrl: "" },
  { sourceType: "slack", title: "DevOps: Production incident - DB failover", summary: "Brief production incident at 3:47 AM. Primary database failed over to replica. Resolved within 8 minutes.", originalContent: "Incident report: Production DB primary failed over at 03:47 UTC. Root cause: AWS EBS volume hit IOPS limit.", daysAgo: 4, tags: ["work", "urgent"], originalUrl: "" },
  { sourceType: "slack", title: "James: Lunch recommendation thread", summary: "Team sharing favorite lunch spots near the office. Top picks: Ramen Nagi, Sweetgreen, new Thai place on 3rd.", originalContent: "Anyone tried the new Thai place on 3rd? The pad see ew is incredible. Also Ramen Nagi finally reopened.", daysAgo: 5, tags: ["personal"], originalUrl: "" },
  { sourceType: "slack", title: "Ana: Weekend hiking group", summary: "Ana organizing a group hike to Mission Peak on Saturday. Meeting at 7 AM. Moderate difficulty, ~3 hours.", originalContent: "Who's in for Mission Peak this Saturday? 7 AM at Stanford Ave trailhead. We can grab brunch after.", daysAgo: 7, tags: ["personal"], originalUrl: "" },
  { sourceType: "rss", title: "The Future of Rust in WebAssembly", summary: "Deep dive into WASM's evolution and how Rust's zero-cost abstractions make it ideal for performance-critical web apps.", originalContent: "Comprehensive article on Rust + WASM ecosystem. Covers wasm-bindgen improvements, the Component Model, WASI preview 2.", originalUrl: "https://blog.example.com/rust-wasm-future", daysAgo: 0, tags: ["personal"] },
  { sourceType: "rss", title: "Typography Trends 2024: The Return of Serifs", summary: "Analysis of the shift back to serif typefaces in digital design. Features case studies from Apple, Stripe, and Linear.", originalContent: "The pendulum swings back to serifs. Major tech brands are embracing serifs for warmth and distinction.", originalUrl: "https://design.example.com/typography-trends", daysAgo: 1, tags: ["personal"] },
  { sourceType: "rss", title: "Practical Guide to Database Indexing", summary: "Hands-on guide covering B-tree vs hash indexes, composite index strategies, and common antipatterns.", originalContent: "Guide to database indexing beyond the basics. Covers multi-column index ordering, covering indexes, partial indexes.", originalUrl: "https://database.example.com/indexing-guide", daysAgo: 3, tags: ["work", "personal"] },
  { sourceType: "rss", title: "Why We Moved from Microservices Back to a Monolith", summary: "Engineering team shares their journey from 23 microservices back to a modular monolith. Reduced overhead by 60%.", originalContent: "Post-mortem on premature microservices adoption. Team of 8 engineers managing 23 services. Moved to modular monolith.", originalUrl: "https://eng.example.com/monolith-return", daysAgo: 5, tags: ["work"] },
  { sourceType: "rss", title: "Building a Personal Knowledge Graph", summary: "Tutorial on creating a Zettelkasten-inspired knowledge graph using Obsidian and custom plugins.", originalContent: "Step-by-step guide to building a personal knowledge graph. Uses Obsidian with Dataview and Templater.", originalUrl: "https://productivity.example.com/knowledge-graph", daysAgo: 6, tags: ["personal"] },
  { sourceType: "rss", title: "The State of AI Code Assistants in 2024", summary: "Comparative analysis of GitHub Copilot, Cursor, Cody, and Claude Code. Benchmarks on code completion accuracy.", originalContent: "Comprehensive benchmark of AI coding tools. Context window size correlates strongly with refactoring quality.", originalUrl: "https://devtools.example.com/ai-assistants-2024", daysAgo: 8, tags: ["work", "personal"] },
  { sourceType: "rss", title: "Designing for Calm Technology", summary: "Exploration of design principles that minimize attention demands. Ambient interfaces and progressive disclosure.", originalContent: "Amber Case's calm technology principles applied to modern app design. Attention-respectful notifications.", originalUrl: "https://ux.example.com/calm-technology", daysAgo: 10, tags: ["personal"] },
  { sourceType: "rss", title: "The Neuroscience of Flow States", summary: "Research on achieving and maintaining flow states. Key findings: 4% challenge increase, elimination of task-switching.", originalContent: "Meta-analysis of flow state research. Conditions: clear goals, immediate feedback, challenge-skill balance.", originalUrl: "https://science.example.com/flow-states", daysAgo: 14, tags: ["personal"] },
  { sourceType: "pocket", title: "Saved: How to Write Technical RFCs", summary: "Template and best practices for writing engineering RFCs. Covers problem statement, proposed solution, and rollout plan.", originalContent: "RFC writing guide. Template sections: Context, Problem Statement, Goals/Non-Goals, Proposed Solution.", originalUrl: "https://engineering.example.com/rfc-guide", daysAgo: 2, tags: ["work"] },
  { sourceType: "email", title: "Newsletter: This Week in Tech Leadership", summary: "Weekly roundup: skip-level meeting templates, building psychological safety, and handling underperformance.", originalContent: "This Week in Tech Leadership: Skip-level meeting template, psychological safety research, performance conversations.", daysAgo: 4, tags: ["work"], originalUrl: "" },
];

const insertFeed = sqlite.prepare(
  "INSERT INTO feed_entries (id, user_id, source_type, title, summary, original_content, original_url, timestamp, is_read, is_dismissed, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?)",
);
const insertFeedTag = sqlite.prepare(
  "INSERT OR IGNORE INTO feed_entry_tags (feed_entry_id, tag_id) VALUES (?, ?)",
);

let feedCount = 0;
for (const e of feedEntries) {
  const id = uuid();
  const ts = daysAgo(e.daysAgo);
  insertFeed.run(id, userId, e.sourceType, e.title, e.summary, e.originalContent, e.originalUrl || null, ts, ts);
  for (const tag of e.tags) {
    if (tagMap[tag]) insertFeedTag.run(id, tagMap[tag]);
  }
  feedCount++;
}

console.log(`Feed entries: ${feedCount}`);

// ─── Items (Sparks) ──────────────────────────────────────────

interface Spark {
  type: string;
  title: string;
  content: string;
  status: string;
  dueDate?: number;
  daysAgo: number;
  tags: string[];
}

const sparks: Spark[] = [
  { type: "note", title: "Meeting Notes: Q4 Planning", content: "## Attendees\nSarah, Marcus, James, Ana\n\n## Key Decisions\n- Budget increase approved for cloud infrastructure (+20%)\n- New hire approved: Senior Backend Engineer\n- Q4 OKR: Reduce p99 latency to <200ms\n- Dashboard redesign shipping by Nov 15\n\n## Action Items\n- Marcus: Draft job description by Friday\n- Sarah: Finalize dashboard mockups\n- James: Set up load testing environment", status: "active", daysAgo: 0, tags: ["work", "urgent"] },
  { type: "note", title: "Project Architecture Notes", content: "Key decisions for the new platform:\n\n1. **API Layer**: Express.js with OpenAPI spec-first design\n2. **Database**: PostgreSQL with Drizzle ORM\n3. **Cache**: Redis for sessions + API response caching\n4. **Queue**: BullMQ for async job processing\n5. **Search**: Meilisearch (replacing Elasticsearch)", status: "active", daysAgo: 2, tags: ["work"] },
  { type: "note", title: "Book Notes: Designing Data-Intensive Applications", content: "Chapter 5 - Replication\n\n- Leader-based replication: one leader accepts writes, followers replicate\n- Multi-leader: useful for multi-datacenter, but conflict resolution is hard\n- Leaderless: Dynamo-style, quorum reads/writes\n- Eventual consistency is not just a database property - it's a UX concern", status: "active", daysAgo: 5, tags: ["personal", "learning"] },
  { type: "note", title: "Sourdough Recipe - Attempt #3", content: "## Timeline\n- 8:00 AM - Mix levain (1:5:5)\n- 12:00 PM - Autolyse\n- 12:30 PM - Add levain + salt\n- 1:00-5:00 PM - Bulk ferment with stretch & folds\n- 5:30 PM - Cold retard overnight\n- Next morning - Bake at 500°F\n\n## Notes\n- Increased hydration to 78% - much better open crumb\n- Dutch oven gave better oven spring", status: "active", daysAgo: 9, tags: ["personal"] },
  { type: "todo", title: "Review auth module PR before Friday", content: "- [ ] Check OIDC token validation logic\n- [ ] Verify backwards compatibility with mobile clients\n- [ ] Run load tests on staging\n- [ ] Check for proper error handling on token refresh\n- [ ] Approve and merge", status: "active", dueDate: daysAgo(-1), daysAgo: 1, tags: ["work", "urgent"] },
  { type: "todo", title: "Update API documentation", content: "- [ ] Document new rate limiting headers\n- [ ] Add examples for pagination cursor format\n- [ ] Update authentication section with OIDC flow\n- [x] Fix broken links in quickstart guide", status: "active", dueDate: daysAgo(-3), daysAgo: 2, tags: ["work"] },
  { type: "todo", title: "Set up monitoring dashboards", content: "- [ ] Create Grafana dashboard for API latency\n- [ ] Add error rate panel with alerting\n- [ ] Set up business metrics dashboard\n- [ ] Configure PagerDuty integration", status: "active", dueDate: daysAgo(-5), daysAgo: 3, tags: ["work"] },
  { type: "todo", title: "Grocery run", content: "- [ ] Bread flour (King Arthur)\n- [ ] Whole milk\n- [ ] Eggs\n- [ ] Avocados\n- [x] Olive oil\n- [x] Parmesan", status: "active", daysAgo: 0, tags: ["personal"] },
  { type: "todo", title: "Prepare conference talk proposal", content: "- [ ] Choose topic: Either 'Scaling SQLite' or 'Event Sourcing in Practice'\n- [ ] Write abstract (300 words)\n- [ ] Create outline with 5 key sections\n- [ ] Prepare 2-3 code demos\n- [ ] Submit to StrangeLoop and QCon", status: "active", dueDate: daysAgo(-7), daysAgo: 4, tags: ["work", "personal"] },
  { type: "todo", title: "Email marketing team final assets", content: "- [x] Export hero banner at 2x resolution\n- [x] Prepare social media image variants\n- [ ] Write alt text for all images\n- [ ] Send via shared Drive folder", status: "completed", daysAgo: 3, tags: ["work"] },
  { type: "journal", title: "Tuesday Reflection", content: "Felt particularly productive in the morning block today. Got through the entire auth refactor review in one sitting.\n\nThe standup went long because of the event sourcing debate. Marcus has a good point about starting small.\n\nNeed to be better about taking breaks. Skipped lunch again and felt the energy crash around 3 PM.\n\nHighlight of the day: Ana's marketing materials look incredible.\n\nTomorrow: Focus on the monitoring dashboard setup.", status: "active", daysAgo: 0, tags: ["personal"] },
  { type: "journal", title: "Weekend Reflection", content: "Good weekend overall. The hike to Mission Peak was challenging but the view was worth it.\n\nSpent Saturday afternoon on sourdough - third attempt was the best yet.\n\nRead half of DDIA Chapter 5 on replication. Making me rethink our caching strategy.\n\nFeeling good about the week ahead.", status: "active", daysAgo: 2, tags: ["personal"] },
  { type: "journal", title: "Monthly Review - January", content: "## What went well\n- Shipped the rate limiting feature on time\n- Started sourdough hobby\n- Read 2 technical books\n- Morning gym routine sticking (4x/week)\n\n## What could improve\n- Still struggling with context switching\n- Need to delegate more\n- Sleep schedule slipped\n\n## Goals for February\n- Ship dashboard redesign\n- Write conference talk proposal\n- Start meditation practice", status: "active", daysAgo: 14, tags: ["personal"] },
  { type: "reminder", title: "Team standup", content: "Daily standup at 9:30 AM. Prepare update on monitoring dashboard progress.", status: "active", daysAgo: 0, tags: ["work"] },
  { type: "reminder", title: "Submit conference talk proposal", content: "Deadline for StrangeLoop CFP is March 1st. Need to finalize abstract and submit.", status: "active", dueDate: daysAgo(-3), daysAgo: 4, tags: ["work", "personal"] },
];

const insertItem = sqlite.prepare(
  "INSERT INTO items (id, user_id, type, title, content, status, due_date, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
);
const insertItemTag = sqlite.prepare(
  "INSERT OR IGNORE INTO item_tags (item_id, tag_id) VALUES (?, ?)",
);

let sparkCount = 0;
for (const s of sparks) {
  const id = uuid();
  const ts = daysAgo(s.daysAgo);
  insertItem.run(id, userId, s.type, s.title, s.content, s.status, s.dueDate || null, ts, ts);
  for (const tag of s.tags) {
    if (tagMap[tag]) insertItemTag.run(id, tagMap[tag]);
  }
  sparkCount++;
}

console.log(`Sparks: ${sparkCount}`);

// ─── Synthesis Conversation ──────────────────────────────────

const convId = uuid();
sqlite
  .prepare(
    "INSERT INTO synthesis_conversations (id, user_id, title, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
  )
  .run(convId, userId, "Weekly Planning Session", now(), now());

const messages = [
  { role: "user", content: "What should I focus on this week based on my recent activity?", daysAgo: 0 },
  { role: "assistant", content: "Based on your recent activity, here are my top priorities for you this week:\n\n1. **Auth Module PR Review** - This is blocking deployment and marked urgent. Review the OIDC token validation and backwards compatibility before Friday.\n\n2. **Monitoring Dashboards** - You have a todo for setting up Grafana dashboards. Given the recent production incident with the DB failover, this is timely.\n\n3. **Conference Talk Proposal** - The StrangeLoop deadline is approaching. I'd suggest 'Scaling SQLite' since you've been working extensively with databases lately.\n\nWould you like me to create a prioritized todo list for the week?", daysAgo: 0 },
  { role: "user", content: "Yes, create a todo for the weekly priorities", daysAgo: 0 },
  { role: "assistant", content: "I've drafted a todo for your weekly priorities. Here's what I suggest:\n\n**Weekly Priorities - Feb 24**\n- Review auth module PR (Priority: Urgent)\n- Set up Grafana monitoring dashboards\n- Draft conference talk abstract\n- Follow up on Ana's marketing materials\n- Review architecture decision on event sourcing\n\nWould you like me to save this as a spark?", daysAgo: 0 },
];

const insertMsg = sqlite.prepare(
  "INSERT INTO synthesis_messages (id, conversation_id, role, content, created_at) VALUES (?, ?, ?, ?, ?)",
);

for (const m of messages) {
  insertMsg.run(uuid(), convId, m.role, m.content, daysAgo(m.daysAgo));
}

console.log("Synthesis conversation: 1 (4 messages)");
console.log("\nDone! Start the app with: npm run dev");

sqlite.close();
