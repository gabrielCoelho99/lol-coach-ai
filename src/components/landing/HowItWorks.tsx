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
    color: "text-zinc-400",
    bg: "bg-card border-border",
  },
  {
    number: "02",
    icon: Brain,
    title: "IA Analisa suas Partidas",
    description:
      "Nossa IA examina CS, vision, builds, mortes, objetivos e gera um relatório detalhado com explicações.",
    color: "text-red-light",
    bg: "bg-card border-border",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Melhore e Suba de Elo",
    description:
      "Siga o plano personalizado, complete desafios e acompanhe sua evolução semana a semana.",
    color: "text-gold",
    bg: "bg-card border-border",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-24 px-4 sm:px-6 w-full">
      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-red-light uppercase mb-4 block">
            Protocolo de Treino
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-2 mb-4 tracking-tight uppercase leading-tight">
            3 PASSOS PARA O <span className="text-red">HIGH ELO</span>
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-xl mx-auto font-medium">
            Sem downloads, sem riscos. Tudo direto no navegador via API Riot.
          </p>
        </motion.div>

        {/* Steps — Mobile: Cards | Desktop: Timeline */}
        <div className="space-y-4 sm:space-y-0 sm:relative">
          {/* Connection line (desktop only) */}
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-red/20 to-transparent" />

          <div className="sm:space-y-16">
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
                  <div className={`p-6 border border-[var(--border-color)] bg-card`}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-zinc-900 border border-[var(--border-color)] flex items-center justify-center flex-shrink-0">
                        <step.icon className={`w-5 h-5 ${step.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className={`text-[10px] font-bold tracking-widest ${step.color} opacity-50 mb-2 block`}>
                          PASSO {step.number}
                        </span>
                        <h3 className="text-lg font-black uppercase tracking-wide mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm text-text-secondary leading-relaxed font-medium">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Timeline */}
                <div
                  className={`hidden sm:flex items-center gap-12 ${
                    index % 2 !== 0 ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className={`flex-1 ${index % 2 !== 0 ? "text-right" : ""}`}>
                    <span className={`text-xs font-bold tracking-[0.2em] ${step.color} opacity-50 block mb-3`}>
                      PASSO {step.number}
                    </span>
                    <h3 className="text-2xl font-black uppercase tracking-tight mb-2 sm:mb-3">
                      {step.title}
                    </h3>
                    <p className="text-base text-text-secondary leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </div>
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 bg-card border border-[var(--border-color)] group-hover:border-red-light transition-colors flex items-center justify-center shadow-[0_0_15px_rgba(255,70,85,0.1)]">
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
