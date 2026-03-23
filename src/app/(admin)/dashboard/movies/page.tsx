import prisma from "@/lib/prisma";
import MovieForm from "@/components/admin/MovieForm";
import MovieList from "@/components/admin/MovieList";
import { Film, Database, Activity, Plus } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminMoviesPage() {
  const [movies, categories] = await Promise.all([
    prisma.movie.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: true }
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" }
    })
  ]);

  return (
    <div className="space-y-12 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-card-border">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Film className="w-5 h-5 text-accent" />
            </div>
            <span className="text-xs font-black uppercase tracking-widest text-muted">Core Database</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter leading-none">
            Movie <span className="gradient-text">Registry</span>
          </h1>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="px-6 py-4 bg-card border border-card-border rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted">Total Nodes</p>
              <p className="font-black text-foreground">{movies.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20">
              <Database className="w-5 h-5" />
            </div>
          </div>
          <Link href="/dashboard/movies/new" className="hidden md:flex items-center gap-2 px-8 py-4 bg-accent text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-accent/30 hover:-translate-y-1 transition-all active:scale-95">
            <Plus className="w-4 h-4 stroke-[3px]" /> Add Master Asset
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        {/* Statistics & Management */}
        <div className="xl:col-span-8 space-y-10">
          <div className="bg-card border border-card-border rounded-[3rem] p-8 lg:p-12 shadow-2xl shadow-black/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface flex items-center justify-center border border-card-border">
                  <Activity className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-foreground">Active Catalog</h3>
                  <p className="text-[10px] font-black text-muted uppercase tracking-widest mt-1">REAL-TIME INDEX</p>
                </div>
              </div>
            </div>

            <MovieList initialMovies={movies} />
          </div>
        </div>

        {/* Quick Add Sidebar */}
        <div className="xl:col-span-4 space-y-8">
          <div className="bg-gradient-to-br from-accent to-purple-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden group shadow-2xl shadow-accent/30">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10">
              <h4 className="text-2xl font-black mb-4 tracking-tight">Rapid Ingestion</h4>
              <p className="text-white/80 font-medium mb-8 leading-relaxed">
                Use our automated TMDB sync to instantly fetch metadata and high-res assets.
              </p>
              <Link href="/dashboard/movies/new" className="w-full flex items-center justify-center gap-2 bg-white text-accent py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-surface hover:text-foreground transition-all">
                Launch Creator <Plus className="w-4 h-4 stroke-[3px]" />
              </Link>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-[2.5rem] p-8 shadow-sm">
            <h4 className="text-xs font-black uppercase tracking-widest text-muted mb-6 px-2">System Integrity</h4>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-surface border border-card-border flex items-center justify-between">
                <span className="text-xs font-bold text-muted">PostgreSQL</span>
                <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-surface border border-card-border flex items-center justify-between">
                <span className="text-xs font-bold text-muted">TMDB Link</span>
                <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Linked
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
