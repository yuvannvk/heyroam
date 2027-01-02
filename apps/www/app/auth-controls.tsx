"use client";

import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@repo/ui/button";

function SignedOutControls() {
  const pathname = usePathname();
  const onAuthPage = pathname?.startsWith("/sign-");

  return (
    <Show when="signed-out">
      {onAuthPage ? null : (
        <>
          <Button variant="secondary" size="sm" render={<Link href="/sign-in" />}>
            Sign in
          </Button>
          <Button size="sm" render={<Link href="/sign-up" />}>
            Sign up
          </Button>
        </>
      )}
    </Show>
  );
}

export function AuthControls() {
  return (
    <Suspense fallback={null}>
      <SignedOutControls />
      <Show when="signed-in">
        <UserButton />
      </Show>
    </Suspense>
  );
}
