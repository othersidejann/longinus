# Longinus - Mowgli Spec (v219)

## User Journeys

### 1. Initial Setup and Data Connection

#### 1.1. Account Creation and AI Configuration

- 1.1.1. User downloads Longinus mobile app and opens it for the first time
- 1.1.2. User creates account via email magic link or secure password
- 1.1.3. User is prompted to configure their AI endpoint in Settings
- 1.1.4. User enters OpenAI-compatible base URL and API key (or selects "Local" with pre-populated localhost endpoint)
- 1.1.5. System validates connection with a test ping and confirms "Synthesis Engine" status
- 1.1.6. User completes profile with display name and notification preferences

#### 1.2. Browser Extension Installation

- 1.2.1. User navigates to "Data Sources" in Settings
- 1.2.2. System provides links to install Longinus Browser Extension for Chrome/Firefox/Safari
- 1.2.3. User installs extension on desktop browser and authenticates with Longinus account
- 1.2.4. Extension requests permissions for specific domains (GitHub.com, Slack web app, ChatGPT web interface, etc.)
- 1.2.5. User configures which sources to sync (GitHub repos, specific Slack workspaces, WhatsApp Web if accessible) via the Extension Configuration Dashboard
- 1.2.6. Extension begins background scraping and pushes structured data to Longinus backend
- 1.2.7. Mobile app displays "Sync Active" indicators for connected sources

#### 1.3. Feed Initialization

- 1.3.1. System processes incoming data from all connected sources
- 1.3.2. AI engine (running on user-configured endpoint) generates summaries of recent activity:
  - 1.3.2.1. GitHub: Commit summaries, PR status changes, issue assignments
  - 1.3.2.2. Slack: Thread summaries ignoring "Thanks", "Ok", emoji-only messages
  - 1.3.2.3. WhatsApp (if exported/synced): Group highlights, direct message priorities
  - 1.3.2.4. AI Chats: Topic clusters from recent conversations
- 1.3.3. System ingests RSS feeds user has configured (if any)
- 1.3.4. Feed becomes populated with categorized entries (Communication vs Reading)
- 1.3.5. System generates first "Insight" based on initial pattern detection (e.g., "You seem most active on GitHub on Tuesday mornings")

### 2. Daily Feed Consumption and Interaction

#### 2.1. Morning Feed Review

- 2.1.1. User opens Longinus and lands on Feed view (default screen)
- 2.1.2. **View Mode Switcher**: At the very top of the Feed View, a toggle allows users to switch between two modes:
  - 2.1.2.1. **Daily Feed**: The default chronological/relevance-sorted stream with AI-generated Glance View (see 2.1.3)
  - 2.1.2.2. **Activity Log**: A visual dashboard showing a GitHub-style contribution matrix heatmap that displays activity patterns over the month, with dots colored according to user's tag colors to show what types of activities were performed. The layout features a compact side-by-side heatmap with quick stats (Total Sparks, Streak, Top tag), a pie chart visualization for the tag breakdown showing the distribution of spark types with colors matching the tag system (Primary Blue for Work, Accent for Urgent, Sage Green for Personal/Research, Light Gray for Other) alongside a legend displaying tag names, counts, and percentages, and a recent activity highlights section.
  - 2.1.2.3. **Activity Log Cell Interaction**: When a user taps on a heatmap cell in Activity Log mode, a popover appears displaying:
    - Total number of sparks for that day
    - Visual breakdown by tag type (Work, Urgent, Personal, Other) using the same color system as the heatmap
    - Tag breakdown shown as horizontal bars or stacked visualization with counts
    - Popover is positioned near the tapped cell with clear dismissal affordance
- 2.1.3. **Glance View** (Above Filters, Daily Feed mode only): An AI-generated narrative summary displays above the filter toggle at the top of the Feed, using prose with rich visual highlighting to make key information instantly scannable:
  - 2.1.2.1. Concise greeting with time-aware context (e.g., "Good morning" vs "Good evening")
  - 2.1.2.2. AI-generated prose that surfaces specific, actionable sparks with names, context, and details (e.g., "Ana wants to sync on marketing materials" rather than "5 unread messages")
  - 2.1.2.3. Aggressive inline highlighting: names (bold, colored), topics (medium bold, subtle background), deadlines/actions (accent color), and key quantities (colored badges)
  - 2.1.2.4. Category indicators inline within prose using color-coded badges (Communication in blue, Reading in orange) and icon treatments
  - 2.1.2.5. Visual hierarchy through multiple emphasis levels: critical sparks (accent background + bold), important sparks (bold text), supporting details (normal text)
  - 2.1.2.6. Progress indicator with percentage and sparks reviewed count
  - 2.1.2.7. Priority callouts as separate, visually distinct actionable sparks with clear framing
  - 2.1.2.8. Clean typography (Fraunces for emphasis/headings, Source Sans 3 for body) with strategic use of font weights and colors
  - 2.1.2.9. Close/dismiss button to hide the Glance View
  - 2.1.2.10. When Glance View is visible (default state), the main "Your Feed" header title is hidden; when Glance View is dismissed/closed, the header title reappears and a "View Summary" link is shown next to the date

- 2.1.3. Feed displays unified stream sorted by relevance (not just chronology), with category badges:
  - 2.1.3.1. Communication: GitHub, Slack, WhatsApp, AI chat summaries
  - 2.1.3.2. Reading: RSS articles, saved web content
- 2.1.4. AI-filtered view hides low-value sparks (auto-filtered noise from Q&A configuration)
- 2.1.5. Feed displays a unified, chronological/relevance-sorted stream showing all content types mixed together:
  - 2.1.5.1. Communication sparks: GitHub, Slack, WhatsApp, AI chat summaries
  - 2.1.5.2. Reading sparks: RSS articles, saved web content
  - 2.1.5.3. AI Insight cards: Pattern recognition insights interspersed naturally in the feed, visually distinct with lightbulb icon and marginalia accent
- 2.1.6. Each feed card displays: source icon, summarized headline, key detail extraction, timestamp
- 2.1.7. User taps card to expand:
  - 2.1.7.1. View full summary
  - 2.1.7.2. See original context snippet (if available)
  - 2.1.7.3. Action buttons: "Save to Sparks", "Create Todo", "Add to Journal", "Dismiss"

#### 2.2. Spark Creation from Feed

- 2.2.1. User chooses to save feed spark to personal knowledge base
- 2.2.2. System creates new Spark with:
  - 2.2.2.1. Content: Summary + link to source
  - 2.2.2.2. Source metadata: origin system, external ID, URL
  - 2.2.2.3. Default type: "Note" (modifiable later)
- 2.2.3. System displays confirmation toast and offers to edit immediately or continue browsing

#### 2.3. Insight Review

- 2.3.1. Insights appear interspersed naturally in the Feed View's unified stream, visually distinct with a dark blue background and light text, lightbulb icon, and specialized action buttons (Ask AI to Elaborate, Create Reminder)
- 2.3.2. Insights may include:
  - 2.3.2.1. "You haven't journaled in 3 days—correlation shows lower task completion follows gaps"
  - 2.3.2.2. "High Slack activity detected yesterday but low GitHub commits—potential context switching cost"
  - 2.3.2.3. "Recurring theme in your Claude chats: 'focus' mentioned 12 times this week"
  - 2.3.2. When viewing an insight card in the feed, user can tap to expand and see:
  - 2.3.2.1. Full insight content and supporting pattern data
  - 2.3.2.2. Action buttons: "Go to Synthesis >" (opens Synthesis Space), "Create Reminder" (converts insight to actionable reminder), "Acknowledge" (marks as reviewed)

### 3. Frictionless Capture

#### 3.1. Home Screen Widget Capture

- 3.1.1. User installs Longinus home screen widget (system-level iOS/Android widget)
- 3.1.2. User taps widget while outside the app
- 3.1.3. System opens Longinus directly to Quick Capture modal
- 3.1.4. Modal presents:
  - 3.1.4.1. Text input field (voice-to-text enabled)
  - 3.1.4.2. Type selector: Note | Todo | Reminder | Journal
  - 3.1.4.3. If Todo selected: UI hint automatically set to "checks" if user types [ ] items
- 3.1.5. User submits capture
- 3.1.6. Spark saves immediately to backend with "inbox" status
- 3.1.7. User returns to previous app (Android) or sees confirmation (iOS)

#### 3.2. In-App Quick Capture

- 3.2.1. From any screen in Longinus, user taps persistent floating capture button
- 3.2.2. Bottom sheet expands with same capture interface as widget
- 3.2.3. Smart parsing detects temporal references:
  - 3.2.3.1. "Meeting tomorrow 3pm" → Creates Reminder with due_date extracted
  - 3.2.3.2. "Buy milk [ ] eggs [ ] bread" → Creates Note with ui_hint="checks", markdown content with [ ] syntax
- 3.2.4. User can swipe capture types or use natural language to let AI determine type

#### 3.3. Share Sheet Capture

- 3.3.1. User highlights text or finds a link in another app (e.g., Browser, Slack)
- 3.3.2. User taps native OS "Share" button
- 3.3.3. User selects "Longinus" from the Share Sheet
- 3.3.4. System opens Longinus Share Extension (simplified capture UI)
- 3.3.5. Input field is pre-filled with shared text and/or URL
- 3.3.6. If a URL is detected, system automatically sets `external_url` and suggests `source=manual`
- 3.3.7. User selects Spark type (defaults to Note) and adds any additional comments
- 3.3.8. User submits capture
- 3.3.9. Spark is saved to backend and user returns to source app

### 4. Synthesis Space - Agentic AI Interaction

#### 4.1. Entering Synthesis Space

- 4.1.1. User navigates to Synthesis tab (distinct from Feed)
- 4.1.2. System displays conversation history list showing recent synthesis sessions
- 4.1.3. User can tap "View All" to access complete conversation history with pagination
- 4.1.3.1. In "All Conversations" view, user can filter by time period using filter chips (All Time, Last 7 Days, Last 30 Days, Last 3 Months) or select "Custom" to define a specific date range
- 4.1.4. User taps "New Synthesis" or continues existing thread
- 4.1.5. Chat interface loads with context: "I have access to your recent Feed, Sparks, and Insights"
- 4.1.6. In active chat, user can tap the more menu (three dots icon) in the header to access conversation management options:
  - 4.1.6.1. Rename: Opens inline editor or modal to change the conversation title
  - 4.1.6.2. Share: Generates shareable link or opens native share sheet for conversation transcript
  - 4.1.6.3. Export: Downloads conversation as JSON or markdown file
  - 4.1.6.4. View Context: Shows the current context window (which Sparks/FeedEntries are included)
  - 4.1.6.5. Delete: Prompts for confirmation before permanently deleting the conversation

#### 4.2. Querying and Reasoning

- 4.2.1. User sends natural language query (e.g., "Look at my last week and tell me what I should prioritize")
- 4.2.2. System constructs context window including:
  - 4.2.2.1. Recent Feed entries (last 7 days)
  - 4.2.2.2. Open Todos and overdue Reminders
  - 4.2.2.3. Recent Journal entries
  - 4.2.2.4. Pattern Insights data
- 4.2.3. AI (via user-configured endpoint) processes and responds with analysis
- 4.2.4. Response includes citations to source Sparks/FeedEntries (linked references)

#### 4.3. Tool Invocation and Draft Creation

- 4.3.1. User requests action: "Create a todo to review the Slack thread about API changes, and remind me tomorrow at 9am"
- 4.3.2. AI identifies two tool calls needed:
  - 4.3.2.1. create_spark (type: todo, content: "Review Slack thread about API changes", due_date: tomorrow)
  - 4.3.2.2. create_spark (type: reminder, content: "Review API changes thread", due_date: tomorrow 9am)
- 4.3.3. System creates Drafts for both actions with status "pending"
- 4.3.4. AI message displays: "I've prepared these actions for you" with inline preview cards in the chat stream showing proposed Sparks
- 4.3.5. Draft cards show:
  - 4.3.5.1. Proposed content and metadata
  - 4.3.5.2. "Approve", "Edit", and "Reject" buttons directly in the chat interface
- 4.3.6. User can tap Approve to execute, Edit to modify (navigates to ItemDetailView in draftEditMode), or Reject to discard
- 4.3.7. Upon approval, Drafts convert to active Sparks with full provenance (created_by: AI, approved_by: User)
- 4.3.8. If rejected, Drafts marked rejected and archived (not visible in main lists)
- 4.3.9. Drafts can also be viewed and managed from Sparks view using the "Drafts" filter option

### 5. Spark Management and Universal View

#### 5.1. Browsing All Sparks

- 5.1.1. User navigates to Sparks tab (Library view)
- 5.1.2. System displays all Sparks in reverse chronological order
- 5.1.3. **Advanced Filtering Interface** - An optional drawer-based filtering system with clean, minimal design:

  - 5.1.3.1. **Filter Drawer**: Collapsible bottom sheet that slides up when activated via filter button (sliders icon) in the header, positioned next to the search bar. By default, the filter drawer is closed to maintain a clean spark list view. When open, a backdrop overlay dims the main content.

  - 5.1.3.2. **Type Filter**: Simple vertical list with checkboxes and count indicators: All Sparks (42), Notes (18), Todos (15), Journal (7), Drafts (2). Clean list items with hover states, no card containers or borders.

  - 5.1.3.3. **Visual Time Range Filter**: Calendar-style date picker displayed within the drawer:
  - Clean, utilitarian monthly calendar grid with no color coding
  - Day labels (S M T W T F S) at top of each week row
  - Dates displayed as simple numbers in cells
  - Month navigation with previous/next arrows to cycle through months
  - Current month indicator at top
  - Activity indicators: small dots or subtle markers on dates with spark activity
  - Quick preset buttons: Today, This Week, Last 7 Days, Last 30 Days
  - Selected date range shown with clear visual emphasis (border/background)
  - No card wrapping - direct presentation

  - 5.1.3.4. **Rich Tag Filter**: Color-coded tag filtering using the 4-color palette:
  - Primary Blue (#2E5A7C) for work/professional
  - Accent (#C46B4A) for urgent items
  - Sage Green (#6B9B7C) for personal/research
  - Light Gray (#7A7470) for other items
  - Compact vertical list with checkboxes and color dots
  - Tag count badges showing number of items per tag
  - Clean list items without card containers

  - 5.1.3.5. **Connected Context Filter**: Shows which sources sparks are connected to:
  - Source checkboxes: Manual, GitHub, Slack, RSS, WhatsApp
  - Simple list layout with icon indicators
  - No card containers

  5.1.3.6* **Smart Filter**: Prominent gradient button at the bottom of the filter drawer to activate AI filtering mode:
  - When activated, search bar switches to AI mode with natural language input
  - Natural language input: "Show me all urgent work items from the last week"
  - AI parses request and applies filters automatically
  - Filters are applied silently without showing filter chips to maintain a clean, conversational interface

  - 5.1.3.7. **Active Filter Chips**: When filters are applied and drawer is closed, show compact dismissible chips above the spark list showing: Type, Time Range, Tags, Context. "Clear All" option available.

  - 5.1.3.8. **Filter Combinations**: All filters work together and can be combined. Selected filters persist and can be cleared.

  - 5.1.3.9. **Visual Design**: Spark cards use subtle shadows instead of heavy borders. Draft cards use a left accent border instead of dashed borders. Overall interface is clean and minimal with reduced visual clutter.

#### 5.1.4. **Tag Color System**: Tags support a streamlined color palette for visual identification and categorization:

- 5.1.4.1. Primary Blue (#2E5A7C): Default work/professional items and communication
  - 5.1.4.2. Accent (#C46B4A): Urgent or high-priority items
  - 5.1.4.3. Sage Green (#6B9B7C): Personal, health, wellness, learning, and research items
  - 5.1.4.4. Light Gray (#7A7470): Uncategorized or miscellaneous items
  - 5.1.4.5. These tag colors are used in the Activity Log's contribution heatmap to visualize activity patterns by tag category
- 5.1.4. Search bar performs full-text across content and metadata
- 5.1.5. Spark cards display assigned tags as small pill badges below the title/preview
- 5.1.6. When Drafts filter is active, cards display with normal card styling (same as other spark types) but include draft-specific elements: expiry countdown, source conversation link, and inline Approve/Edit/Reject buttons

#### 5.2. Type Flexibility and Conversion

- 5.2.1. User opens Spark detail view
- 5.2.2. If Spark is text with [ ] and [x] markdown, UI renders as interactive checklist (UI hint = "checks")
  - 5.2.3. User can add, edit, and remove tags via the tags section in the detail view:
  - 5.2.3.1. Tags are displayed as pill badges with color coding, icon indicators, and an "×" to remove
  - 5.2.3.2. Tapping "+" opens a streamlined tag selection bottom sheet with:
    - Popular Tags section: Previously used tags displayed as compact colored pill badges with icon and name, selected tags show a checkmark indicator
    - Optional "Create New Tag" section (collapsed by default): Shows a toggle/expand button. When expanded, reveals simplified inline creation with text input, compact color picker row (6 colors), and compact icon picker row (8 icons)
  - 5.2.3.3. Users can select/deselect multiple tags at once
  - 5.2.3.4. The interface is minimal with no search bar or usage counts, focusing on quick selection and creation
- 5.2.4. User can toggle Spark type:
  - 5.2.4.1. Note → Todo: Adds due_date field, status becomes "open"
  - 5.2.4.2. Todo → Journal: Removes due_date, adds timestamp header formatting
  - 5.2.4.3. Any type → Reminder: Sets specific reminder_time metadata
- 5.2.5. Conversions preserve original markdown content (todos use [ ] syntax internally)
- 5.2.6. When editing a Draft (opened from Synthesis or Sparks view), a banner displays "Editing Draft" with source reference, and the save button becomes "Approve Edited"

#### 5.3. Editing and Rich Content

- 5.3.1. Spark edit view provides markdown editor
- 5.3.2. Checklist items render with native mobile checkboxes if ui_hint="checks"
- 5.3.3. Toggling checkbox updates markdown from [ ] to [x] and vice versa
- 5.3.4. **Send to Synthesis**: From the Item Detail View, users can send any Spark to Synthesis Space for AI-powered reasoning:
  - 5.3.4.1. Accessible via the more menu (three dots) with "Send to Synthesis" option
  - 5.3.4.2. Also accessible via the footer action bar as a dedicated button
  - 5.3.4.3. When triggered, opens Synthesis Space with a new conversation or adds the Spark to an existing conversation's context
  - 5.3.4.4. The Spark's content becomes part of the AI's context window for that conversation
  - 5.3.4.5. Uses the Sparkles icon to visually associate with the Synthesis tab
- 5.3.5. User can add, edit, and remove tags via the tags section in the detail view:
  - 5.3.4.1. Tags are displayed as pill badges with color coding and icon indicators, with an "×" to remove
  - 5.3.4.2. Tapping "+" opens a minimal tag selection bottom sheet with:
    - Popular Tags section: previously used tags as compact colored pill badges with icon, name, and checkmark for selected state
    - Optional "Create New Tag" section (collapsed by default): Shows a toggle/expand button. When expanded, reveals streamlined inline creation with text input, compact color picker row (6 colors), and compact icon picker row (8 icons)
  - 5.3.4.3. Multiple tags can be selected/deselected simultaneously; selected state is visually indicated with a checkmark
  - 5.3.4.4. The interface is designed for elegance and speed, with no search bar or usage count badges
  - 5.3.4.5. Color palette: Primary Blue (#2E5A7C), Accent (#C46B4A), Light Blue (#4A7A9C), Green (#6B9B7C), Light Orange (#B8765A), Gray (#7A7470)
- 5.3.5. User can add source attribution manually or edit AI-generated metadata
- 5.3.6. Journal entries automatically prepend timestamp headers (editable)
- 5.3.7. Tags section appears at the bottom of the screen (above the footer), showing current tags with inline editing capability

## Data Model

### Spark

The unified core entity representing any user-created or AI-ingested content (notes, todos, journal entries, reminders).

**Fields:**

* `id`: UUID primary key
* `user_id`: Foreign key to User
* `content`: Text (markdown content, todos stored with [ ] and [x] syntax)
* `spark_type`: Enum [`note`, `todo`, `journal`, `reminder`] (affects default UI presentation)
* `status`: Enum [`active`, `archived`, `completed`] (completed only applicable to todos/reminders)
* `due_date`: Timestamp (optional, present for todos and reminders)
* `reminder_time`: Timestamp (optional, specific time for reminder notifications; if recurring, represents next occurrence)
* `recurrence_rule`: String (optional, defines recurrence pattern e.g., "RRULE:FREQ=WEEKLY;BYDAY=MO")
* `ui_hint`: Enum [`default`, `checks`] (renders as checklist if checks)
* `source`: Enum [`manual`, `github`, `slack`, `whatsapp`, `chatgpt`, `claude`, `gemini`, `rss`, `ai_generation`, `share_sheet`] (provenance)
* `external_id`: String (optional reference to original source, e.g., GitHub issue ID, Slack message timestamp)
* `external_url`: String (optional link back to original)
* `title`: String (optional, extracted or manually set, for quick reference)
* `tags`: Array of Strings (optional, user-defined tags for categorization and filtering, e.g., ["work", "project-titan", "urgent"])
* `created_at`: Timestamp
* `updated_at`: Timestamp
* `ai_metadata`: JSON (optional structured data from AI processing, e.g., sentiment, extracted entities)

**Relationships:**

* Has many `FeedEntry` (if this Spark appears in Feed)
* Has many `Draft` (if AI suggested modifications to this spark)
* Belongs to `User`

### FeedEntry

Processed, AI-summarized representation of external activity or reading material for the Feed view.

**Fields:**

* `id`: UUID primary key
* `user_id`: Foreign key to User
* `spark_id`: Foreign key to Spark (nullable, if derived from existing spark)
* `source_type`: Enum [`github`, `slack`, `whatsapp`, `chatgpt`, `claude`, `gemini`, `rss`, `system_insight`]
* `category`: Enum [`communication`, `reading`] (for filter toggle)
* `summary_title`: String (AI-generated headline)
* `summary_body`: Text (AI-generated brief)
* `importance_score`: Float (0-1, AI-calculated relevance)
* `raw_data_ref`: JSON (pointers to raw ingested data)
* `is_filtered`: Boolean (AI determination if noise)
* `created_at`: Timestamp
* `acknowledged_at`: Timestamp (nullable, when user marked as seen)

**Relationships:**

* Belongs to `User`
* Belongs to `Spark` (optional)

### Conversation

A chat session in the Synthesis Space.

**Fields:**

* `id`: UUID primary key
* `user_id`: Foreign key to User
* `title`: String (auto-generated or user-edited)
* `context_window`: JSON (references to Sparks/FeedEntries included in context)
* `created_at`: Timestamp
* `updated_at`: Timestamp

**Relationships:**

* Has many `Message`
* Belongs to `User`

### Message

Individual messages within a Synthesis Space conversation.

**Fields:**

* `id`: UUID primary key
* `conversation_id`: Foreign key to Conversation
* `role`: Enum [`user`, `assistant`, `system`]
* `content`: Text (message content)
* `context_refs`: JSON (references to Sparks/FeedEntries cited in this message)
* `created_at`: Timestamp

**Relationships:**

* Belongs to `Conversation`
* Has many `ToolCall` (if assistant message triggered actions)

### ToolCall

Record of AI attempting to perform an action on the platform (agentic behavior).

**Fields:**

* `id`: UUID primary key
* `message_id`: Foreign key to Message
* `tool_name`: String (e.g., `create_spark`, `update_spark`, `delete_spark`, `search_sparks`)
* `arguments`: JSON (parameters passed to tool)
* `result`: JSON (return value from execution, if executed)
* `status`: Enum [`pending`, `completed`, `failed`]
* `created_draft_id`: Foreign key to Draft (nullable, if this tool call generated a draft for approval)

**Relationships:**

* Belongs to `Message`
* Has one `Draft` (optional)

### Draft

Pending action proposed by AI awaiting user approval (Draft-first confirmation model).

**Fields:**

* `id`: UUID primary key
* `user_id`: Foreign key to User
* `tool_call_id`: Foreign key to ToolCall
* `draft_type`: Enum [`create_spark`, `update_spark`, `delete_spark`, `create_reminder`]
* `proposed_changes`: JSON (complete snapshot of proposed entity state)
* `target_spark_id`: Foreign key to Spark (nullable, for updates/deletes)
* `status`: Enum [`pending`, `approved`, `rejected`, `expired`]
* `user_note`: Text (optional user comment during approval/rejection)
* `expires_at`: Timestamp
* `created_at`: Timestamp
* `resolved_at`: Timestamp

**Relationships:**

* Belongs to `User`
* Belongs to `ToolCall`
* Belongs to `Spark` (target, optional)

### Insight

AI-generated pattern recognition and proactive observations (active insights feature).

**Fields:**

* `id`: UUID primary key
* `user_id`: Foreign key to User
* `insight_type`: Enum [`pattern`, `correlation`, `suggestion`, `trend`]
* `title`: String (short description)
* `content`: Text (detailed insight)
* `supporting_data_refs`: JSON (references to Sparks/FeedEntries that support this insight)
* `confidence_score`: Float (0-1, AI certainty)
* `acknowledged_at`: Timestamp (nullable)
* `dismissed_at`: Timestamp (nullable)
* `created_at`: Timestamp

**Relationships:**

* Belongs to `User`

### DataSource

Configuration for external data ingestion via browser extension.

**Fields:**

* `id`: UUID primary key
* `user_id`: Foreign key to User
* `source_type`: Enum [`github`, `slack`, `whatsapp_web`, `chatgpt`, `claude`, `gemini`, `rss_feed`]
* `config`: JSON (source-specific: tokens, workspace IDs, repo lists, RSS URLs, filters)
* `last_sync_at`: Timestamp
* `sync_status`: Enum [`active`, `error`, `paused`]
* `error_message`: Text (last error if any)
* `created_at`: Timestamp

**Relationships:**

* Belongs to `User`

### User

Account and configuration entity.

**Fields:**

* `id`: UUID primary key
* `email`: String (unique)
* `password_hash`: String (if password auth)
* `display_name`: String
* `ai_endpoint_url`: String (OpenAI-compatible base URL)
* `ai_api_key`: String (encrypted)
* `ai_model_preference`: String (e.g., "gpt-4", "claude-3-opus", "local-model")
* `notification_preferences`: JSON (push, email, quiet hours)
* `widget_config`: JSON (quick capture default type, etc.)
* `created_at`: Timestamp
* `updated_at`: Timestamp

**Relationships:**

* Has many `Spark`
* Has many `FeedEntry`
* Has many `Conversation`
* Has many `Draft`
* Has many `Insight`
* Has many `DataSource`

## Frontend

#### Navigation Structure

* Bottom tab bar (mobile primary navigation):
  * Feed (home/default)
  * Synthesis (chat interface)
  * Sparks (library/universal view)
  * Settings
* Floating Action Button (persistent across tabs except Synthesis): Quick Capture trigger
* System status indicators: AI endpoint connectivity, last sync timestamp for data sources

#### Quick Capture Interface

* Appears as:
  * Full-screen modal when triggered from widget launch
  * Bottom sheet when triggered from in-app FAB
* Content elements:
  * Text input with voice-to-text affordance
  * Type selector (Note/Todo/Journal/Reminder)
  * Smart parsing preview (shows interpreted due dates/times)
  * Submit action

#### Feed Card Components

* Universal card structure:
  * Source icon indicator
  * Category badge (Communication/Reading)
  * Summary headline (AI-generated)
  * Timestamp
  * Relevance indicator (optional visual weight)
* Expanded state:
  * Full summary text
  * Original content snippet (if available)
  * Action toolbar: Save to Sparks, Create Todo, Add to Journal, Dismiss, Share

#### Draft Preview Cards

* Visual representation of pending AI action:
  * Action type icon
  * Before/After diff (for updates) or Content preview (for creates)
  * Source reference (which AI conversation generated this)
  * Action buttons: Approve, Edit, Reject

#### Share Extension

* Triggered via native OS Share Sheet when user selects "Longinus" from another app.
* Appears as a minimal system sheet or view controller overlay.
* Content elements:
  * Header: "Add to Longinus"
  * Text area pre-filled with shared content (text and/or URL)
  * URL detection: If input is a URL, auto-populate `external_url` field
  * Type selector (defaults to Note)
  * Submit action ("Save")
* Behavior:
  * On submit, creates Spark with `source=share_sheet`.
  * Returns user immediately to the source app.

### FeedViewScreen

Summary: Displays an AI-curated stream of activities from connected sources (GitHub, Slack, etc.) and insights, with a new Activity Log view mode featuring GitHub-style contribution heatmaps.

Preview size: 390x844

#### Preview states

State | Name | Description
------|------|--------------------------------
ID: default | Default | Daily Feed mode. Displays the chronological list of mixed FeedEntry cards (Communication, Reading, and Insight cards interspersed). No filters exist - all content is shown in a unified stream. No cards are expanded. The main "Your Feed" header title is hidden. The AI-generated glance summary with narrative digest and visual indicators is expanded and visible at the top. Insight cards use the dark background design.
ID: glanceViewClosed | Glance View Closed | Daily Feed mode. The user has dismissed the AI-generated glance summary. The main "Your Feed" header title is visible. The glance summary section is collapsed/hidden. A "View Summary" link appears next to the date (separated by a bullet point) in the header to re-open the glance view. Displays the chronological list of mixed FeedEntry cards (Communication, Reading, and Insight cards interspersed). All content is shown in a unified stream.
ID: cardExpanded | Feed Item Expanded | Daily Feed mode. A FeedEntry card is expanded, showing the full summary text, original context snippet, and the action toolbar. The AI-generated glance summary is hidden. The main "Your Feed" header title is visible. The action toolbar uses a split emphasis layout with clear visual hierarchy: the Save button occupies 50% width with a solid blue background (#2E5A7C), white text, shadow-md effect, and displays "Save to Sparks" with an icon as the primary action. The remaining 50% is split between Create Todo and Dismiss buttons, which are icon-only with borders. All content types are shown in the unified mixed stream.
ID: socialMediaInsight | Social Media Insight Variation | Daily Feed mode. The user has dismissed the AI-generated glance summary (same as glanceViewClosed). The main "Your Feed" header title is visible with a "View Summary" link. Displays the chronological list of mixed FeedEntry cards. One of the Insight cards in the feed features social media outreach themed content about engagement patterns and posting suggestions, maintaining the same dark blue (#1E3D54) visual design.
ID: emptyState | Empty State | Daily Feed mode. No data sources are connected. The screen displays the empty state with onboarding guidance prompting the user to install the browser extension or connect sources.
ID: activityLog | Activity Log - Default | Activity Log mode. Compact side-by-side layout with heatmap on left and stats column on right (Total Sparks, Streak, Top tag). Tag breakdown section features a centered pie chart at the top with subtle drop shadow and white stroke between segments. The legend is positioned below the pie chart in a horizontal, flexible layout showing tag names, counts, and percentages. Recent activity highlights section showing recent items with colored indicators. Compact legend at bottom.
ID: activityLog_popover | Activity Log - Popover Open | Activity Log mode with a heatmap cell popover open. Shows the same layout as the default Activity Log, but with a popover overlay visible near a selected heatmap cell (e.g., October 18). The popover displays the total spark count for that day (e.g., "8 items") and a visual breakdown by tag type using horizontal bars with colors matching the tag system: Primary Blue (#2E5A7C) for Work, Accent (#C46B4A) for Urgent, Sage Green (#6B9B7C) for Personal/Research, and Light Gray (#7A7470) for Other. The popover has a card-like styling with shadow, border (#E8E4DF), and a close/dismiss affordance.

#### Contents

Primary consumption surface with two view modes: Daily Feed and Activity Log.

**View Mode Switcher:**
* Segmented control at the very top of the screen
* Two options: "Daily Feed" and "Activity Log"
* Visually distinct with active state showing white background and blue text
* Always visible regardless of selected mode

**Daily Feed Mode:**

* Header: "Your Feed" (hidden when Glance View is expanded)
* **Glance View**: AI-generated narrative summary with rich visual highlighting for maximum scannability:
  - Concise, time-aware greeting
  - Prose with aggressive inline highlighting: names (bold, colored), topics (medium bold, subtle background), deadlines/actions (accent color), quantities (badges)
  - Category indicators using color-coded badges (Communication in blue, Reading in orange) and icon treatments
  - Visual hierarchy through multiple emphasis levels: critical (accent background + bold), important (bold), supporting (normal)
  - Progress indicator with percentage and count
  - Priority callouts as separate, visually distinct actionable sparks
  - Clean typography with strategic font weights and colors
  - Close button to dismiss
  * Unified chronological stream showing all content types interspersed:
    - Communication sparks (Slack, GitHub, WhatsApp summaries)
    - Reading sparks (RSS articles, saved content)
    - Insight cards (AI-generated pattern recognition, visually distinct with dark blue background and light text)
  * Pull-to-refresh gesture triggers re-sync and re-summarization
  * Empty state: Onboarding guidance for connecting data sources
  * Infinite scroll or "Load more" for older entries

**Activity Log Mode:**

* Glance View is hidden in Activity Log mode
* GitHub-style contribution heatmap showing activity over the month
* Heatmap features:
  - 7 columns (days of week) x ~5 rows (weeks)
  - Each cell shows activity level via color intensity (0-4 levels)
  - Cells colored by predominant tag color for that day
  - Empty days shown as light gray (#E8E4DF)
  - Day labels (M T W T F S S) above columns
  - Dates displayed inside each cell (e.g., "1", "15", "31") in white text for colored cells, dark text for empty cells
  - Tag colors: Primary Blue (#2E5A7C), Accent (#C46B4A), Sage Green (#6B9B7C), Light Gray (#7A7470)
* Layout features:
  - Compact side-by-side heatmap with quick stats (Total Sparks, Streak, Top tag)
  - Pie chart visualization for the tag breakdown with legend showing tag names, counts, and percentages
  - Recent activity highlights section

**Interactions:**

  * Tap card: Expand to detail view
  * Swipe card left: Quick actions (Save to Notes, Dismiss)
  * Tap Insight card: Expand to show full content with action buttons (Ask AI to Elaborate, Create Reminder, Acknowledge)
  * Tap view mode switcher: Toggle between Daily Feed and Activity Log

**Insight Card Design:**

* Dark blue background (#1E3D54) with light text for strong visual contrast
* Lightbulb icon in subtle white-toned container
- Title in white, body text in off-white (#E8E4DF)
* Action buttons: outlined secondary button with light text, solid white primary button with dark text

### SynthesisViewScreen

Summary: The core AI interface where users can chat with their data, request reasoning across sources, and approve AI-generated actions via draft proposals.

Preview size: 390x844

#### Preview states

State | Name | Description
------|------|--------------------------------
ID: conversationList | Conversation List | The initial view showing a list of recent Synthesis sessions with titles and timestamps. Includes a "View All" option to access complete history. No chat is active.
ID: allConversations | All Conversations | Shows the complete history of all Synthesis Space conversations with pagination controls. Displays more conversation items with date grouping and a "Load More" indicator. Includes horizontal scrolling time filter chips below the header (All Time, Last 7 Days, Last 30 Days, Last 3 Months, Custom) that allow users to quickly narrow down the conversation list by time period. Default filter is "All Time". Tapping "Custom" opens a date range picker bottom sheet.
ID: allConversationsCustom | All Conversations with Custom Date Range | The same as "All Conversations" but with a custom date range filter active and the date range picker bottom sheet visible. Shows "From" and "To" date input fields with calendar icons, along with "Cancel" and "Apply" buttons. The "Custom" filter chip is highlighted with the primary blue background (#2E5A7C) and displays the selected date range (e.g., "Oct 1 - Oct 15").
ID: allConversationsFiltered | All Conversations with Time Filter | The same as "All Conversations" but with a time filter active ("Last 7 Days" selected). Only conversations within the selected time period are displayed. The active filter chip is highlighted with the primary blue background (#2E5A7C), while other filters show as white pills with borders (#E8E4DF) and gray text (#7A7470).
ID: activeChat | Active Chat | A conversation is active. The screen shows message bubbles (User and AI) with the sapphire crystal orb avatar for AI messages. The input bar is ready for new text with a sapphire orb send button. No drafts or tools are currently visible.
ID: aiThinking | AI Thinking / Tool Call | The AI is processing a request. A "thinking" indicator with the sapphire crystal orb featuring a subtle pulse animation is visible inline in the chat stream, creating a living, breathing effect that indicates the AI is actively working.
ID: draftProposal | Draft Proposal Visible | The AI has suggested an action. A Draft Preview Card is embedded in the chat stream, showing the proposed content (e.g., "Create Todo") with clear inline Approve, Edit, and Reject buttons. This is the primary interface for draft approval.
ID: draftApproval | Draft Approval Detail | The user has tapped a Draft Proposal Card. A bottom sheet drawer slides up from the bottom showing the full details of the proposed change for final approval, editing, or rejection.
ID: contextSelector | Context Selector Open | The user has tapped the context attachment button. A bottom sheet (Context Selector) is open, displaying a list of recent Sparks and Feed entries to attach to the current conversation context.
ID: moreMenuOpen | More Menu Open | The user has tapped the more menu button (three dots) in the chat header. A dropdown menu or modal is displayed showing conversation management options: Rename, Share, Export, View Context, and Delete. The menu is positioned near the header, with clear icons and labels for each action.
ID: viewContext | View Context Modal | The user has tapped "View Context" from the more menu. A modal or bottom sheet is displayed showing the current context window contents - which Sparks and FeedEntries are included in the AI's context for this conversation. Each item shows its title/type, source, and a brief preview. The UI clearly distinguishes between Sparks and Feed entries, with icons indicating their source. A close/dismiss button is provided.

#### Contents

Agentic AI chat interface for querying and operating on all data.

**Content Hierarchy:**

* Conversation list (historical chats) when no active conversation:
  * Recent Dialogues view with limited recent conversations
  * "View All" option to access complete conversation history
  * All Dialogues view with pagination for full history
* Active chat interface:
  * Message bubbles (user right, assistant left)
  * Tool call indicators (visual representation when AI is "thinking" or using tools)
  * Draft proposal cards (embedded in chat stream when AI suggests actions)
  * Context reference pills (clickable chips showing which Items/Feed entries inform current response)
* Input bar:
  * Text input with send affordance
  * Context attachment button (quick-add current Feed items or recent Items to context)
* Draft queue access button (shows count of pending drafts from this conversation)

**Nested Elements:**

  * Tool Visualization**: When AI calls a tool, inline spinner or icon appears; upon completion, compact summary of action taken (or draft created)
  * **Draft Approval Modal**: When user taps a draft card in chat, opens detail view for approve/edit/reject
  * **Context Selector**: Bottom sheet for attaching specific Sparks to current conversation context
  * **All Conversations View**: Shows complete history with pagination controls, searchable, sorted by date

### ItemsViewScreen

Summary: A unified Sparks view with an optional filter drawer and clean, minimal card design.

Preview size: 390x844

#### Preview states

State | Name | Description
------|------|--------------------------------
ID: default | Default (All Sparks) | Displays the list of all sparks in reverse chronological order. Filter drawer is closed. No filters active. Search bar visible with filter button. Spark list shows mixed types with minimal card design and subtle shadows.
ID: filteredTodos | Filter: Todos Only | Shows only Todo sparks. Filter drawer is open showing Type filter with "Todos" selected. Spark list displays todos with checkboxes and due dates. Content behind drawer is dimmed.
ID: filterDrawerOpen | Filter Drawer Open | Filter drawer is slid up showing all filter sections (Type, Time Range, Tags, Context) in clean vertical layout. No filters are currently applied. User can tap checkboxes to apply filters. The Time Range section shows a clean, utilitarian calendar-style monthly grid with no colors, featuring day labels at the top, simple date numbers, subtle activity dots, and month navigation arrows (previous/next). Main content is dimmed with backdrop overlay.
ID: combinedFilters | Multiple Filters Active | Multiple filters applied: Type (Todos), Tags (work + urgent), Time Range (Last 7 Days). Filter drawer is closed. Active filter chips row shows all applied filters above spark list. Spark list shows filtered results.
ID: aiFilterActive | AI Smart Filter Active | Search bar has AI mode active with natural language query "show me all urgent work items". No filter chips are displayed - filters are applied silently to maintain a clean AI interface. Results show matching sparks.
ID: searchActive | Search Active | Search bar is focused with text query "project". Standard search mode (not AI). List shows text-matching results with highlighted query terms.
ID: emptyState | Empty State | No sparks exist. Shows prompt to create first Note or Todo with FAB visible.

#### Contents

Universal library for all user content (notes, todos, journal, reminders) and pending AI drafts with optional filtering via a collapsible drawer.

**Visual Design Philosophy:**
* Minimal, clean design with reduced borders and cards
* Focus on content with subtle visual hierarchy
* Filter drawer is optional and collapsible
* Spark cards use subtle shadows instead of heavy borders

**Filter Drawer:**

* Accessible via filter button (sliders icon) next to search bar in header
* Slides up as bottom sheet with backdrop overlay
* Contains all filter options in a clean, vertical list layout
* Each filter section is simple without card containers or heavy borders
* Close button (X) and handle bar at top for dismissal
* Main content dims when drawer is open

**Filter Sections (inside drawer):**

* **Type Filter**: Vertical list with checkboxes and counts (All Sparks 42, Notes 18, Todos 15, Journal 7, Drafts 2). Clean list items with hover states, no card containers.
* **Time Range Filter**: Compact heatmap with day labels, preset buttons (Today, This Week, Last 7 Days, Last 30 Days). Minimal presentation, no card wrapping.
* **Tag Filter**: Vertical list with color dots, checkboxes, and counts. No cards - just clean rows with hover states.
* **Context Filter**: Data source checkboxes (Manual, GitHub, Slack, RSS, WhatsApp). Simple list layout.
* **AI Smart Filter**: Prominent gradient button at bottom of drawer to activate AI filtering mode

**Search Bar:**

* Full-width search bar at top of main view
* Filter button (sliders icon) positioned to the right of search bar
* Shows indicator dot when filters are active
* AI mode activates natural language filtering with suggestion chips
* Standard search for text-based filtering

**Active Filter Chips:**

* When filters are applied and drawer is closed, show compact dismissible chips above spark list
* Chips show: Type, Time Range, Tags, Context
* "Clear All" button to reset all filters

**Spark Cards:**

* Minimal card design with subtle shadow (no heavy borders)
* Rounded corners with subtle hover shadow effect
* Title or content preview
* Type icon indicator
* Due date (if applicable) with overdue highlighting
* Tags as small colored pills (2-3 visible, "+X more" for additional)
* Draft cards: left accent border in place of dashed border, inline action buttons

**Interactions:**

* Tap filter button: Open filter drawer (slides up from bottom)
* Tap drawer backdrop or close button: Close drawer
* Tap item: Open ItemDetailView
* Long press: Multi-select for batch operations
* Swipe: Quick complete (for todos) or quick capture to journal
* Tap filter chip: Remove that filter
* Tap "Clear All": Reset all filters

### ItemDetailViewScreen

Summary: The editor for creating and modifying Sparks, dynamically adapting its UI based on the selected type (Note, Todo, Journal, Reminder) while preserving the underlying markdown content.

Preview size: 390x844

#### Preview states

State | Name | Description
------|------|--------------------------------
ID: noteMode | Note Mode | The Spark type is set to "Note". The header shows the title field and markdown editor. No due date or specific status toggles are visible. Tags are rendered in the middle position as compact chips with colored background (#2E5A7C), light text (#FFFFFF), smaller text (11px), and reduced padding.
ID: todoMode | Todo Mode | The Spark type is set to "Todo". The header displays a Due Date picker and Status toggle (Active/Completed). The content area renders markdown checkboxes `[ ]` as interactive tappable boxes.
ID: journalMode | Journal Mode | The Spark type is set to "Journal". The UI emphasizes the timestamp and content flow. Due date fields are hidden.
ID: reminderMode | Reminder Mode | The Spark type is set to "Reminder". The header displays a specific time picker for the reminder notification.
ID: reminderModeDropdownOpen | Reminder Mode with Dropdown Open | The Spark type is set to "Reminder" and the type selector dropdown menu is expanded. Shows a dropdown menu below the type selector (which is styled as a prominent title-like element with large typography and chevron on the right) with all four type options (Note, Todo, Journal, Reminder), with "Reminder" highlighted as the selected option with a checkmark and distinct background color. The dropdown has card-like styling with shadow and uses the app's color scheme (#2E5A7C primary, #E8E4DF borders).
ID: draftEditMode | Draft Editing Mode | The Item Detail View is opened for editing a pending draft. A banner at the top displays "Editing Draft" with the source conversation reference. The type selector allows changing the draft type. Due date and priority fields are editable. The save button is renamed to "Approve Edited". The back button returns to Drafts View without saving.
ID: moreMenuOpen | Draft More Menu Open | The Item Detail View is in draft editing mode with the more menu (three dots) expanded. Shows a dropdown/context menu positioned near the more button in the header with card-like styling (shadow, border #E8E4DF) containing relevant draft editing actions: "Cancel Editing" (X icon, returns without saving), "View Original Draft" (Eye icon, shows original content), and "Delete Draft" (Trash icon, in accent color #C46B4A, discards draft). Uses the app's color scheme (#2E5A7C primary) and matches the styling of other dropdown menus in the app.
ID: moreMenuOpenNormal | More Menu Open (Normal Mode) | The Item Detail View is in normal mode (editing a Note, Todo, Journal, or Reminder) with the more menu (three dots) expanded. Shows a dropdown/context menu positioned near the more button in the header with card-like styling (shadow, border #E8E4DF) containing relevant spark actions: "Archive" (Archive icon, archives the spark), "Duplicate" (Copy icon, creates a copy), "Share" (Share2 icon, opens share sheet), "Send to Synthesis" (Sparkles icon, in primary blue #2E5A7C, adds spark to Synthesis context), and "Delete" (Trash2 icon, in accent color #C46B4A, permanently deletes). Uses the app's color scheme (#2E5A7C primary) and matches the styling of other dropdown menus in the app.
ID: tagSelectionOpen | Tag Selection Modal Open (Create Section Collapsed) | The tag selection bottom sheet is visible with the "Create New Tag" section collapsed. Shows a simplified modal overlay with a bottom sheet containing: compact colored pill badges (showing icon, name, and checkmark for selected state), and a collapsed "Create New Tag" section showing only an expand button (e.g., "+ Create New Tag"). Users can select/deselect multiple tags from the popular tags. The design is minimal and elegant with reduced visual clutter, using the app's color scheme (#2E5A7C primary, #C46B4A accent, #FAF8F5 background, #E8E4DF borders). No search bar or usage count badges.
ID: tagSelectionOpenExpanded | Tag Selection Modal Open (Create Section Expanded) | The tag selection bottom sheet is visible with the "Create New Tag" section expanded. Shows a simplified modal overlay with a bottom sheet containing: compact colored pill badges (showing icon, name, and checkmark for selected state), and an expanded "Create New Tag" section with a text input, compact color picker row (6 colors in small circles), and compact icon picker row (8 icons). Users can select/deselect multiple tags. The design is minimal and elegant, using the app's color scheme (#2E5A7C primary, #C46B4A accent, #FAF8F5 background, #E8E4DF borders). No search bar or usage count badges.

#### Contents

Creation and editing interface for unified Sparks.

**Navigation:**
* Bottom tab bar (consistent with main screens): Feed, Synthesis, Sparks, Settings

**Content Hierarchy:**

* Header:
  * Type selector (Note/Todo/Journal/Reminder) - styled as a title-like element with large typography (Fraunces font, 18px) and chevron icon positioned on the right, appearing as an inline editable title rather than a button
  * Status toggle (Active/Archived/Completed)
  * Due date picker (appears conditionally for Todos/Reminders)
* Body:
  * Meta fields section (due date, status, reminder time)
  * Title field (optional)
  * Rich text editor (markdown native)
  * Interactive checklist rendering (toggles markdown [ ] ↔ [x] when ui_hint=checks)
  * Tags section:
    * Compact chip badges with colored background (#2E5A7C) and light text (#FFFFFF), smaller text (11px), and reduced padding
    - Small "×" icon on tap to remove tags
    - "+" button to add new tags
* Footer:
  * Source attribution (editable)
  * Created/Modified timestamps

  * AI metadata disclosure (if generated by AI)

**Interactions:**

* Type change: UI adapts (due date appears/disappears, status options change) but content preserved
* Checklist toggle: Tapping rendered checkbox updates markdown source
* Tag management: Tap "+" to add tag, tap "×" on tag to remove
* Save: Persists to backend; if new spark, returns to ItemsView or previous context
* Delete: Archives spark (soft delete)
* More menu (three dots):
  - In draft mode: Shows "Cancel Editing", "View Original Draft", "Delete Draft"
  - In normal mode: Shows "Archive", "Duplicate", "Share", "Send to Synthesis", "Delete"

### SettingsViewScreen

Summary: The main settings screen allowing users to configure AI endpoints, manage data sources, adjust capture preferences, and handle account settings.

Preview size: 390x844

#### Preview states

State | Name | Description
------|------|--------------------------------
ID: default | Default | The main settings view showing collapsed sections for AI Configuration, Data Sources, Capture, Insights, Notifications, and Account.
ID: aiConfig | AI Configuration Expanded | The AI Configuration section is expanded/visible, using a clean minimal design with horizontal separators. Shows inputs for Endpoint URL, API Key, Model selection, and the Test Connection button without card styling.
ID: dataSources | Data Sources Expanded | The Data Sources section is expanded, listing connected services (e.g., GitHub, Slack) with their sync status indicators and links to configure them.
ID: capturePreferences | Capture Preferences Expanded | The Capture Preferences section is expanded, using a clean minimal design with horizontal separators. Shows settings for Default Widget Type and Smart Parsing toggle.
ID: account | Account Expanded | The Account section is expanded, using a clean minimal design with horizontal separators. Shows Export Data (JSON) button and Sign Out option.

#### Contents

Configuration hub for AI, data sources, and system behavior.

**Content Hierarchy:**

All sections use a unified minimal design with horizontal separators and clean typography (no card containers, borders, or shadows).

* AI Configuration section:
  * Collapsible header with icon and title
  * Endpoint URL input with label (separated by horizontal line)
  * API Key input with label and visibility toggle (separated by horizontal line)
  * Model Preference row showing selected model (separated by horizontal line)
  * Test Connection button (full-width, primary color)
* Data Sources section:
  * Collapsible header with icon and title
  * List of connected sources with sync status (separated by horizontal lines)
  * Browser extension install link/instructions
  * Tapping a source row navigates to `DataSourceConfigView` for detailed configuration (filters, specific workspaces/repos)
* Capture Settings:
  * Collapsible header with icon and title
  * Widget default type selector
  * Quick capture parsing preferences
* Insights Settings:
  * Collapsible header with icon and title
  * Toggle active pattern recognition on/off
  * Frequency settings (how often to generate insights)
* Notification Settings:
  * Collapsible header with icon and title
  * Push notification toggles for reminders, new drafts, daily digest
* Account section:
  * Collapsible header with icon and title
  * Export Data button (triggers JSON export generation and download)
  * Logout, delete account

**Interactions:**

* Test Connection: Validates AI endpoint and shows success/error toast
* Data source row: Taps to navigate to `DataSourceConfigView`
* Export: Prompts user to confirm format (default JSON), displays loading spinner, then triggers device file download of all Sparks, Conversations, FeedEntries, and Insights.

### OnboardingViewScreen

Summary: A multi-step onboarding flow guiding new users through account creation, AI configuration, data source connection, and initial capture setup.

Preview size: 390x844

#### Preview states

State | Name | Description
------|------|--------------------------------
ID: stepWelcome | Step 1: Welcome | The first screen of onboarding displaying the app's value proposition, privacy features, and a "Get Started" button.
ID: stepAiSetup | Step 2: AI Setup | The second screen prompting the user to configure their AI endpoint (URL and API Key) with helper text regarding local vs cloud options.
ID: stepDataSources | Step 3: Data Sources | The third screen providing instructions and deep links to install the browser extension and connect initial data sources.
ID: stepComplete | Step 4: Complete | The final screen confirming setup completion, showing a sample data preview, and encouraging the use of the Quick Capture widget.

#### Contents

Initial setup flow for new users.

**Content Hierarchy:**

* Step indicator: Welcome → AI Setup → Data Sources → Complete
* Welcome: Value proposition, privacy emphasis
* AI Setup: Endpoint configuration (with helper text about local vs cloud)
* Data Sources: Instructions for browser extension installation, initial source selection
* Complete: Sample data preview, prompt to use widget capture

**Interactions:**

* Skip available for Data Sources (can configure later in Settings)
* Browser extension deep link (opens store listing)
* Completion dismisses onboarding permanently

### DataSourceConfigViewScreen

Summary: A dynamic configuration screen allowing users to fine-tune settings for specific connected data sources, such as selecting repositories, channels, or sync filters.

Preview size: 390x844

#### Preview states

State | Name | Description
------|------|--------------------------------
ID: githubConfig | GitHub Configuration | The form is configured for a GitHub source, displaying repository selection checkboxes and toggles for PRs and Issues.
ID: slackConfig | Slack Configuration | The form is configured for a Slack source, displaying workspace/channel selection checkboxes and an input field for noise keywords.

#### Contents

Detailed configuration interface for a specific data source (e.g., GitHub or Slack), accessible from Settings.

**Content Hierarchy:**

* Header: Source name (e.g., "Slack Configuration") and back button
* Connection Status: Active/Inactive indicator with last sync timestamp
* Configuration Form (dynamic based on source type):
  * **GitHub**: List of Repositories with checkboxes (Sync All vs. Select Specific), Include PRs toggle, Include Issues toggle.
  * **Slack**: List of Workspaces/Channels with checkboxes, Noise Keywords input field (comma-separated).
  * **RSS**: Feed URL input field, Refresh frequency selector.
  * **AI Chats**: Toggle for "Auto-import new chats", Retention policy dropdown.
* Action Bar: "Save Configuration" button, "Pause Sync" toggle.

**Interactions:**

* Checkbox toggles immediately update the `config` JSON field for the associated `DataSource`.
* "Save Configuration" commits changes and triggers a re-sync if applicable.
* "Pause Sync" updates the `sync_status` field to `paused`.

### BrowserExtensionScreen

Summary: The interface for the companion browser extension, available as a small popup for quick status/sync actions and a full dashboard for detailed source management and permissions.

Preview size: 390x844

#### Preview states

State | Name | Description
------|------|--------------------------------
ID: popup | Extension Popup | The small view that appears when clicking the extension icon in the browser toolbar, showing connection status and quick action buttons (Sync Now).
ID: dashboard | Configuration Dashboard | The full tab/side panel view showing master source toggles, permission requests, filter settings, and the real-time activity log.

#### Contents

Companion browser extension interface for desktop data ingestion and configuration.

**Content Hierarchy:**

* **Extension Popup (Click Icon)**:
  * Status Dashboard: Shows connection status to Longinus account.
  * Quick Actions: "Sync Now", "Pause Syncing".
  * Link to open full "Configuration Dashboard" in a new tab/side panel.
* **Configuration Dashboard (Tab/Side Panel)**:
  * Authentication Panel: Login/Logout to Longinus account.
  * Source Toggles: Master switches for each supported platform (GitHub, Slack, WhatsApp Web, etc.).
  * Per-Source Settings:
    * Permissions Request: Buttons to grant specific permissions (e.g., "Read GitHub Repos").
    * Filter Settings: Inputs for keywords to ignore (synced with app settings).
  * Activity Log: Real-time scrolling list of recent actions (e.g., "Scanned 5 Slack messages", "Updated 1 Issue").

**Interactions:**

* User toggles a source in the Dashboard -> Extension starts/stops background scraping for that domain.
* User modifies filter settings -> Changes are pushed to the backend to update the `DataSource` config.
* Extension detects activity on supported tabs -> Data is scraped and queued for upload to Longinus backend.