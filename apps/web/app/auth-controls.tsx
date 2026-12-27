import { SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";
import { Button } from "@repo/ui/button";
import { ApiTestButton } from "./api-test-button";

export function AuthControls() {
  return (
    <Suspense>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <Button variant="secondary">Sign in</Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button>Sign up</Button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <ApiTestButton />
        <UserButton />
      </Show>
    </Suspense>
  );
}
