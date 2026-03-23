import prisma from "@/lib/prisma";
import CategoryForm from "@/components/admin/CategoryForm";
import CategoryList from "@/components/admin/CategoryList";
import { Layers, Database, Plus, Tag } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await prisma.categories.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { movies: true }
      }
    }
  });

  return (
    <div className="space-y-12 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-card-border">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Layers className="w-5 h-5 text-purple-500" />
            </div>
            <span className="text-xs font-black uppercase tracking-widest text-muted">Organization Layer</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter leading-none">
            Genre <span className="gradient-text">Taxonomy</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="px-6 py-4 bg-card border border-card-border rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted">Total Genres</p>
              <p className="font-black text-foreground">{categories.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Tag className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        {/* Creation Form */}
        <div className="xl:col-span-4">
          <div className="bg-card border border-card-border rounded-[2.5rem] p-10 shadow-2xl shadow-black/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Plus className="w-24 h-24" />
            </div>
            <div className="relative z-10 space-y-8">
              <div>
                <h3 className="text-xl font-black text-foreground mb-2">Register Genre</h3>
                <p className="text-xs font-black text-muted uppercase tracking-widest">SYSTEM CLASSIFICATION</p>
              </div>
              <CategoryForm />
            </div>
          </div>
        </div>

        {/* Categories Grid/List */}
        <div className="xl:col-span-8 space-y-8">
          <div className="bg-surface/50 rounded-[2.5rem] p-2 border border-card-border">
            <div className="bg-card border border-card-border rounded-[2.3rem] p-10 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-500/5 to-transparent opacity-50" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 rounded-2xl bg-surface flex items-center justify-center border border-card-border shadow-sm">
                    <Database className="w-5 h-5 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-foreground">Active Taxonomy</h3>
                    <p className="text-[10px] font-black text-muted uppercase tracking-widest mt-1">DATA NODES</p>
                  </div>
                </div>
                <CategoryList initialCategories={categories} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
