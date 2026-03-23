"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2, Check, Sparkles, Film, ArrowLeft, Image as ImageIcon } from "lucide-react";

interface Category {
  id: string;
  name: string;
}

interface MovieFormProps {
  initialData?: any;
  categories: Category[];
}

export default function MovieForm({ initialData, categories }: MovieFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [tmdbSearch, setTmdbSearch] = useState("");
  const [tmdbResults, setTmdbResults] = useState<any[]>([]);
  const [searchingTmdb, setSearchingTmdb] = useState(false);

  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    posterUrl: initialData?.posterUrl || "",
    backdropUrl: initialData?.backdropUrl || "",
    downloadLink: initialData?.downloadLink || "",
    categoryId: initialData?.categoryId || "",
    releaseDate: initialData?.releaseDate
      ? new Date(initialData.releaseDate).toISOString().split("T")[0]
      : "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = initialData ? `/api/movies/${initialData.id}` : "/api/movies";
      const method = initialData ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        router.push("/dashboard/movies");
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleTmdbSearch = async () => {
    if (!tmdbSearch.trim()) return;
    setSearchingTmdb(true);
    try {
      const res = await fetch(`/api/admin/tmdb/search?query=${tmdbSearch}`);
      const data = await res.json();
      setTmdbResults(data.results || []);
    } catch (error) {
      console.error(error);
    } finally {
      setSearchingTmdb(false);
    }
  };

  const selectTmdbMovie = (movie: any) => {
    setFormData({
      ...formData,
      title: movie.title,
      description: movie.overview,
      posterUrl: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      backdropUrl: `https://image.tmdb.org/t/p/original${movie.backdrop_path}`,
      releaseDate: movie.release_date || "",
    });
    setTmdbResults([]);
    setTmdbSearch("");
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* TMDB Quick Import Tool */}
      <div className="bg-gradient-to-br from-accent/10 to-purple-500/5 border border-accent/20 rounded-[2.5rem] p-10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5 transform rotate-12 scale-150 group-hover:scale-125 transition-transform duration-1000">
          <Sparkles className="w-32 h-32 text-accent" />
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-white text-[10px] font-black uppercase tracking-widest mb-4">
            <Sparkles className="w-3 h-3" />
            AI Content Assistant
          </div>
          <h2 className="text-3xl font-black text-foreground tracking-tight mb-2">Automated Metadata</h2>
          <p className="text-muted font-medium mb-8">Search the global database to auto-populate movie titles, high-res posters, descriptions, and backdrops.</p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted/50" />
              <input
                type="text"
                placeholder="Enter movie name (e.g. Interstellar)..."
                className="w-full pl-14 pr-6 py-4 bg-background border border-card-border rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-sm font-medium shadow-inner"
                value={tmdbSearch}
                onChange={(e) => setTmdbSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTmdbSearch()}
              />
            </div>
            <button
              type="button"
              onClick={handleTmdbSearch}
              disabled={searchingTmdb}
              className="px-8 py-4 bg-accent text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-accent-hover transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-xl shadow-accent/20"
            >
              {searchingTmdb ? <Loader2 className="w-5 h-5 animate-spin" /> : <Film className="w-5 h-5" />}
              Fetch
            </button>
          </div>

          {tmdbResults.length > 0 && (
            <div className="absolute z-50 mt-4 w-full max-h-96 overflow-y-auto bg-card/95 backdrop-blur-xl border border-card-border rounded-3xl shadow-2xl p-4 grid gap-2 animate-in zoom-in-95 duration-200">
              {tmdbResults.map((movie) => (
                <button
                  key={movie.id}
                  onClick={() => selectTmdbMovie(movie)}
                  className="flex items-center gap-4 p-3 hover:bg-accent/10 rounded-2xl transition-all text-left group"
                >
                  <div className="w-14 h-20 rounded-xl overflow-hidden shadow-lg border border-card-border bg-muted flex-shrink-0">
                    <img src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-foreground group-hover:text-accent transition-colors leading-tight">
                      {movie.title}
                    </p>
                    <p className="text-xs text-muted font-bold mt-1 tracking-widest">
                      {movie.release_date?.split("-")[0] || "RELEASE TBA"}
                    </p>
                    <p className="text-xs text-muted/70 line-clamp-1 mt-1 font-medium">
                      {movie.overview}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-card border border-card-border rounded-[2.5rem] p-10 shadow-2xl shadow-black/5 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-muted ml-2">Display Title</label>
            <input
              type="text" required
              className="w-full px-6 py-4 bg-surface border border-card-border rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all outline-none font-bold"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-muted ml-2">Genre / Category</label>
            <div className="relative">
              <select
                required
                className="w-full px-6 py-4 bg-surface border border-card-border rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all outline-none appearance-none font-bold pr-12"
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              >
                <option value="">Select Genre...</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-muted ml-2 flex items-center gap-2">
              <ImageIcon className="w-3 h-3" /> Poster Asset (URL)
            </label>
            <input
              type="text" required
              className="w-full px-6 py-4 bg-surface border border-card-border rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all outline-none text-xs font-mono"
              value={formData.posterUrl}
              onChange={(e) => setFormData({ ...formData, posterUrl: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-muted ml-2 flex items-center gap-2">
              <Film className="w-3 h-3" /> Cinematic Backdrop (URL)
            </label>
            <input
              type="text"
              className="w-full px-6 py-4 bg-surface border border-card-border rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all outline-none text-xs font-mono"
              value={formData.backdropUrl}
              onChange={(e) => setFormData({ ...formData, backdropUrl: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-muted ml-2 flex items-center gap-2">
              <Calendar className="w-3 h-3" /> Release Identity
            </label>
            <input
              type="date"
              className="w-full px-6 py-4 bg-surface border border-card-border rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all outline-none font-bold"
              value={formData.releaseDate}
              onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-muted ml-2 flex items-center gap-2">
              <Download className="w-3 h-3" /> Secure Distribution Node (URL)
            </label>
            <input
              type="url" required
              className="w-full px-6 py-4 bg-surface border border-card-border rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all outline-none text-xs font-mono"
              value={formData.downloadLink}
              onChange={(e) => setFormData({ ...formData, downloadLink: e.target.value })}
            />
          </div>

          <div className="space-y-3 md:col-span-2">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-muted ml-2">Storyline / Overview</label>
            <textarea
              required rows={5}
              className="w-full px-8 py-6 bg-surface border border-card-border rounded-3xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all outline-none resize-none font-medium leading-relaxed"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 pt-6 border-t border-card-border">
          <button
            type="submit" disabled={loading}
            className="flex-1 bg-accent text-white py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-accent-hover transition-all flex items-center justify-center gap-3 shadow-2xl shadow-accent/30 active:scale-95"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Check className="w-6 h-6 stroke-[3]" />}
            {initialData ? "Synchronize Assets" : "Publish Masterpiece"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-12 py-6 bg-surface border border-card-border text-foreground rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-card-border transition-all flex items-center justify-center gap-3"
          >
            <ArrowLeft className="w-5 h-5" />
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

// Helper icons
function ChevronDown(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
  )
}
