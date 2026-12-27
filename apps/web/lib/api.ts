"use client";

import { useAuth } from "@clerk/nextjs";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8787";

export function useApi() {
  const { getToken } = useAuth();

  return async function apiFetch<T = unknown>(
    path: string,
    init?: RequestInit,
  ): Promise<T> {
    const token = await getToken();

    const res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...init?.headers,
      },
    });

    if (!res.ok) {
      throw new Error(`API ${path} failed: ${res.status}`);
    }

    return res.json() as Promise<T>;
  };
}
