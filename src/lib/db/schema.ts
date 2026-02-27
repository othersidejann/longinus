import { sqliteTable, text, integer, primaryKey } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  displayName: text("display_name"),
  onboardingComplete: integer("onboarding_complete", { mode: "boolean" }).notNull().default(false),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export const aiConfig = sqliteTable("ai_config", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  endpointUrl: text("endpoint_url"),
  apiKey: text("api_key"),
  modelPreference: text("model_preference").notNull().default("gemini-3-flash-preview"),
});

export const dataSources = sqliteTable("data_sources", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // 'csv'
  name: text("name").notNull(),
  config: text("config"), // JSON
  lastSyncAt: integer("last_sync_at", { mode: "timestamp" }),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export const feedEntries = sqliteTable("feed_entries", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  sourceId: text("source_id").references(() => dataSources.id, {
    onDelete: "set null",
  }),
  sourceType: text("source_type").notNull(), // 'github', 'slack', 'rss', etc.
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  originalContent: text("original_content").notNull(),
  originalUrl: text("original_url"),
  timestamp: integer("timestamp", { mode: "timestamp" }).notNull(),
  isRead: integer("is_read", { mode: "boolean" }).notNull().default(false),
  isDismissed: integer("is_dismissed", { mode: "boolean" })
    .notNull()
    .default(false),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export const tags = sqliteTable("tags", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  color: text("color").notNull(),
  icon: text("icon").notNull().default("Tag"),
});

export const items = sqliteTable("items", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // 'note', 'todo', 'journal', 'reminder'
  title: text("title").notNull(),
  content: text("content").notNull().default(""),
  status: text("status").notNull().default("active"), // 'active', 'completed', 'archived'
  dueDate: integer("due_date", { mode: "timestamp" }),
  reminderTime: integer("reminder_time", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const itemTags = sqliteTable(
  "item_tags",
  {
    itemId: text("item_id")
      .notNull()
      .references(() => items.id, { onDelete: "cascade" }),
    tagId: text("tag_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.itemId, table.tagId] })],
);

export const feedEntryTags = sqliteTable(
  "feed_entry_tags",
  {
    feedEntryId: text("feed_entry_id")
      .notNull()
      .references(() => feedEntries.id, { onDelete: "cascade" }),
    tagId: text("tag_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.feedEntryId, table.tagId] })],
);

export const synthesisConversations = sqliteTable("synthesis_conversations", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const synthesisMessages = sqliteTable("synthesis_messages", {
  id: text("id").primaryKey(),
  conversationId: text("conversation_id")
    .notNull()
    .references(() => synthesisConversations.id, { onDelete: "cascade" }),
  role: text("role").notNull(), // 'user', 'assistant'
  content: text("content").notNull(),
  metadata: text("metadata"), // JSON - draft proposals etc.
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export const drafts = sqliteTable("drafts", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  conversationId: text("conversation_id").references(
    () => synthesisConversations.id,
    { onDelete: "set null" },
  ),
  type: text("type").notNull(), // 'note', 'todo', 'update'
  title: text("title").notNull(),
  content: text("content").notNull(),
  sourceContext: text("source_context"), // JSON
  status: text("status").notNull().default("pending"), // 'pending', 'approved', 'rejected'
  expiresAt: integer("expires_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});
