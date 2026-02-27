import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SynthesisPage from "@/app/synthesis/page";
import { getMockRouter } from "./helpers";

// Mock useAuth
jest.mock("@/hooks/useAuth", () => ({
  useAuth: () => ({
    user: { id: "user-1", email: "test@test.com", displayName: "Test", onboardingComplete: true },
    loading: false,
    logout: jest.fn(),
  }),
}));

const mockConversations = [
  {
    id: "c1",
    title: "Weekly Review",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    messageCount: 5,
  },
  {
    id: "c2",
    title: "Project Planning",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    messageCount: 12,
  },
];

describe("SynthesisPage", () => {
  beforeEach(() => {
    global.fetch = jest.fn().mockImplementation((url: string) => {
      if (url === "/api/synthesis") {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockConversations),
        });
      }
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    });
  });

  it("renders the Synthesis heading", async () => {
    render(<SynthesisPage />);

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Synthesis" })).toBeInTheDocument();
    });
  });

  it("renders conversation list", async () => {
    render(<SynthesisPage />);

    await waitFor(() => {
      expect(screen.getByText("Weekly Review")).toBeInTheDocument();
    });

    expect(screen.getByText("Project Planning")).toBeInTheDocument();
    expect(screen.getByText("5 messages")).toBeInTheDocument();
    expect(screen.getByText("12 messages")).toBeInTheDocument();
  });

  it("has a New Conversation button", async () => {
    render(<SynthesisPage />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /new conversation/i }),
      ).toBeInTheDocument();
    });
  });

  it("creates a new conversation", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockImplementation(
      (url: string, options?: RequestInit) => {
        if (url === "/api/synthesis" && options?.method === "POST") {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ id: "new-conv-id" }),
          });
        }
        if (url === "/api/synthesis") {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve(mockConversations),
          });
        }
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({}),
        });
      },
    );

    render(<SynthesisPage />);

    await waitFor(() => {
      expect(screen.getByText("Weekly Review")).toBeInTheDocument();
    });

    await user.click(
      screen.getByRole("button", { name: /new conversation/i }),
    );

    await waitFor(() => {
      expect(getMockRouter().push).toHaveBeenCalledWith(
        "/synthesis/new-conv-id",
      );
    });
  });

  it("navigates to conversation on click", async () => {
    const user = userEvent.setup();
    render(<SynthesisPage />);

    await waitFor(() => {
      expect(screen.getByText("Weekly Review")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Weekly Review"));

    expect(getMockRouter().push).toHaveBeenCalledWith("/synthesis/c1");
  });

  it("shows empty state when no conversations", async () => {
    (global.fetch as jest.Mock).mockImplementation((url: string) => {
      if (url === "/api/synthesis") {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve([]),
        });
      }
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
    });

    render(<SynthesisPage />);

    await waitFor(() => {
      expect(screen.getByText("No Conversations Yet")).toBeInTheDocument();
    });

    expect(
      screen.getByText(/Start a new conversation with Longinus/i),
    ).toBeInTheDocument();
  });
});
