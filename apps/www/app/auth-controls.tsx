import { SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";
import { Button } from "@repo/ui/button";

export function AuthControls() {
  return (
    <Suspense fallback={null}>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <Button variant="secondary">Sign in</Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button>Sign up</Button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </Suspense>
  );
}
