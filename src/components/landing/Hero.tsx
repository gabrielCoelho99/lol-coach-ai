"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, TrendingUp, Brain } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-grid">
      {/* Background Ambience */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-red/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-64 md:w-96 h-64 md:h-96 bg-red/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-64 md:w-[600px] h-64 md:h-[600px] bg-red/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-16 text-center z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-sm border border-red/20 bg-card/80 mb-6 sm:mb-8 shadow-[0_0_15px_rgba(255,70,85,0.1)]"
        >
          <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-light" />
          <span className="text-[10px] sm:text-xs font-bold text-text-primary tracking-wide uppercase">
            Aprovado pela Riot Games API
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-black leading-[1.05] mb-6 sm:mb-8 tracking-tighter"
        >
          SEU COACH PESSOAL
          <br />
          <span className="gradient-text">DE LEAGUE OF LEGENDS</span>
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
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 max-w-4xl mx-auto px-2"
        >
          {[
            {
              icon: Brain,
              label: "Análise Reversa",
              value: "IA Diagnóstica",
              color: "text-red-light",
            },
            {
              icon: Shield,
              label: "Zero Risco",
              value: "API Oficial",
              color: "text-text-primary",
            },
            {
              icon: TrendingUp,
              label: "Focado em Elo",
              value: "Plano de Subida",
              color: "text-gold",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-card p-4 sm:p-6 flex flex-col items-center gap-1 sm:gap-2 border-t-2 border-t-[var(--border-color)] hover:border-t-red transition-colors"
            >
              <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color} mb-1`} />
              <span className="text-sm sm:text-base md:text-lg font-black tracking-wide uppercase">{stat.value}</span>
              <span className="text-[10px] sm:text-[11px] font-medium text-text-muted uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
