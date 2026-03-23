import prisma from "@/lib/prisma";
import Link from "next/link";
import MovieCard from "@/components/movies/MovieCard";
import { Film, Sparkles, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [recentMovies, categories] = await Promise.all([
    prisma.movie.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      include: { category: true },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden animated-gradient">
        {/* Floating orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl" />

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-medium text-gray-300">
              Premium streaming experience
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-6 leading-[0.9]">
            Unlimited{" "}
            <span className="gradient-text">Movies</span>
            <br />
            <span className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-400 mt-2 block">
              TV shows, and more
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Watch anywhere. Cancel anytime. Your favorite content at your
            fingertips with premium quality.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/movies"
              className="group px-8 py-4 text-base font-semibold rounded-full bg-accent text-white shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
            >
              <Film className="w-5 h-5" />
              Browse Movies
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 text-base font-semibold rounded-full bg-white/5 hover:bg-white/10 text-white backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              Get Started Free
            </Link>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Categories Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Browse by Category
          </h2>
          <p className="text-muted text-lg">
            Find exactly what you&apos;re in the mood for
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((cat: { id: string; name: string }) => (
            <Link href={`/movies?category=${cat.id}`} key={cat.id}>
              <div className="group relative bg-card border border-card-border rounded-2xl p-5 text-center font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-accent-glow cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:to-purple-500/5 transition-all duration-300" />
                <span className="relative text-sm text-foreground">
                  {cat.name}
                </span>
              </div>
            </Link>
          ))}
          {categories.length === 0 && (
            <p className="text-muted col-span-full text-center py-8">
              No categories found. Add some from the dashboard!
            </p>
          )}
        </div>
      </section>

      {/* Recent Movies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Recently Added
            </h2>
            <p className="text-muted text-lg">Fresh content, just for you</p>
          </div>
          <Link
            href="/movies"
            className="hidden sm:flex items-center gap-1 text-accent font-semibold hover:gap-2 transition-all duration-200"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
          {recentMovies.map((movie: any) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {recentMovies.length === 0 && (
          <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-card-border">
            <Film className="w-12 h-12 text-muted mx-auto mb-4" />
            <p className="text-muted mb-4 text-lg">No movies available yet.</p>
            <Link
              href="/dashboard/movies"
              className="text-accent font-semibold hover:underline"
            >
              Add your first movie
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
