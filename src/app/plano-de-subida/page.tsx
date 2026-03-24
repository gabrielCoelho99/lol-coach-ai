"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, ArrowLeft, Target, Trophy, Crown, Star,
  CheckCircle2, Circle, Flame, Shield, Swords,
  Brain, ChevronRight, Lock, TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

// Demo data — in production, this would come from AI analysis of real matches
const DEMO_DIAGNOSIS = {
  weaknesses: [
    { id: 1, title: "Mortes antes dos 14 min", description: "Média de 3.2 mortes na laning phase — 40% acima do ideal para seu elo.", severity: "high" as const },
    { id: 2, title: "CS/min cai pós-lane", description: "Seu CS/min cai de 6.8 para 4.1 após laning phase. Falta rotar para side lanes.", severity: "medium" as const },
    { id: 3, title: "Vision Score baixo", description: "Média de 0.6 wards/min — abaixo do ideal (1.0+). Compre Control Wards.", severity: "medium" as const },
  ],
  strengths: [
    "Bom KDA em partidas com menos de 4 mortes",
    "Participa de 65%+ dos abates do time",
    "Consistente na escolha de campeões (pool focado)",
  ],
};

const DEMO_MISSIONS = [
  { id: 1, text: "Morra no máximo 3 vezes em uma partida", difficulty: "easy" as const, xp: 25, completed: true },
  { id: 2, text: "Coloque pelo menos 1 Control Ward por partida", difficulty: "easy" as const, xp: 30, completed: false },
  { id: 3, text: "Tenha 7+ CS/min em uma partida ranqueada", difficulty: "medium" as const, xp: 50, completed: false },
  { id: 4, text: "Participe de 2+ objetivos (Drake/Herald/Baron)", difficulty: "medium" as const, xp: 40, completed: false },
  { id: 5, text: "Ganhe 2 partidas seguidas sem morrer mais que o ADC inimigo", difficulty: "hard" as const, xp: 100, completed: false },
];

const COACH_LEVEL = {
  current: 12,
  title: "Prata Coach",
  xpCurrent: 340,
  xpNext: 500,
  nextTitle: "Ouro Coach",
};

const difficultyConfig = {
  easy: { label: "Fácil", color: "text-green", bg: "bg-green/10 border-green/20", icon: Circle },
  medium: { label: "Médio", color: "text-gold", bg: "bg-gold/10 border-gold/20", icon: Target },
  hard: { label: "Difícil", color: "text-red", bg: "bg-red/10 border-red/20", icon: Flame },
};

const severityColor = {
  high: "border-red/30 bg-red/5",
  medium: "border-orange/30 bg-orange/5",
  low: "border-border bg-card",
};

export default function PlanoDeSubidaPage() {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState<"missions" | "diagnosis" | "prep">("missions");
  const isPro = profile?.plan === "pro";

  // Simulated state
  const [missions, setMissions] = useState(DEMO_MISSIONS);
  const completedCount = missions.filter((m) => m.completed).length;
  const totalXp = missions.filter((m) => m.completed).reduce((sum, m) => sum + m.xp, 0);
  const xpProgress = ((COACH_LEVEL.xpCurrent + totalXp) / COACH_LEVEL.xpNext) * 100;

  const toggleMission = (id: number) => {
    setMissions((prev) =>
      prev.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m))
    );
  };

  return (
    <div className="min-h-screen bg-background bg-grid">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-primary)]/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-red" />
            <span className="font-bold text-sm uppercase tracking-wider">LoL Coach AI</span>
          </Link>
          <Link href="/dashboard" className="text-xs text-text-secondary hover:text-foreground flex items-center gap-1">
            <ArrowLeft className="w-3 h-3" /> Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-5 sm:p-6 border-red/20 relative overflow-hidden rounded-sm"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-red/5 rounded-full blur-[60px]" />
          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-black flex items-center gap-2 uppercase tracking-wider">
                  <TrendingUp className="w-6 h-6 text-red" />
                  <span className="text-white">Plano de <span className="text-red">Subida</span></span>
                </h1>
                <p className="text-xs sm:text-sm text-text-muted mt-1">
                  Seu caminho personalizado para subir de elo
                </p>
              </div>

              {/* XP Bar */}
              <div className="flex-shrink-0 sm:text-right">
                <div className="flex items-center gap-2 mb-1">
                  <Crown className="w-4 h-4 text-red" />
                  <span className="text-sm font-black uppercase tracking-wider">{COACH_LEVEL.title}</span>
                  <span className="text-xs text-text-muted">Nv. {COACH_LEVEL.current}</span>
                </div>
                <div className="w-48 sm:w-56 h-2.5 bg-card rounded-full overflow-hidden border border-border">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(xpProgress, 100)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-red to-red/70 rounded-none relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/20 z-10" style={{ backgroundImage: 'linear-gradient(45deg, transparent 25%, rgba(255,255,255,.15) 25%, rgba(255,255,255,.15) 50%, transparent 50%, transparent 75%, rgba(255,255,255,.15) 75%, rgba(255,255,255,.15) 100%)', backgroundSize: '1rem 1rem' }} />
                  </motion.div>
                </div>
                <p className="text-[10px] text-text-muted mt-0.5">
                  {COACH_LEVEL.xpCurrent + totalXp}/{COACH_LEVEL.xpNext} XP → {COACH_LEVEL.nextTitle}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {!isPro && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red/5 border border-red/20 rounded-sm p-4 flex items-center gap-3"
          >
            <Lock className="w-5 h-5 text-red flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-bold">Feature exclusiva do plano Pro</p>
              <p className="text-[10px] text-text-muted">Abaixo é uma demonstração. Assine Pro para dados reais das suas partidas.</p>
            </div>
            <Link href="/#pricing" className="btn-primary text-xs !py-1.5 !px-3 flex-shrink-0">
              Ver Planos
            </Link>
          </motion.div>
        )}

        {/* Tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          {[
            { id: "missions" as const, label: "Missões", icon: Target },
            { id: "diagnosis" as const, label: "Diagnóstico", icon: Brain },
            { id: "prep" as const, label: "Prep Mode", icon: Shield },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap flex-shrink-0 ${
                activeTab === tab.id
                  ? "bg-red/20 text-red border border-red/50"
                  : "bg-card border border-border text-text-secondary hover:text-foreground hover:border-red/30"
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "missions" && (
            <motion.div
              key="missions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3"
            >
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="glass-card p-3 text-center rounded-sm">
                  <p className="text-lg sm:text-xl font-black text-red">{completedCount}/{missions.length}</p>
                  <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1">Completas</p>
                </div>
                <div className="glass-card p-3 text-center rounded-sm">
                  <p className="text-lg sm:text-xl font-black text-red">+{totalXp}</p>
                  <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1">XP Ganho</p>
                </div>
                <div className="glass-card p-3 text-center rounded-sm">
                  <p className="text-lg sm:text-xl font-black text-green">🔥 3</p>
                  <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1">Dia Streak</p>
                </div>
              </div>

              {/* Missions list */}
              {missions.map((mission) => {
                const config = difficultyConfig[mission.difficulty];
                return (
                  <motion.div
                    key={mission.id}
                    layout
                    className={`glass-card p-4 flex items-start gap-3 cursor-pointer transition-all rounded-sm hover:border-red/30 ${
                      mission.completed ? "opacity-60" : ""
                    }`}
                    onClick={() => toggleMission(mission.id)}
                  >
                    {mission.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green mt-0.5 flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-text-muted mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${mission.completed ? "line-through text-text-muted" : ""}`}>
                        {mission.text}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm border uppercase tracking-wider ${config.bg} ${config.color}`}>
                          {config.label}
                        </span>
                        <span className="text-[10px] text-red font-bold">+{mission.xp} XP</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {activeTab === "diagnosis" && (
            <motion.div
              key="diagnosis"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Weekly weaknesses */}
              <div className="glass-card p-5 rounded-sm">
                <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 mb-4">
                  <Flame className="w-4 h-4 text-red" /> Pontos a Melhorar
                  <span className="text-[9px] bg-card text-text-muted px-2 py-0.5 rounded-sm ml-auto">Últimas 20 partidas</span>
                </h2>
                <div className="space-y-3">
                  {DEMO_DIAGNOSIS.weaknesses.map((w) => (
                    <div key={w.id} className={`p-3 rounded-sm border ${severityColor[w.severity]}`}>
                      <p className="text-sm font-bold mb-0.5">{w.title}</p>
                      <p className="text-xs text-text-secondary">{w.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths */}
              <div className="glass-card p-5 rounded-sm mt-4">
                <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 mb-3">
                  <Star className="w-4 h-4 text-green" /> Seus Pontos Fortes
                </h2>
                <ul className="space-y-2">
                  {DEMO_DIAGNOSIS.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Trophy className="w-3.5 h-3.5 text-green mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-text-secondary">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === "prep" && (
            <motion.div
              key="prep"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="glass-card p-5 sm:p-6 border-red/20 rounded-sm">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-sm bg-gradient-to-br from-red/20 to-card flex items-center justify-center mx-auto mb-3 border border-red/30">
                    <Shield className="w-8 h-8 text-red" />
                  </div>
                  <h2 className="text-lg font-black uppercase tracking-wider">Prep Mode</h2>
                  <p className="text-xs text-text-muted mt-1">Revise antes de iniciar sua próxima partida</p>
                </div>

                <div className="space-y-4">
                  {/* Today's missions reminder */}
                  <div className="bg-card border border-border rounded-sm p-4">
                    <p className="text-[10px] text-text-muted uppercase tracking-wider mb-2 font-black">🎯 Suas missões de hoje</p>
                    {missions.filter((m) => !m.completed).slice(0, 3).map((m) => (
                      <p key={m.id} className="text-xs text-text-secondary flex items-center gap-2 mb-1 font-medium">
                        <ChevronRight className="w-3 h-3 text-red" /> {m.text}
                      </p>
                    ))}
                  </div>

                  {/* Last mistakes */}
                  <div className="bg-card border border-border rounded-sm p-4">
                    <p className="text-[10px] text-text-muted uppercase tracking-wider mb-2 font-black">⚠️ Lembre-se de evitar</p>
                    <p className="text-xs text-text-secondary flex items-center gap-2 mb-1 font-medium">
                      <ChevronRight className="w-3 h-3 text-red" /> Morrer antes dos 14 min (sua maior fraqueza)
                    </p>
                    <p className="text-xs text-text-secondary flex items-center gap-2 mb-1 font-medium">
                      <ChevronRight className="w-3 h-3 text-red" /> Farmar mais após laning phase (side lanes)
                    </p>
                    <p className="text-xs text-text-secondary flex items-center gap-2">
                      <ChevronRight className="w-3 h-3 text-red" /> Comprar Control Ward no início
                    </p>
                  </div>

                  {/* Quick tip */}
                  <div className="bg-red/5 border border-red/20 rounded-sm p-4">
                    <p className="text-[10px] text-red uppercase tracking-wider mb-1 font-black">💡 Dica do Coach</p>
                    <p className="text-xs text-text-secondary font-medium">
                      Antes de cada trade, verifique o mapa. Se 2+ inimigos estiverem faltando,
                      não force trades — jogue safe e farme. Isso sozinho reduz 50% das mortes em lane.
                    </p>
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  className="btn-primary w-full justify-center mt-6 text-sm uppercase tracking-wider font-black rounded-sm"
                >
                  <Swords className="w-4 h-4" /> Estou Pronto — Ir para Dashboard
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
