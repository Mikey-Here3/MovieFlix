import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/providers/AuthProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    template: "%s | MovFlix",
    default: "MovFlix - Premium Movie Platform",
  },
  description:
    "Watch your favorite movies anywhere, anytime. Browse categories, download securely, and stream premium content.",
  keywords: ["movies", "streaming", "download", "cinema", "shows"],
  openGraph: {
    title: "MovFlix",
    description: "Premium Movie Platform - Download and Stream Securely",
    siteName: "MovFlix",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full`}>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans antialiased"
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
