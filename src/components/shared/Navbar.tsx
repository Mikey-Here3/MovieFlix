"use client";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Film, User, LogOut, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2.5 group"
          >
            <div className="relative">
              <Film className="w-8 h-8 text-accent transition-transform group-hover:scale-110 duration-200" />
              <div className="absolute inset-0 w-8 h-8 bg-accent/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl font-black tracking-tight gradient-text">
              MovFlix
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              href="/movies"
              className="px-4 py-2 text-sm font-medium text-muted hover:text-foreground rounded-lg hover:bg-surface transition-all duration-200"
            >
              Browse Movies
            </Link>
            {session?.user?.role === "ADMIN" && (
              <Link
                href="/dashboard"
                className="px-4 py-2 text-sm font-medium text-accent hover:bg-accent-glow rounded-lg transition-all duration-200"
              >
                Dashboard
              </Link>
            )}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />

            {session ? (
              <div className="hidden md:flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-3 py-1.5 bg-surface rounded-full">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                    {session.user?.name?.charAt(0) || "U"}
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {session.user?.name || "User"}
                  </span>
                </div>
                <Link
                  href="/api/auth/signout"
                  className="p-2 text-muted hover:text-danger rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-all duration-200"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden md:flex items-center text-sm font-semibold bg-accent text-white px-5 py-2 rounded-full hover:bg-accent-hover transition-all duration-200 shadow-lg shadow-accent/20 hover:shadow-accent/40 hover:-translate-y-0.5"
              >
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-muted hover:text-foreground rounded-lg transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-card-border">
            <Link
              href="/movies"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium text-muted hover:text-foreground rounded-lg hover:bg-surface transition-all"
            >
              Browse Movies
            </Link>
            {session?.user?.role === "ADMIN" && (
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-accent rounded-lg hover:bg-accent-glow transition-all"
              >
                Dashboard
              </Link>
            )}
            {session ? (
              <Link
                href="/api/auth/signout"
                className="block px-4 py-2.5 text-sm font-medium text-danger rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
              >
                Sign Out
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 text-sm font-semibold text-accent rounded-lg hover:bg-accent-glow transition-all"
              >
                Sign In
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
