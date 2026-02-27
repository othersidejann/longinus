// Shared test helpers

export function getMockRouter() {
  return (globalThis as Record<string, unknown>).__mockRouter as {
    push: jest.Mock;
    replace: jest.Mock;
    back: jest.Mock;
    refresh: jest.Mock;
  };
}

export function mockFetchSuccess(data: unknown) {
  return jest.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(data),
  });
}

export function mockFetchError(status: number, error: string) {
  return jest.fn().mockResolvedValue({
    ok: false,
    status,
    json: () => Promise.resolve({ error }),
  });
}

export function mockFetchSequence(
  ...responses: Array<{ ok: boolean; data: unknown }>
) {
  const fn = jest.fn();
  responses.forEach((resp, i) => {
    fn.mockResolvedValueOnce({
      ok: resp.ok,
      json: () => Promise.resolve(resp.data),
    });
  });
  return fn;
}
