import "@testing-library/jest-dom";
import React from "react";

// Mock next/navigation globally
const mockPush = jest.fn();
const mockReplace = jest.fn();
const mockBack = jest.fn();
const mockRefresh = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    back: mockBack,
    refresh: mockRefresh,
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

// Mock next/link as a simple anchor
jest.mock("next/link", () => {
  return {
    __esModule: true,
    default: (props: { children: React.ReactNode; href: string }) =>
      React.createElement("a", { href: props.href }, props.children),
  };
});

// Make mock functions available globally for tests
(globalThis as Record<string, unknown>).__mockRouter = {
  push: mockPush,
  replace: mockReplace,
  back: mockBack,
  refresh: mockRefresh,
};

// Reset mocks before each test
beforeEach(() => {
  mockPush.mockClear();
  mockReplace.mockClear();
  mockBack.mockClear();
  mockRefresh.mockClear();
});
