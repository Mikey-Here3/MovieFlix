"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Play } from "lucide-react";

export default function MovieCard({ movie }: { movie: any }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="group relative rounded-2xl overflow-hidden bg-card border border-card-border shadow-sm hover:shadow-xl hover:shadow-accent-glow hover:border-accent/30 transition-all duration-300 cursor-pointer"
    >
      <Link href={`/movies/${movie.id}`}>
        <div className="aspect-[2/3] w-full relative overflow-hidden">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            loading="lazy"
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-base font-bold text-white mb-1 line-clamp-1">
              {movie.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
              <span className="bg-accent/80 text-white px-2 py-0.5 rounded-md font-semibold">
                {movie.category?.name || "Movie"}
              </span>
              {movie.releaseDate && (
                <>
                  <span className="text-gray-500">•</span>
                  <span>
                    {new Date(movie.releaseDate).getFullYear()}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="bg-accent/90 p-3.5 rounded-full text-white transform scale-50 group-hover:scale-100 transition-transform duration-300 shadow-lg shadow-accent/30">
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
