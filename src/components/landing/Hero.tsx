"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, TrendingUp, Brain } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-grid">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-64 md:w-96 h-64 md:h-96 bg-purple/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-64 md:w-96 h-64 md:h-96 bg-gold/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 sm:pt-24 pb-12 sm:pb-16 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-card/50 mb-6 sm:mb-8"
        >
          <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green" />
          <span className="text-[10px] sm:text-xs font-medium text-text-secondary">
            100% Seguro — Aprovado pela Riot Games API
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black leading-[1.1] mb-4 sm:mb-6 tracking-tight"
        >
          Seu Coach Pessoal
          <br />
          <span className="gradient-text">de League of Legends</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm sm:text-base md:text-lg lg:text-xl text-text-secondary max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2"
        >
          IA que analisa suas partidas e te ensina{" "}
          <span className="text-foreground font-semibold">por que</span> você
          errou — não apenas mostra números. Como ter um coach de verdade,
          grátis.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16 px-4 sm:px-0"
        >
          <Link
            href="/register"
            className="btn-primary text-sm sm:text-base w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 justify-center"
          >
            Analisar Minhas Partidas
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#how-it-works"
            className="btn-secondary text-sm sm:text-base w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 justify-center"
          >
            Ver Como Funciona
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-3 gap-3 sm:gap-6 max-w-3xl mx-auto px-2"
        >
          {[
            {
              icon: Brain,
              label: "Análise por IA",
              value: "Gemini AI",
              color: "text-purple-light",
            },
            {
              icon: Shield,
              label: "Zero Risco de Ban",
              value: "API Oficial",
              color: "text-green",
            },
            {
              icon: TrendingUp,
              label: "Focado em",
              value: "Low Elo → Climb",
              color: "text-gold",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-card p-3 sm:p-5 flex flex-col items-center gap-1 sm:gap-2"
            >
              <stat.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.color}`} />
              <span className="text-xs sm:text-lg font-bold text-center">{stat.value}</span>
              <span className="text-[9px] sm:text-xs text-text-muted text-center">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
