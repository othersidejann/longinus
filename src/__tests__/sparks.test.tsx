import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SparksPage from "@/app/sparks/page";
import { getMockRouter } from "./helpers";

const mockSparks = [
  {
    id: "s1",
    type: "note",
    title: "Project Ideas",
    content: "Some ideas for the weekend project",
    status: "active",
    dueDate: null,
    reminderTime: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: [{ id: "t1", name: "Ideas", color: "#6B9B7C", icon: "Lightbulb" }],
  },
  {
    id: "s2",
    type: "todo",
    title: "Buy groceries",
    content: "- Milk\n- Eggs\n- Bread",
    status: "active",
    dueDate: null,
    reminderTime: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: [],
  },
  {
    id: "s3",
    type: "journal",
    title: "Daily Reflection",
    content: "Today was a productive day...",
    status: "active",
    dueDate: null,
    reminderTime: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: [],
  },
];

const mockTags = [
  { id: "t1", name: "Ideas", color: "#6B9B7C", icon: "Lightbulb" },
  { id: "t2", name: "Work", color: "#2E5A7C", icon: "Briefcase" },
];

describe("SparksPage", () => {
  beforeEach(() => {
    global.fetch = jest.fn().mockImplementation((url: string) => {
      if (url.includes("/api/tags")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ tags: mockTags }),
        });
      }
      if (url.includes("/api/sparks")) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({ sparks: mockSparks, total: mockSparks.length }),
        });
      }
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    });
  });

  it("renders the Sparks heading", async () => {
    render(<SparksPage />);

    expect(screen.getByRole("heading", { name: "Sparks" })).toBeInTheDocument();
  });

  it("renders spark cards after loading", async () => {
    render(<SparksPage />);

    await waitFor(() => {
      expect(screen.getByText("Project Ideas")).toBeInTheDocument();
    });

    expect(screen.getByText("Buy groceries")).toBeInTheDocument();
    expect(screen.getByText("Daily Reflection")).toBeInTheDocument();
  });

  it("has a search input", () => {
    render(<SparksPage />);

    expect(
      screen.getByPlaceholderText("Search notes, todos..."),
    ).toBeInTheDocument();
  });

  it("shows sort menu when Sort is clicked", async () => {
    const user = userEvent.setup();
    render(<SparksPage />);

    await user.click(screen.getByText("Sort"));

    expect(screen.getByText("Newest First")).toBeInTheDocument();
    expect(screen.getByText("Oldest First")).toBeInTheDocument();
    expect(screen.getByText("Alphabetical")).toBeInTheDocument();
  });

  it("navigates to spark detail on card click", async () => {
    const user = userEvent.setup();
    render(<SparksPage />);

    await waitFor(() => {
      expect(screen.getByText("Project Ideas")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Project Ideas"));

    expect(getMockRouter().push).toHaveBeenCalledWith("/sparks/s1");
  });

  it("creates a new spark when FAB is clicked", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockImplementation((url: string, options?: RequestInit) => {
      if (url.includes("/api/tags")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ tags: mockTags }),
        });
      }
      if (url.includes("/api/sparks") && options?.method === "POST") {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ id: "new-spark-id" }),
        });
      }
      if (url.includes("/api/sparks")) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({ sparks: mockSparks, total: mockSparks.length }),
        });
      }
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    });

    render(<SparksPage />);

    await waitFor(() => {
      expect(screen.getByText("Project Ideas")).toBeInTheDocument();
    });

    // FAB is the last button in the DOM (fixed position, Plus icon)
    const allButtons = screen.getAllByRole("button");
    const fab = allButtons[allButtons.length - 1];
    await user.click(fab);

    await waitFor(() => {
      expect(getMockRouter().push).toHaveBeenCalledWith("/sparks/new-spark-id");
    });
  });

  it("shows empty state when no sparks exist", async () => {
    (global.fetch as jest.Mock).mockImplementation((url: string) => {
      if (url.includes("/api/tags")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ tags: [] }),
        });
      }
      if (url.includes("/api/sparks")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ sparks: [], total: 0 }),
        });
      }
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    });

    render(<SparksPage />);

    await waitFor(() => {
      expect(screen.getByText("Your Library is Empty")).toBeInTheDocument();
    });
  });
});
