import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RegisterPage from "@/app/(auth)/register/page";
import { getMockRouter } from "./helpers";

describe("RegisterPage", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it("renders the registration form", () => {
    render(<RegisterPage />);

    expect(screen.getByRole("heading", { name: "Create Account" })).toBeInTheDocument();
    expect(screen.getByText("Start your second brain")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("What should we call you?"),
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("At least 6 characters"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /create account/i }),
    ).toBeInTheDocument();
  });

  it("has a link to the login page", () => {
    render(<RegisterPage />);

    const link = screen.getByRole("link", { name: /sign in/i });
    expect(link).toHaveAttribute("href", "/login");
  });

  it("submits the form with correct data", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ id: "1", email: "test@test.com" }),
    });

    render(<RegisterPage />);

    await user.type(
      screen.getByPlaceholderText("What should we call you?"),
      "Test User",
    );
    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "test@test.com",
    );
    await user.type(
      screen.getByPlaceholderText("At least 6 characters"),
      "password123",
    );
    await user.click(
      screen.getByRole("button", { name: /create account/i }),
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "test@test.com",
          password: "password123",
          displayName: "Test User",
        }),
      });
    });

    await waitFor(() => {
      expect(getMockRouter().push).toHaveBeenCalledWith("/onboarding");
    });
  });

  it("shows error message on failed registration", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ error: "Email already exists" }),
    });

    render(<RegisterPage />);

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "existing@test.com",
    );
    await user.type(
      screen.getByPlaceholderText("At least 6 characters"),
      "password123",
    );
    await user.click(
      screen.getByRole("button", { name: /create account/i }),
    );

    await waitFor(() => {
      expect(screen.getByText("Email already exists")).toBeInTheDocument();
    });
  });

  it("shows loading state during submission", async () => {
    const user = userEvent.setup();
    let resolveRegister: (value: unknown) => void;
    (global.fetch as jest.Mock).mockReturnValueOnce(
      new Promise((resolve) => {
        resolveRegister = resolve;
      }),
    );

    render(<RegisterPage />);

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "test@test.com",
    );
    await user.type(
      screen.getByPlaceholderText("At least 6 characters"),
      "password123",
    );
    await user.click(
      screen.getByRole("button", { name: /create account/i }),
    );

    expect(screen.getByText("Creating account...")).toBeInTheDocument();

    resolveRegister!({
      ok: true,
      json: () => Promise.resolve({}),
    });

    await waitFor(() => {
      expect(
        screen.queryByText("Creating account..."),
      ).not.toBeInTheDocument();
    });
  });

  it("shows privacy notice", () => {
    render(<RegisterPage />);

    expect(
      screen.getByText(
        "Private by default. Your data stays on your device.",
      ),
    ).toBeInTheDocument();
  });
});
