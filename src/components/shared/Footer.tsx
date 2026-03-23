import Link from "next/link";
import { Film } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-card/50 py-12 transition-colors mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <Film className="w-5 h-5 text-accent" />
            <span className="font-bold text-foreground">MovFlix</span>
          </div>

          <div className="flex items-center space-x-6 text-sm text-muted">
            <Link href="/movies" className="hover:text-foreground transition-colors">
              Browse
            </Link>
            <Link href="/login" className="hover:text-foreground transition-colors">
              Sign In
            </Link>
          </div>

          <p className="text-sm text-muted">
            © {new Date().getFullYear()} MovFlix. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
