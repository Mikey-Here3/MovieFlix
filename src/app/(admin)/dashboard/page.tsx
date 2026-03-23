import prisma from "@/lib/prisma";
import { Film, Layers, Users, TrendingUp, Calendar, ChevronRight } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const [movieCount, categoryCount, userCount, recentMovies] = await Promise.all([
    prisma.movie.count(),
    prisma.category.count(),
    prisma.user.count(),
    prisma.movie.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
      include: { category: true },
    }),
  ]);

  const stats = [
    { label: "Total Asset", value: movieCount, icon: Film, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Active Genres", value: categoryCount, icon: Layers, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "System Nodes", value: userCount, icon: Users, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-card-border">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-foreground tracking-tighter mb-2">Systems Overview</h1>
          <p className="text-muted font-bold text-sm uppercase tracking-widest">Real-time platform metrics and activity</p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/movies/new" className="px-6 py-3 bg-accent text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-accent/20 hover:-translate-y-1 transition-all active:scale-95">
            Ingest Content
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card border border-card-border rounded-[2.5rem] p-8 relative overflow-hidden group">
            <div className={`absolute top-0 right-0 p-8 transform rotate-12 opacity-5 scale-150 group-hover:scale-125 transition-transform duration-700 ${stat.color}`}>
              <stat.icon className="w-32 h-32" />
            </div>
            <div className={`${stat.bg} ${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-inner`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-muted mb-1">{stat.label}</p>
            <h3 className="text-4xl font-black text-foreground tracking-tight">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
        <div className="bg-card border border-card-border rounded-[3rem] p-10 relative overflow-hidden shadow-2xl shadow-black/5">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-black text-foreground">Recent Ingestions</h3>
                <p className="text-xs font-black text-muted uppercase tracking-widest mt-1">LATEST 4 ENTRIES</p>
              </div>
            </div>
            <Link href="/dashboard/movies" className="text-xs font-black uppercase tracking-widest text-accent hover:underline flex items-center gap-1">
              View Database <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {recentMovies.map((movie) => (
              <div key={movie.id} className="flex items-center gap-6 p-4 hover:bg-surface rounded-3xl transition-all border border-transparent hover:border-card-border group">
                <div className="w-16 h-20 rounded-2xl overflow-hidden shadow-lg flex-shrink-0 group-hover:scale-105 transition-transform">
                  <img src={movie.posterUrl} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-foreground text-lg truncate group-hover:text-accent transition-colors">{movie.title}</h4>
                  <p className="text-xs text-muted font-bold mt-1 tracking-widest uppercase flex items-center gap-2">
                    <span className="text-accent">{movie.category?.name || "Global"}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(movie.createdAt).toLocaleDateString()}</span>
                  </p>
                </div>
                <div className="hidden md:flex flex-col items-end gap-1">
                  <span className="px-3 py-1 bg-surface rounded-full text-[10px] font-black text-foreground border border-card-border">UHD-ASSET</span>
                  <p className="text-[10px] font-bold text-muted uppercase tracking-widest">Status: Global-Ready</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
