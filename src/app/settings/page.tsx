"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Zap, Settings, Plus, Trash2, Star, LogOut, Crown,
  Loader2, ArrowLeft, MessageSquare, Shield,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

const WHATSAPP_LINK =
  "https://wa.me/5598991625272?text=Ol%C3%A1!%20Quero%20assinar%20o%20plano%20Pro%20do%20LoL%20Coach%20AI%20%F0%9F%8E%AE";

export default function SettingsPage() {
  const {
    user, profile, riotAccounts, limits, loading: authLoading,
    signOut, addRiotAccount, removeRiotAccount, setPrimaryAccount,
  } = useAuth();
  const router = useRouter();

  const [showAddForm, setShowAddForm] = useState(false);
  const [gameName, setGameName] = useState("");
  const [tagLine, setTagLine] = useState("");
  const [region, setRegion] = useState("BR1");
  const [addLoading, setAddLoading] = useState(false);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background bg-grid flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  if (!user) {
    router.push("/login");
    return null;
  }

  const handleAddAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setAddLoading(true);

    const { error } = await addRiotAccount(gameName, tagLine.replace("#", ""), region);
    if (error) {
      setError(error);
    } else {
      setGameName("");
      setTagLine("");
      setShowAddForm(false);
    }
    setAddLoading(false);
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    await removeRiotAccount(id);
    setDeleting(null);
  };

  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background bg-grid">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-primary)]/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-gold" />
            <span className="font-bold text-sm">LoL Coach AI</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-xs text-text-secondary hover:text-foreground flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" /> Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-10 space-y-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-purple/20 flex items-center justify-center">
                <Settings className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h1 className="text-xl font-black">{profile?.display_name}</h1>
                <p className="text-xs text-text-muted">{user.email}</p>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${
              profile?.plan === "pro"
                ? "bg-gold/20 text-gold border border-gold/30"
                : "bg-card text-text-secondary border border-border"
            }`}>
              {profile?.plan === "pro" ? (
                <span className="flex items-center gap-1"><Crown className="w-3 h-3" /> Pro</span>
              ) : "Free"}
            </div>
          </div>

          {/* Usage stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-card p-3 rounded-xl border border-border">
              <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Análises este mês</p>
              <p className="text-lg font-bold">
                {profile?.analyses_used_this_month || 0}
                <span className="text-sm text-text-muted font-normal">
                  /{limits.analysesPerMonth === Infinity ? "∞" : limits.analysesPerMonth}
                </span>
              </p>
            </div>
            <div className="bg-card p-3 rounded-xl border border-border">
              <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Chat msgs hoje</p>
              <p className="text-lg font-bold">
                {profile?.chat_messages_today || 0}
                <span className="text-sm text-text-muted font-normal">
                  /{limits.chatMessagesPerDay === Infinity ? "∞" : limits.chatMessagesPerDay}
                </span>
              </p>
            </div>
          </div>

          {/* Upgrade banner */}
          {profile?.plan === "free" && (
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 bg-gold/5 border border-gold/20 rounded-xl hover:bg-gold/10 transition-colors"
            >
              <Crown className="w-5 h-5 text-gold flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-bold">Upgrade para Pro</p>
                <p className="text-[10px] text-text-muted">Análises e chat ilimitados + IA Gemini por R$19,90/mês</p>
              </div>
              <MessageSquare className="w-4 h-4 text-green flex-shrink-0" />
            </a>
          )}
        </motion.div>

        {/* Riot Accounts Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Shield className="w-5 h-5 text-gold" /> Contas Riot
              </h2>
              <p className="text-xs text-text-muted mt-0.5">
                {riotAccounts.length}/{limits.maxRiotAccounts} conta(s) vinculada(s)
              </p>
            </div>
            {riotAccounts.length < limits.maxRiotAccounts && (
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="btn-secondary text-xs !py-1.5 !px-3 flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> Adicionar
              </button>
            )}
          </div>

          {error && (
            <div className="bg-red/10 border border-red/20 text-red text-xs p-3 rounded-lg mb-3">
              {error}
            </div>
          )}

          {/* Add form */}
          {showAddForm && (
            <form onSubmit={handleAddAccount} className="p-3 bg-card rounded-xl border border-border mb-4 space-y-3">
              <div className="grid grid-cols-5 gap-2">
                <input
                  className="col-span-2 px-3 py-2 bg-[var(--bg-primary)] border border-border rounded-lg text-sm focus:outline-none focus:border-gold/50"
                  placeholder="Game Name"
                  value={gameName}
                  onChange={(e) => setGameName(e.target.value)}
                  required
                />
                <input
                  className="col-span-1 px-3 py-2 bg-[var(--bg-primary)] border border-border rounded-lg text-sm focus:outline-none focus:border-gold/50"
                  placeholder="Tag"
                  value={tagLine}
                  onChange={(e) => setTagLine(e.target.value)}
                  required
                />
                <select
                  className="col-span-1 px-2 py-2 bg-[var(--bg-primary)] border border-border rounded-lg text-sm focus:outline-none focus:border-gold/50"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                >
                  <option value="BR1">BR</option>
                  <option value="NA1">NA</option>
                  <option value="EUW1">EUW</option>
                  <option value="KR">KR</option>
                </select>
                <button
                  type="submit"
                  disabled={addLoading}
                  className="btn-primary text-xs !py-2 justify-center"
                >
                  {addLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Plus className="w-3 h-3" />}
                </button>
              </div>
            </form>
          )}

          {/* Accounts list */}
          {riotAccounts.length === 0 ? (
            <div className="text-center py-8 text-text-muted">
              <Shield className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm">Nenhuma conta vinculada</p>
              <p className="text-xs mt-1">Adicione seu Riot ID para personalizar o dashboard</p>
            </div>
          ) : (
            <div className="space-y-2">
              {riotAccounts.map((account) => (
                <div
                  key={account.id}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                    account.is_primary
                      ? "bg-gold/5 border-gold/20"
                      : "bg-card border-border"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {account.is_primary && <Star className="w-4 h-4 text-gold fill-gold" />}
                    <div>
                      <p className="text-sm font-bold">
                        {account.game_name}
                        <span className="text-text-muted font-normal">#{account.tag_line}</span>
                      </p>
                      <p className="text-[10px] text-text-muted">{account.region}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!account.is_primary && (
                      <button
                        onClick={() => setPrimaryAccount(account.id)}
                        className="text-[10px] text-text-muted hover:text-gold transition-colors"
                        title="Definir como principal"
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(account.id)}
                      disabled={deleting === account.id}
                      className="text-text-muted hover:text-red transition-colors"
                      title="Remover"
                    >
                      {deleting === account.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Logout */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-red/70 hover:text-red transition-colors mx-auto"
        >
          <LogOut className="w-4 h-4" /> Sair da conta
        </motion.button>
      </main>
    </div>
  );
}
