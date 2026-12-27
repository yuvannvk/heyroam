"use client";

import { useAuth } from "@clerk/nextjs";
import { useState } from "react";
import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/utils";
import { useApi } from "../lib/api";

export function ApiTestButton({ className }: { className?: string }) {
  const { isSignedIn } = useAuth();
  const apiFetch = useApi();
  const [result, setResult] = useState<string | null>(null);

  if (!isSignedIn) return null;

  const call = async () => {
    setResult(null);
    try {
      const me = await apiFetch<{ id: string; email: string | null }>("/user");
      setResult(`Authenticated as ${me.email ?? me.id}`);
    } catch (e) {
      setResult(e instanceof Error ? e.message : "Request failed");
    }
  };

  return (
    <span className={cn("inline-flex items-center gap-2 text-sm", className)}>
      <Button variant="secondary" onClick={call}>
        Test API
      </Button>
      {result && <span className="text-muted-foreground">{result}</span>}
    </span>
  );
}
