import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginPage from "@/app/(auth)/login/page";
import { getMockRouter } from "./helpers";

describe("LoginPage", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it("renders the login form", () => {
    render(<LoginPage />);

    expect(screen.getByText("Welcome back")).toBeInTheDocument();
    expect(screen.getByText("Sign in to your notebook")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter password")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign in/i }),
    ).toBeInTheDocument();
  });

  it("has a link to the register page", () => {
    render(<LoginPage />);

    const link = screen.getByRole("link", { name: /create one/i });
    expect(link).toHaveAttribute("href", "/register");
  });

  it("submits the form with correct data", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ id: "1", email: "test@test.com" }),
    });

    render(<LoginPage />);

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "test@test.com",
    );
    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "password123",
    );
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "test@test.com",
          password: "password123",
        }),
      });
    });

    await waitFor(() => {
      expect(getMockRouter().push).toHaveBeenCalledWith("/");
    });
  });

  it("shows error message on failed login", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ error: "Invalid credentials" }),
    });

    render(<LoginPage />);

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "bad@test.com",
    );
    await user.type(screen.getByPlaceholderText("Enter password"), "wrong");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText("Invalid credentials")).toBeInTheDocument();
    });

    expect(getMockRouter().push).not.toHaveBeenCalled();
  });

  it("shows loading state during submission", async () => {
    const user = userEvent.setup();
    let resolveLogin: (value: unknown) => void;
    (global.fetch as jest.Mock).mockReturnValueOnce(
      new Promise((resolve) => {
        resolveLogin = resolve;
      }),
    );

    render(<LoginPage />);

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "test@test.com",
    );
    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "password123",
    );
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(screen.getByText("Signing in...")).toBeInTheDocument();

    resolveLogin!({
      ok: true,
      json: () => Promise.resolve({}),
    });

    await waitFor(() => {
      expect(screen.queryByText("Signing in...")).not.toBeInTheDocument();
    });
  });

  it("handles network errors", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockRejectedValueOnce(
      new Error("Network error"),
    );

    render(<LoginPage />);

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "test@test.com",
    );
    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "password123",
    );
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText("Network error")).toBeInTheDocument();
    });
  });
});
