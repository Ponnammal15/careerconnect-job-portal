/* Client-side fetch helper used across interactive components. */
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function api<T = unknown>(path: string, opts: RequestInit = {}): Promise<T> {
  const res = await fetch(path, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      ...(opts.headers as Record<string, string> | undefined),
    },
    credentials: "include",
  });
  const contentType = res.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json") ? await res.json() : null;
  if (!res.ok) {
    const message =
      (data && typeof data === "object" && "error" in data && String((data as Record<string, unknown>).error)) ||
      res.statusText ||
      "Request failed";
    throw new ApiError(message, res.status);
  }
  return data as T;
}
