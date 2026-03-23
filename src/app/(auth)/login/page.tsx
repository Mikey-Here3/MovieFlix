"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Film, Lock, Mail, Loader2, AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setError("Unauthorized access. This area is reserved for master administrators.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError("Synchronisation failure. Interface offline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full animated-gradient opacity-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-md w-full relative z-10 space-y-10 group">
        <div className="text-center space-y-6">
          <Link href="/" className="inline-flex items-center gap-4 group/logo">
            <div className="w-16 h-16 rounded-[2rem] bg-accent flex items-center justify-center shadow-2xl shadow-accent/50 group-hover/logo:scale-110 group-hover/logo:rotate-3 transition-all duration-500">
              <Film className="w-8 h-8 text-white stroke-[3px]" />
            </div>
          </Link>
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-foreground tracking-tighter uppercase italic">
              Terminal <span className="text-accent underline decoration-4 underline-offset-8">Access</span>
            </h1>
            <p className="text-muted text-xs font-black tracking-[0.3em] uppercase">Private Admin Infrastructure</p>
          </div>
        </div>

        <div className="bg-card/30 backdrop-blur-2xl border border-card-border rounded-[3rem] p-10 shadow-2xl shadow-black/10 relative group/card overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-700" />
          
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-start gap-3 animate-in fade-in zoom-in-95">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-red-600 leading-relaxed">{error}</p>
              </div>
            )}

            <div className="space-y-6">
              <div className="relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                <input
                  type="email" required
                  placeholder="System Email"
                  className="w-full pl-14 pr-6 py-5 bg-surface border border-card-border rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-xs font-black uppercase tracking-widest outline-none placeholder:text-muted/30"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                <input
                  type="password" required
                  placeholder="Secure Password"
                  className="w-full pl-14 pr-6 py-5 bg-surface border border-card-border rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-xs font-black uppercase tracking-widest outline-none placeholder:text-muted/30"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full bg-accent text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl shadow-accent/40 hover:shadow-accent/60 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Establish Uplink
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="text-center pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface/50 border border-card-border rounded-full shadow-inner">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] font-black tracking-widest text-muted uppercase">Encrypted Point-to-Point Tunneling</span>
          </div>
          <div className="mt-8">
            <Link href="/" className="text-[10px] font-black uppercase tracking-widest text-muted hover:text-accent transition-colors">
              Return to Public Nodes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
