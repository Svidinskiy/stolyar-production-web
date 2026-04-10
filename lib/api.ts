export type ApiFieldErrors = Record<string, string[] | undefined>;

export class ApiError extends Error {
  status: number;
  fieldErrors?: ApiFieldErrors;

  constructor(message: string, status: number, fieldErrors?: ApiFieldErrors) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export async function fetchJson<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> {
  const headers = new Headers(init?.headers);

  if (init?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(input, {
    ...init,
    headers,
    cache: init?.cache ?? "no-store",
  });

  const text = await response.text();
  let payload: unknown = null;

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }

  if (!response.ok) {
    if (
      payload &&
      typeof payload === "object" &&
      "error" in payload &&
      typeof payload.error === "string"
    ) {
      const fieldErrors =
        "fieldErrors" in payload && payload.fieldErrors
          ? (payload.fieldErrors as ApiFieldErrors)
          : undefined;

      throw new ApiError(payload.error, response.status, fieldErrors);
    }

    throw new ApiError("Не удалось выполнить запрос.", response.status);
  }

  return payload as T;
}
