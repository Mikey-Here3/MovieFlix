import prisma from "@/lib/prisma";
import MovieCard from "@/components/movies/MovieCard";
import SearchBar from "@/components/movies/SearchBar";
import CategoryFilter from "@/components/movies/CategoryFilter";
import { Film, Filter, LayoutGrid, ChevronRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function MoviesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; query?: string }>;
}) {
  const { category: categoryId, query } = await searchParams;

  const [movies, categories] = await Promise.all([
    prisma.movie.findMany({
      where: {
        ...(categoryId && { categoryId }),
        ...(query && {
          OR: [
            { title: { contains: query, mode: "insensitive" } },
            { description: { contains: query, mode: "insensitive" } },
          ],
        }),
      },
      include: { category: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header Banner */}
      <div className="relative py-24 overflow-hidden border-b border-card-border bg-card/30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-black uppercase tracking-widest mb-6">
            <Film className="w-3 h-3" />
            Curated Library
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-foreground tracking-tighter mb-6">
            Cinematic <span className="gradient-text">Excellence</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            Browse through our exclusive selection of high-definition movies. 
            All titles are available for immediate download in multiple formats.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Professional Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 space-y-8">
            <div className="sticky top-24 space-y-8">
              <div className="bg-card border border-card-border rounded-[2rem] p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Filter className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-[0.2em] text-foreground">Filters</h3>
                </div>
                
                <div className="space-y-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted">Search Title</label>
                    <SearchBar />
                  </div>
                  
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted">Categories</label>
                    <CategoryFilter categories={categories} />
                  </div>
                </div>
              </div>

              {/* Promo Card */}
              <div className="bg-accent rounded-[2rem] p-8 text-white relative overflow-hidden group shadow-xl shadow-accent/20">
                <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500">
                  <Film className="w-24 h-24" />
                </div>
                <div className="relative z-10">
                  <h4 className="text-xl font-black mb-2">MovFlix Pro</h4>
                  <p className="text-white/80 text-sm font-medium mb-6 leading-relaxed">
                    Get early access to 4K releases and expert reviews.
                  </p>
                  <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest bg-white text-accent px-6 py-3 rounded-xl hover:bg-surface transition-all">
                    Learn More <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-10 pb-6 border-b border-card-border gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-muted/10 flex items-center justify-center">
                  <LayoutGrid className="w-4 h-4 text-muted" />
                </div>
                <span className="text-sm font-bold text-foreground">
                  Found <span className="text-accent">{movies.length}</span> Masterpieces
                </span>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted">
                  Sort By:
                  <select className="bg-transparent border-none text-[10px] font-black text-foreground uppercase tracking-[0.2em] cursor-pointer focus:ring-0 pr-8">
                    <option>Recently Added</option>
                    <option>Year (Newest)</option>
                    <option>Year (Oldest)</option>
                    <option>Alphabetical</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {movies.length === 0 && (
              <div className="text-center py-40 bg-card border border-dashed border-card-border rounded-[3rem]">
                <div className="w-20 h-20 rounded-full bg-surface flex items-center justify-center mx-auto mb-6">
                  <Film className="w-10 h-10 text-muted" />
                </div>
                <h3 className="text-2xl font-black text-foreground mb-2 tracking-tight">Empty Collection</h3>
                <p className="text-muted max-w-sm mx-auto font-medium">
                  We currently don&apos;t have any movies matching your specific filter. Try broadening your search.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
