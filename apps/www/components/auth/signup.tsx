"use client";

import { useAuth, useSignUp } from "@clerk/nextjs";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@repo/ui/button";
import { Field } from "@repo/ui/field";
import { Input } from "@repo/ui/input";
import { OTPInput } from "@repo/ui/otp-input";
import { AuthLayout } from "./layout";

const CODE_LENGTH = 6;

function GoogleIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-4">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.2-2.1 3.7-5.1 3.7-8.6z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5.1l-3.9 3C3.4 21.3 7.4 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3l-3.9-3C.4 8.2 0 10 0 12s.4 3.8 1.3 5.3l3.9-3z"
      />
      <path
        fill="#EA4335"
        d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.4 0 3.4 2.7 1.3 6.7l3.9 3c.9-2.9 3.6-5 6.8-5z"
      />
    </svg>
  );
}

export function Signup() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const loading = fetchStatus === "fetching";

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");

  const verifying =
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0;

  const fieldError = (field: keyof typeof errors.fields) =>
    errors.fields[field]?.longMessage ?? errors.fields[field]?.message;
  const globalError =
    errors.global?.[0]?.longMessage ?? errors.global?.[0]?.message;

  const finalize = async () => {
    await signUp.finalize({
      navigate: ({ session, decorateUrl }) => {
        if (session?.currentTask) return;
        const url = decorateUrl("/");
        if (url.startsWith("http")) {
          window.location.href = url;
        } else {
          router.push(url);
        }
      },
    });
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await signUp.create({ emailAddress: email });
    if (!error) {
      await signUp.verifications.sendEmailCode();
    }
  };

  const verifyCode = async (value: string) => {
    if (fetchStatus === "fetching" || value.length !== CODE_LENGTH) return;
    await signUp.verifications.verifyEmailCode({ code: value });
    if (signUp.status === "complete") {
      await finalize();
    }
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void verifyCode(code);
  };

  const signUpWithGoogle = async () => {
    await signUp.sso({
      strategy: "oauth_google",
      redirectUrl: "/",
      redirectCallbackUrl: "/sso-callback",
    });
  };

  const resendCode = async () => {
    await signUp.verifications.sendEmailCode();
  };

  const startOver = async () => {
    setCode("");
    await signUp.reset();
  };

  if (signUp.status === "complete" || isSignedIn) {
    return null;
  }

  if (signUp.isTransferable) {
    return (
      <AuthLayout
        title="You already have an account"
        subtitle={`An account exists for ${email}. Sign in to continue.`}
        footer={
          <>
            <Link href="/sign-in" className="font-medium text-foreground underline-offset-4 hover:underline">
              Sign in
            </Link>
          </>
        }
      >
        <Button className="w-full rounded-full" onClick={() => router.push("/sign-in")}>
          Sign in
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={verifying ? "Check your email" : "Create your account"}
      subtitle={
        verifying
          ? `We sent a ${CODE_LENGTH}-digit code to ${email}.`
          : "Your AI travel executive for small companies."
      }
      footer={
        verifying ? undefined : (
          <>
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </>
        )
      }
    >
      {globalError ? (
        <p className="mb-4 rounded-xl bg-destructive/10 px-3.5 py-2.5 text-[13px] leading-snug text-destructive">
          {globalError}
        </p>
      ) : null}

      {verifying ? (
        <form onSubmit={handleVerifySubmit} className="flex flex-col gap-4">
          <Field label="Verification code" error={fieldError("code")}>
            <OTPInput
              name="code"
              required
              value={code}
              onValueChange={setCode}
              onValueCommit={(value) => void verifyCode(value)}
              disabled={loading}
            />
          </Field>
          <div id="clerk-captcha" />
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={resendCode}
              disabled={loading}
            >
              Resend code
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={startOver}
              disabled={loading}
            >
              Use a different email
            </Button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col gap-4">
          <Button
            variant="secondary"
            className="w-full rounded-full"
            onClick={signUpWithGoogle}
            pendingAnnouncement="Redirecting to Google"
          >
            <GoogleIcon />
            Continue with Google
          </Button>
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
            <Field label="Email" error={fieldError("emailAddress")}>
              <Input
                type="email"
                name="emailAddress"
                autoComplete="email"
                placeholder="you@company.com"
                required
                value={email}
                onValueChange={setEmail}
              />
            </Field>
            <div id="clerk-captcha" />
            <Button type="submit" className="w-full rounded-full" loading={loading}>
              Continue
            </Button>
          </form>
        </div>
      )}
    </AuthLayout>
  );
}
