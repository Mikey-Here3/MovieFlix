"use client";

import { useState } from "react";
import { Film, Trash2, Edit2, Calendar, Link as LinkIcon, ExternalLink, Search, MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";

interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  category: { name: string } | null;
  releaseDate: Date | null;
  createdAt: Date;
}

export default function MovieList({ initialMovies }: { initialMovies: any[] }) {
  const router = useRouter();
  const [movies, setMovies] = useState(initialMovies);
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = async (id: string) => {
    if (confirm("Permanently de-list this asset from the global database?")) {
      await fetch(`/api/movies/${id}`, { method: "DELETE" });
      setMovies(movies.filter((m) => m.id !== id));
      router.refresh();
    }
  };

  const filteredMovies = movies.filter(m => 
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/40" />
        <input 
          type="text" 
          placeholder="Filter library..." 
          className="w-full pl-12 pr-6 py-3 bg-surface border border-card-border rounded-2xl text-xs font-bold uppercase tracking-widest focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredMovies.map((movie) => (
          <div key={movie.id} className="group bg-card border border-card-border rounded-[2rem] p-4 flex items-center gap-6 hover:bg-surface hover:shadow-xl hover:shadow-black/5 transition-all">
            <div className="w-16 h-20 rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
              <img src={movie.posterUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-black text-foreground truncate group-hover:text-accent transition-colors">
                {movie.title}
              </h4>
              <div className="flex items-center gap-3 mt-1.5 font-bold text-[10px] uppercase tracking-widest text-muted">
                <span className="text-accent">{movie.category?.name || "Uncategorized"}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : "TBA"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => router.push(`/dashboard/movies/${movie.id}/edit`)}
                className="p-3 rounded-xl bg-surface border border-card-border text-muted hover:text-accent hover:border-accent transition-all"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button 
                onClick={() => handleDelete(movie.id)}
                className="p-3 rounded-xl bg-surface border border-card-border text-muted hover:text-red-500 hover:border-red-500 transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {filteredMovies.length === 0 && (
          <div className="text-center py-20 border border-dashed border-card-border rounded-[2rem]">
            <p className="text-xs font-black uppercase tracking-widest text-muted">No matching assets found</p>
          </div>
        )}
      </div>
    </div>
  );
}
