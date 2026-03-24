"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, ArrowLeft, Shield, Swords, Crosshair, Heart,
  Trees, ChevronRight, Trophy, TrendingUp, Ban,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ROLES, getChampionsByRole, getTierColor, type Role } from "@/lib/champion-data";

const roleIcons: Record<string, React.ReactNode> = {
  Top: <Shield className="w-4 h-4" />,
  Jungle: <Trees className="w-4 h-4" />,
  Mid: <Crosshair className="w-4 h-4" />,
  ADC: <Swords className="w-4 h-4" />,
  Support: <Heart className="w-4 h-4" />,
};

export default function ChampionsPage() {
  const [activeRole, setActiveRole] = useState<Role>("Top");
  const champions = getChampionsByRole(activeRole);

  return (
    <div className="min-h-screen bg-background bg-grid">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-primary)]/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-gold" />
            <span className="font-bold text-sm">LoL Coach AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-xs text-text-secondary hover:text-foreground flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" /> Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Page title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-black mb-1 uppercase tracking-wider">
            Tier <span className="text-red">List</span>
          </h1>
          <p className="text-xs sm:text-sm text-text-muted">
            Rankings atualizados com win rate, pick rate e ban rate por lane
          </p>
        </motion.div>

        {/* Role tabs */}
        <div className="flex gap-1.5 sm:gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          {ROLES.map((role) => (
            <button
              key={role}
              onClick={() => setActiveRole(role)}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-sm text-xs sm:text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap flex-shrink-0 ${
                activeRole === role
                  ? "bg-red/20 text-red border border-red/50"
                  : "bg-card border border-border text-text-secondary hover:text-foreground hover:border-red/30"
              }`}
            >
              {roleIcons[role]} {role}
            </button>
          ))}
        </div>

        {/* Champion list */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRole}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            {/* Table headers (desktop) */}
            <div className="hidden sm:grid grid-cols-12 gap-3 px-4 py-2 text-[10px] font-bold text-text-muted uppercase tracking-wider">
              <div className="col-span-1">#</div>
              <div className="col-span-3">Campeão</div>
              <div className="col-span-1 text-center">Tier</div>
              <div className="col-span-2 text-center flex items-center justify-center gap-1"><Trophy className="w-3 h-3" /> Win Rate</div>
              <div className="col-span-2 text-center flex items-center justify-center gap-1"><TrendingUp className="w-3 h-3" /> Pick</div>
              <div className="col-span-2 text-center flex items-center justify-center gap-1"><Ban className="w-3 h-3" /> Ban</div>
              <div className="col-span-1"></div>
            </div>

            {champions.map((champ, index) => (
              <Link key={champ.id} href={`/champions/${champ.id}`}>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass-card p-3 sm:p-4 hover:border-red/30 transition-all cursor-pointer group rounded-sm"
                >
                  {/* Mobile layout */}
                  <div className="sm:hidden flex items-center gap-3">
                    <span className="text-sm font-black text-text-muted w-6">{index + 1}</span>
                    <div className="w-10 h-10 rounded-sm overflow-hidden bg-card border border-border flex-shrink-0">
                      <Image src={champ.imageUrl} alt={champ.name} width={40} height={40} className="w-full h-full object-cover" unoptimized />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{champ.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${getTierColor(champ.tier)}`}>
                          {champ.tier}
                        </span>
                        <span className="text-[10px] text-green font-semibold">{champ.winRate}%</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-gold transition-colors flex-shrink-0" />
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden sm:grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-1">
                      <span className="text-lg font-black text-text-muted">{index + 1}</span>
                    </div>
                    <div className="col-span-3 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-sm overflow-hidden bg-card border border-border flex-shrink-0">
                        <Image src={champ.imageUrl} alt={champ.name} width={40} height={40} className="w-full h-full object-cover" unoptimized />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{champ.name}</p>
                        <p className="text-[10px] text-text-muted">{champ.difficulty}</p>
                      </div>
                    </div>
                    <div className="col-span-1 text-center">
                      <span className={`text-xs font-bold px-2 py-1 rounded border ${getTierColor(champ.tier)}`}>
                        {champ.tier}
                      </span>
                    </div>
                    <div className="col-span-2 text-center">
                      <span className={`text-sm font-bold ${champ.winRate >= 52 ? "text-green" : champ.winRate >= 50 ? "text-gold" : "text-red"}`}>
                        {champ.winRate}%
                      </span>
                    </div>
                    <div className="col-span-2 text-center">
                      <span className="text-sm text-text-secondary">{champ.pickRate}%</span>
                    </div>
                    <div className="col-span-2 text-center">
                      <span className="text-sm text-text-secondary">{champ.banRate}%</span>
                    </div>
                    <div className="col-span-1 text-right">
                      <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-red transition-colors inline" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
