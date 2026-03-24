"use client";

import { use } from "react";
import { motion } from "framer-motion";
import {
  Zap, ArrowLeft, Swords, Star, AlertTriangle,
  ChevronRight, Map, Lightbulb, Crown,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getChampionById, getTierColor } from "@/lib/champion-data";

export default function ChampionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const champion = getChampionById(id);

  if (!champion) {
    return (
      <div className="min-h-screen bg-background bg-grid flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-bold mb-2">Campeão não encontrado</p>
          <Link href="/champions" className="text-red text-sm hover:underline font-bold uppercase tracking-wider">
            ← Voltar para Tier List
          </Link>
        </div>
      </div>
    );
  }

  const build = champion.builds.popular;
  const altBuild = champion.builds.alternative;

  return (
    <div className="min-h-screen bg-background bg-grid">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-primary)]/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-gold" />
            <span className="font-bold text-sm">LoL Coach AI</span>
          </Link>
          <Link href="/champions" className="text-xs text-text-secondary hover:text-foreground flex items-center gap-1">
            <ArrowLeft className="w-3 h-3" /> Tier List
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        {/* Champion Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-5 sm:p-6 rounded-sm border-border hover:border-red/20 transition-colors"
        >
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-sm overflow-hidden bg-card border border-border flex-shrink-0">
              <Image src={champion.imageUrl} alt={champion.name} width={80} height={80} className="w-full h-full object-cover" unoptimized />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-xl sm:text-2xl font-black uppercase tracking-wider">{champion.name}</h1>
                <span className={`text-xs font-bold px-2 py-0.5 rounded border ${getTierColor(champion.tier)}`}>
                  {champion.tier}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-text-muted">
                {champion.roles.join(", ")} • {champion.difficulty}
              </p>
              <div className="flex items-center gap-4 sm:gap-6 mt-2">
                <div>
                  <p className="text-[10px] text-text-muted uppercase">Win Rate</p>
                  <p className={`text-sm font-bold ${champion.winRate >= 52 ? "text-green" : "text-gold"}`}>{champion.winRate}%</p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted uppercase">Pick Rate</p>
                  <p className="text-sm font-bold text-text-secondary">{champion.pickRate}%</p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted uppercase">Ban Rate</p>
                  <p className="text-sm font-bold text-text-secondary">{champion.banRate}%</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Popular Build */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-5 rounded-sm"
          >
            <h2 className="text-sm font-bold flex items-center gap-2 mb-4 uppercase tracking-wider">
              <Crown className="w-4 h-4 text-gold" /> Build Popular
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Itens</p>
                <div className="flex flex-wrap gap-1.5">
                  {build.items.map((item, i) => (
                    <span key={i} className="text-[11px] bg-card border border-border rounded-sm px-2.5 py-1.5 font-bold uppercase tracking-wider">
                      {i > 0 && <span className="text-text-muted mr-1">→</span>}{item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Runas</p>
                <div className="bg-card border border-border rounded-sm p-3">
                  <p className="text-xs font-bold text-gold mb-1 uppercase tracking-wider">{build.runes.primary}</p>
                  <div className="flex flex-wrap gap-1">
                    {build.runes.keystones.map((k, i) => (
                      <span key={i} className="text-[10px] bg-secondary rounded-sm px-2 py-0.5 border border-border font-bold">
                        {k}
                      </span>
                    ))}
                  </div>
                  <p className="text-[10px] text-text-muted mt-2">Secundária: {build.runes.secondary}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Skills</p>
                  <p className="text-xs font-bold">{build.skills}</p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Summoners</p>
                  <p className="text-xs font-bold">{build.summoners.join(" + ")}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Alternative Build OR Counters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="space-y-4 sm:space-y-6"
          >
            {altBuild && (
              <div className="glass-card p-5 rounded-sm">
                <h2 className="text-sm font-bold flex items-center gap-2 mb-3 uppercase tracking-wider">
                  <Swords className="w-4 h-4 text-red" /> Build Alternativa
                  <span className="text-[9px] bg-red/20 text-red border border-red/30 px-2 py-0.5 rounded-sm font-black ml-auto">PRO</span>
                </h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1.5">Itens</p>
                    <div className="flex flex-wrap gap-1.5">
                      {altBuild.items.map((item, i) => (
                        <span key={i} className="text-[10px] bg-card border border-border rounded-sm px-2 py-1 font-bold uppercase tracking-wider">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] text-text-muted">
                    Summoners: {altBuild.summoners.join(" + ")} • Skills: {altBuild.skills}
                  </p>
                </div>
              </div>
            )}

            <div className="glass-card p-5 rounded-sm">
              <h2 className="text-sm font-bold flex items-center gap-2 mb-3 uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-red" /> Counters
              </h2>
              <div className="flex flex-wrap gap-2">
                {champion.counters.map((c) => (
                  <span key={c} className="text-xs bg-red/10 text-red border border-red/20 rounded-sm px-3 py-1.5 font-bold uppercase tracking-wider">
                    {c}
                  </span>
                ))}
              </div>
              <h3 className="text-sm font-bold flex items-center gap-2 mt-4 mb-2 uppercase tracking-wider">
                <Star className="w-4 h-4 text-green" /> Sinergias
              </h3>
              <div className="flex flex-wrap gap-2">
                {champion.synergies.map((s) => (
                  <span key={s} className="text-xs bg-green/10 text-green border border-green/20 rounded-sm px-3 py-1.5 font-bold uppercase tracking-wider">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Jungle Pathing */}
        {champion.junglePath && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-5 rounded-sm"
          >
            <h2 className="text-sm font-bold flex items-center gap-2 mb-4 uppercase tracking-wider">
              <Map className="w-4 h-4 text-gold" /> Jungle Pathing
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Rota do 1° Clear</p>
                <div className="flex flex-wrap gap-1.5 items-center">
                  {champion.junglePath.route.map((camp, i) => (
                    <span key={i} className="flex items-center gap-1">
                      <span className="text-xs bg-card border border-border rounded-sm px-2.5 py-1.5 font-bold uppercase tracking-wider">
                        {camp}
                      </span>
                      {i < champion.junglePath!.route.length - 1 && (
                        <ChevronRight className="w-3 h-3 text-text-muted" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Estratégia</p>
                  <p className="text-xs text-text-secondary">{champion.junglePath.firstClear}</p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Timing</p>
                  <p className="text-xs font-bold text-gold">{champion.junglePath.timing}</p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Prioridade de Gank</p>
                  <p className="text-xs text-text-secondary">{champion.junglePath.gankPriority}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card p-5 rounded-sm"
        >
          <h2 className="text-sm font-bold flex items-center gap-2 mb-3 uppercase tracking-wider">
            <Lightbulb className="w-4 h-4 text-red" /> Dicas para Low Elo
          </h2>
          <ul className="space-y-2">
            {champion.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-gold text-xs font-bold mt-0.5">{i + 1}.</span>
                <span className="text-xs sm:text-sm text-text-secondary">{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </main>
    </div>
  );
}
