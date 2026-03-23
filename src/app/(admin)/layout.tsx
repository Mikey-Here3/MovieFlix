import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Film, Layers, LogOut, User, Menu, Bell, Search as SearchIcon } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    redirect("/");
  }

  const navItems = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Movie Library", href: "/dashboard/movies", icon: Film },
    { label: "Categories", href: "/dashboard/categories", icon: Layers },
  ];

  return (
    <div className="flex h-screen bg-surface transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-72 bg-card border-r border-card-border hidden lg:flex flex-col relative z-30">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
              <Film className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter gradient-text">MovFlix</span>
          </Link>
        </div>

        <nav className="flex-1 px-6 space-y-2 mt-4">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-4 ml-4">Management</p>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-5 py-3.5 rounded-2xl text-sm font-bold text-muted hover:text-accent hover:bg-accent/5 transition-all group"
            >
              <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-card-border">
          <div className="bg-surface rounded-3xl p-5 flex items-center gap-4 border border-card-border shadow-inner">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-white font-black shadow-lg">
              {session.user?.name?.charAt(0) || "A"}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-black text-foreground truncate">{session.user?.name || "Admin"}</p>
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest mt-0.5">Admin Role</p>
            </div>
          </div>
          <Link
            href="/api/auth/signout"
            className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-2xl text-xs font-black uppercase tracking-widest text-danger hover:bg-red-50 dark:hover:bg-red-950/20 transition-all border border-transparent hover:border-red-100 dark:hover:border-red-900/40"
          >
            <LogOut className="w-4 h-4" />
            Termination
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Header */}
        <header className="h-20 bg-card/50 backdrop-blur-md border-b border-card-border px-8 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-6">
            <button className="lg:hidden p-2 hover:bg-surface rounded-xl"><Menu className="w-6 h-6 text-muted" /></button>
            <div className="relative hidden md:block">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="bg-surface border border-card-border rounded-2xl pl-12 pr-6 py-2.5 text-xs font-medium focus:ring-2 focus:ring-accent/10 focus:border-accent transition-all w-64 shadow-inner"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2.5 text-muted hover:text-accent rounded-xl hover:bg-accent/10 transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-card" />
            </button>
            <div className="h-8 w-[1px] bg-card-border mx-2" />
            <h1 className="text-sm font-black text-foreground uppercase tracking-widest">Internal Portal</h1>
          </div>
        </header>

        {/* Scrollable Viewport */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-12 relative z-10 scroll-smooth">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
