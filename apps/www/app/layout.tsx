import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { AuthControls } from "./auth-controls";
import { Providers } from "./providers";
import { ThemeToggle } from "./theme-toggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roam",
  description: "AI travel executive for small companies",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <Providers>
          <ClerkProvider>
            <header className="flex items-center justify-end gap-2 px-4 py-3">
              <ThemeToggle />
              <AuthControls />
            </header>
            {children}
          </ClerkProvider>
        </Providers>
      </body>
    </html>
  );
}
