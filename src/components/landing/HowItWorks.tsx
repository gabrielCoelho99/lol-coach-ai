"use client";

import { motion } from "framer-motion";
import { Search, Brain, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Conecte sua Conta",
    description:
      "Insira seu Riot ID e Tag. Puxamos seus dados direto da API oficial — sem instalar nada.",
    color: "text-blue",
    bg: "bg-blue/10 border-blue/20",
  },
  {
    number: "02",
    icon: Brain,
    title: "IA Analisa suas Partidas",
    description:
      "Nossa IA examina CS, vision, builds, mortes, objetivos e gera um relatório detalhado com explicações.",
    color: "text-purple-light",
    bg: "bg-purple/10 border-purple/20",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Melhore e Suba de Elo",
    description:
      "Siga o plano personalizado, complete desafios e acompanhe sua evolução semana a semana.",
    color: "text-gold",
    bg: "bg-gold/10 border-gold/20",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-gold uppercase mb-3 sm:mb-4 block">
            Como Funciona
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-3 sm:mb-4">
            3 passos para{" "}
            <span className="gradient-text">jogar melhor</span>
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-xl mx-auto">
            Sem downloads, sem riscos. Tudo direto no navegador.
          </p>
        </motion.div>

        {/* Steps — Mobile: Cards | Desktop: Timeline */}
        <div className="space-y-4 sm:space-y-0 sm:relative">
          {/* Connection line (desktop only) */}
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-border via-gold/30 to-border" />

          <div className="sm:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Mobile Card */}
                <div className="sm:hidden">
                  <div className={`glass-card p-5 border ${step.bg}`}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-card border border-border-glow flex items-center justify-center flex-shrink-0 glow-gold">
                        <step.icon className={`w-5 h-5 ${step.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className={`text-3xl font-black ${step.color} opacity-20 leading-none`}>
                          {step.number}
                        </span>
                        <h3 className="text-lg font-bold mt-1 mb-1.5">
                          {step.title}
                        </h3>
                        <p className="text-xs text-text-secondary leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Timeline */}
                <div
                  className={`hidden sm:flex items-center gap-8 ${
                    index % 2 !== 0 ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className={`flex-1 ${index % 2 !== 0 ? "text-right" : ""}`}>
                    <span className={`text-5xl font-black ${step.color} opacity-20`}>
                      {step.number}
                    </span>
                    <h3 className="text-2xl font-bold mt-2 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-card border border-border-glow flex items-center justify-center glow-gold">
                      <step.icon className={`w-7 h-7 ${step.color}`} />
                    </div>
                  </div>
                  <div className="flex-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
