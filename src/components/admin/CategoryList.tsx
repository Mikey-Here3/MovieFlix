"use client";

import { useState } from "react";
import { Layers, Trash2, Edit2, Film, Hash, ChevronRight } from "lucide-react";

interface Category {
  id: string;
  name: string;
  _count?: {
    movies: number;
  };
}

export default function CategoryList({ initialCategories }: { initialCategories: any[] }) {
  const [categories, setCategories] = useState(initialCategories);

  const handleDelete = async (id: string) => {
    if (confirm("Delete this category? This will affect all associated movies.")) {
      await fetch(`/api/categories/${id}`, { method: "DELETE" });
      setCategories(categories.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {categories.map((category) => (
        <div key={category.id} className="group bg-card border border-card-border rounded-3xl p-6 hover:bg-surface transition-all border-b-4 border-b-transparent hover:border-b-accent shadow-sm">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
              <Layers className="w-6 h-6" />
            </div>
            <button 
              onClick={() => handleDelete(category.id)}
              className="p-2.5 text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          
          <h4 className="text-lg font-black text-foreground tracking-tight group-hover:text-accent transition-colors">
            {category.name}
          </h4>
          
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted">
              <Film className="w-3 h-3" />
              {category._count?.movies || 0} Assets
            </div>
            <div className="w-8 h-8 rounded-full bg-surface border border-card-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
              <ChevronRight className="w-4 h-4 text-accent" />
            </div>
          </div>
        </div>
      ))}

      {categories.length === 0 && (
        <div className="sm:col-span-2 text-center py-20 border border-dashed border-card-border rounded-3xl">
          <p className="text-xs font-black uppercase tracking-widest text-muted">Zero categories registered</p>
        </div>
      )}
    </div>
  );
}
