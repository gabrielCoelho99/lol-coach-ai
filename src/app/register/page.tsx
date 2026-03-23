"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Mail, Lock, User, Loader2, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function RegisterPage() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { signUp } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres");
      return;
    }

    setLoading(true);
    const { error } = await signUp(email, password, displayName);

    if (error) {
      setError(
        error.includes("already registered")
          ? "Este email já está cadastrado"
          : error
      );
      setLoading(false);
    } else {
      setSuccess(true);
      setTimeout(() => router.push("/dashboard"), 2000);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background bg-grid flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 text-center max-w-md w-full"
        >
          <div className="w-16 h-16 rounded-full bg-green/20 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green" />
          </div>
          <h2 className="text-xl font-black mb-2">Conta criada! 🎉</h2>
          <p className="text-sm text-text-secondary mb-1">
            Bem-vindo ao LoL Coach AI, <strong>{displayName}</strong>!
          </p>
          <p className="text-xs text-text-muted">
            Redirecionando para o dashboard...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background bg-grid flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 justify-center mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-purple flex items-center justify-center">
            <Zap className="w-5 h-5 text-[var(--bg-primary)]" />
          </div>
          <span className="text-xl font-black">
            <span className="gradient-text">LoL Coach</span>{" "}
            <span className="text-text-secondary">AI</span>
          </span>
        </Link>

        <div className="glass-card p-8">
          <h1 className="text-2xl font-black text-center mb-2">Criar Conta</h1>
          <p className="text-sm text-text-muted text-center mb-6">
            Comece grátis — sem cartão de crédito
          </p>

          {error && (
            <div className="bg-red/10 border border-red/20 text-red text-xs p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-text-secondary mb-1.5 block">
                Nome de exibição
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Seu nome ou nick"
                  className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-text-muted focus:outline-none focus:border-gold/50"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-text-secondary mb-1.5 block">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-text-muted focus:outline-none focus:border-gold/50"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-text-secondary mb-1.5 block">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-text-muted focus:outline-none focus:border-gold/50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center !py-3 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Criar Conta Grátis <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </button>
          </form>

          {/* Free plan info */}
          <div className="mt-6 p-3 bg-card rounded-xl border border-border">
            <p className="text-[11px] text-text-muted mb-2 font-medium">
              ✅ Plano Free inclui:
            </p>
            <ul className="space-y-1 text-[10px] text-text-muted">
              <li>• 3 análises de partida por mês</li>
              <li>• 5 mensagens no chat coach por dia</li>
              <li>• 1 conta Riot vinculada</li>
              <li>• Dashboard básico</li>
            </ul>
          </div>

          <p className="text-xs text-text-muted text-center mt-4">
            Já tem conta?{" "}
            <Link href="/login" className="text-gold hover:underline">
              Entrar
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
