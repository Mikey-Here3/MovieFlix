import prisma from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Download, Calendar, Tag, Star, Clock, Share2 } from "lucide-react";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = await prisma.movie.findUnique({ where: { id } });
  if (!movie) return { title: 'Movie Not Found' };
  return { title: `${movie.title} | MovFlix`, description: movie.description };
}

export default async function MovieDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = await prisma.movie.findUnique({
    where: { id },
    include: { category: true },
  });

  if (!movie) notFound();

  return (
    <div className="relative min-h-screen bg-background">
      {/* Cinematic Backdrop */}
      <div className="absolute top-0 left-0 right-0 h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
        <img 
          src={movie.backdropUrl || movie.posterUrl} 
          alt="" 
          className="w-full h-full object-cover object-top opacity-40 scale-105 blur-[2px]" 
        />
        <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        {/* Back Button */}
        <Link href="/movies" className="inline-flex items-center gap-2 text-sm font-bold text-muted hover:text-accent mb-12 transition-all group">
          <div className="w-8 h-8 rounded-full bg-card border border-card-border flex items-center justify-center group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all">
            <ArrowLeft className="w-4 h-4" />
          </div>
          Back to Collection
        </Link>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Movie Poster */}
          <div className="w-full lg:w-[380px] shrink-0">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/50 border border-white/10 relative group aspect-[2/3]">
              <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            <div className="mt-8 flex items-center justify-center gap-6">
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 rounded-full border border-card-border flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                  <Star className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-muted">9.1</span>
              </button>
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 rounded-full border border-card-border flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                  <Clock className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-muted">2h 4min</span>
              </button>
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 rounded-full border border-card-border flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                  <Share2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-muted">Share</span>
              </button>
            </div>
          </div>

          {/* Movie Info */}
          <div className="flex-1 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-4 py-1.5 rounded-full bg-accent text-white text-xs font-black uppercase tracking-[0.2em] shadow-lg shadow-accent/30">
                  {movie.category?.name || "Premium"}
                </span>
                <span className="text-muted font-bold tracking-widest text-xs uppercase">
                  HD • 4K • Dolby
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-foreground tracking-tighter leading-none mb-6">
                {movie.title}
              </h1>
              <div className="flex items-center gap-6 text-muted">
                <span className="flex items-center gap-2 font-bold text-sm uppercase tracking-widest">
                  <Calendar className="w-4 h-4 text-accent" />
                  {movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : "N/A"}
                </span>
                <span className="w-1 h-1 bg-muted rounded-full" />
                <span className="text-sm font-bold uppercase tracking-widest">Action • Sci-Fi • Drama</span>
              </div>
            </div>

            <div className="bg-card/30 backdrop-blur-xl border border-card-border rounded-[2rem] p-8 lg:p-10">
              <h3 className="text-xl font-black mb-4 flex items-center gap-3">
                <Tag className="w-5 h-5 text-accent" />
                The Narrative
              </h3>
              <p className="text-muted text-lg leading-relaxed font-medium">
                {movie.description}
              </p>
            </div>

            {/* Global Download Action */}
            <div className="bg-gradient-to-br from-accent to-purple-600 rounded-[2.5rem] p-10 relative overflow-hidden group/cta">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -mr-32 -mt-32 animate-pulse" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                  <h3 className="text-3xl font-black text-white mb-2 tracking-tight">
                    Premium Quality Download
                  </h3>
                  <p className="text-white/80 font-medium">
                    No subscription required. Direct high-speed links.
                  </p>
                </div>
                <a
                  href={movie.downloadLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto flex items-center justify-center gap-3 bg-white text-accent px-10 py-5 rounded-2xl font-black hover:bg-surface hover:text-foreground transition-all duration-300 shadow-2xl hover:shadow-white/20 transform hover:-translate-y-1 active:scale-95"
                >
                  <Download className="w-6 h-6 stroke-[3]" />
                  DOWNLOAD NOW
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
