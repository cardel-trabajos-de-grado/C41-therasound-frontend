// lib/api.ts
import { z } from "zod";

interface ApiResponse<T> {
  data: T;
  response: Response;
  headers: Headers;
  status: number;
  statusText: string;
  ok: boolean;
}

export async function validatedFetch<T extends z.ZodType>(
  url: string,
  schema: T,
  options?: RequestInit
): Promise<ApiResponse<z.infer<T>>> {
  const response = await fetch(url, {
    ...options,
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const json = await response.json();
  const data = schema.parse(json);

  return {
    data,
    response,
    headers: response.headers,
    status: response.status,
    statusText: response.statusText,
    ok: response.ok,
  };
}
