import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SettingsPage from "@/app/settings/page";
import { getMockRouter } from "./helpers";

// Mock useAuth
jest.mock("@/hooks/useAuth", () => ({
  useAuth: () => ({
    user: { id: "user-1", email: "test@test.com", displayName: "Test", onboardingComplete: true },
    loading: false,
    logout: jest.fn().mockResolvedValue(undefined),
  }),
}));

describe("SettingsPage", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
    // Mock localStorage
    const store: Record<string, string> = {};
    jest.spyOn(Storage.prototype, "getItem").mockImplementation(
      (key: string) => store[key] ?? null,
    );
    jest.spyOn(Storage.prototype, "setItem").mockImplementation(
      (key: string, value: string) => {
        store[key] = value;
      },
    );
  });

  it("renders the Settings heading", () => {
    render(<SettingsPage />);

    expect(screen.getByRole("heading", { name: "Settings" })).toBeInTheDocument();
  });

  it("renders all section headers", () => {
    render(<SettingsPage />);

    expect(screen.getByText("AI Configuration")).toBeInTheDocument();
    expect(screen.getByText("Data Sources")).toBeInTheDocument();
    expect(screen.getByText("Capture Preferences")).toBeInTheDocument();
    expect(screen.getByText("Account")).toBeInTheDocument();
  });

  it("expands AI Configuration section on click", async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.click(screen.getByText("AI Configuration"));

    await waitFor(() => {
      expect(screen.getByText("Model")).toBeInTheDocument();
    });
    expect(screen.getByText("Gemini Flash")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /test connection/i }),
    ).toBeInTheDocument();
  });

  it("expands Data Sources section on click", async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.click(screen.getByText("Data Sources"));

    await waitFor(() => {
      expect(screen.getByText("Feed Entries CSV")).toBeInTheDocument();
    });
    expect(screen.getByText("Sparks CSV")).toBeInTheDocument();
  });

  it("expands Account section and shows sign out", async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.click(screen.getByText("Account"));

    await waitFor(() => {
      expect(screen.getByText("Sign Out")).toBeInTheDocument();
    });
    expect(screen.getByText("Export Data (JSON)")).toBeInTheDocument();
  });

  it("collapses section when clicked again", async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.click(screen.getByText("AI Configuration"));
    await waitFor(() => {
      expect(screen.getByText("Gemini Flash")).toBeInTheDocument();
    });

    await user.click(screen.getByText("AI Configuration"));
    await waitFor(() => {
      expect(screen.queryByText("Gemini Flash")).not.toBeInTheDocument();
    });
  });

  it("expands Capture Preferences with widget type selector", async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.click(screen.getByText("Capture Preferences"));

    await waitFor(() => {
      expect(screen.getByText("Default Widget Type")).toBeInTheDocument();
    });
    expect(screen.getByText("note")).toBeInTheDocument();
    expect(screen.getByText("todo")).toBeInTheDocument();
    expect(screen.getByText("journal")).toBeInTheDocument();
    expect(screen.getByText("reminder")).toBeInTheDocument();
    expect(screen.getByText("Smart Parsing")).toBeInTheDocument();
  });

  it("tests AI connection", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true });

    render(<SettingsPage />);

    await user.click(screen.getByText("AI Configuration"));
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /test connection/i }),
      ).toBeInTheDocument();
    });

    await user.click(
      screen.getByRole("button", { name: /test connection/i }),
    );

    await waitFor(() => {
      expect(screen.getByText("Connection successful")).toBeInTheDocument();
    });
  });
});
