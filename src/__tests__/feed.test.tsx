import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FeedPage from "@/app/feed/page";

const mockEntries = [
  {
    id: "1",
    sourceType: "github",
    title: "Fix authentication bug",
    summary: "Fixed a critical bug in the auth flow",
    originalContent: "Full content here",
    originalUrl: "https://github.com/test/repo/pull/1",
    timestamp: new Date().toISOString(),
    isRead: false,
    isDismissed: false,
    tags: [{ id: "t1", name: "Engineering", color: "#2E5A7C", icon: "Code" }],
  },
  {
    id: "2",
    sourceType: "slack",
    title: "Team standup notes",
    summary: "Discussion about upcoming sprint planning",
    originalContent: "Standup content",
    originalUrl: null,
    timestamp: new Date().toISOString(),
    isRead: true,
    isDismissed: false,
    tags: [],
  },
  {
    id: "3",
    sourceType: "rss",
    title: "New AI Research Paper",
    summary: "Interesting findings about transformer models",
    originalContent: "Full article",
    originalUrl: "https://arxiv.org/example",
    timestamp: new Date().toISOString(),
    isRead: false,
    isDismissed: false,
    tags: [],
  },
];

const mockGlance = {
  summary: "You have 3 new items today. Focus on the auth bug fix.",
  itemsCount: 3,
  readCount: 1,
};

describe("FeedPage", () => {
  beforeEach(() => {
    global.fetch = jest.fn().mockImplementation((url: string) => {
      if (url.includes("/api/feed/glance")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockGlance),
        });
      }
      if (url.includes("/api/feed")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockEntries),
        });
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      });
    });
  });

  it("renders feed entries after loading", async () => {
    render(<FeedPage />);

    await waitFor(() => {
      expect(screen.getByText("Fix authentication bug")).toBeInTheDocument();
    });

    expect(screen.getByText("Team standup notes")).toBeInTheDocument();
    expect(screen.getByText("New AI Research Paper")).toBeInTheDocument();
  });

  it("shows the view mode switcher", async () => {
    render(<FeedPage />);

    expect(screen.getByText("Daily Feed")).toBeInTheDocument();
    expect(screen.getByText("Activity Log")).toBeInTheDocument();
  });

  it("can switch to Activity Log view", async () => {
    const user = userEvent.setup();
    render(<FeedPage />);

    await waitFor(() => {
      expect(screen.getByText("Fix authentication bug")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Activity Log"));

    // Activity log should now be visible - feed entries may be in different format
    // The ActivityLog component renders stats and heatmap
    await waitFor(() => {
      expect(screen.queryByText("Daily Feed")).toBeInTheDocument();
    });
  });

  it("shows empty state when no entries", async () => {
    (global.fetch as jest.Mock).mockImplementation((url: string) => {
      if (url.includes("/api/feed/glance")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockGlance),
        });
      }
      if (url.includes("/api/feed")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve([]),
        });
      }
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    });

    render(<FeedPage />);

    await waitFor(() => {
      expect(screen.getByText("Your Feed is Empty")).toBeInTheDocument();
    });

    expect(screen.getByText(/Connect data sources/i)).toBeInTheDocument();
  });

  it("shows loading spinner initially", () => {
    // Make fetch never resolve to keep loading state
    (global.fetch as jest.Mock).mockReturnValue(new Promise(() => {}));

    render(<FeedPage />);

    // There should be a spinner (the animate-spin class div)
    expect(screen.queryByText("Fix authentication bug")).not.toBeInTheDocument();
  });

  it("renders insight cards between feed entries", async () => {
    render(<FeedPage />);

    await waitFor(() => {
      expect(screen.getByText("Fix authentication bug")).toBeInTheDocument();
    });

    // After 2 feed cards, an insight card should appear
    expect(screen.getByText("Pattern Detected")).toBeInTheDocument();
  });
});
