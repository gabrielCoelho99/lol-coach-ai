"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, Zap, X, MessageSquare } from "lucide-react";
import Link from "next/link";

const WHATSAPP_LINK =
  "https://wa.me/5598991625272?text=Ol%C3%A1!%20Quero%20assinar%20o%20plano%20Pro%20do%20LoL%20Coach%20AI%20%F0%9F%8E%AE";

const plans = [
  {
    name: "Free",
    price: "R$0",
    period: "para sempre",
    description: "Comece a melhorar agora mesmo",
    icon: Zap,
    color: "border-border",
    buttonClass: "btn-secondary",
    buttonText: "Começar Grátis",
    href: "/register",
    features: [
      { text: "3 análises de partida por mês", included: true },
      { text: "5 mensagens no chat coach por dia", included: true },
      { text: "1 conta Riot vinculada", included: true },
      { text: "Tier List básica de campeões", included: true },
      { text: "Build popular por campeão", included: true },
      { text: "Jungle pathing (3 campeões)", included: true },
      { text: "Builds alternativas + IA", included: false },
      { text: "Análise IA avançada (Gemini)", included: false },
      { text: "Plano de Subida + Missões", included: false },
      { text: "Prep Mode pré-partida", included: false },
    ],
  },
  {
    name: "Pro",
    price: "R$19,90",
    period: "/mês",
    description: "Para quem quer subir de elo sério",
    icon: Sparkles,
    color: "border-gold/50",
    popular: true,
    buttonClass: "btn-primary",
    buttonText: "Assinar Pro",
    href: WHATSAPP_LINK,
    external: true,
    features: [
      { text: "Análises ilimitadas", included: true },
      { text: "Chat coach ilimitado", included: true },
      { text: "3 contas Riot vinculadas", included: true },
      { text: "Tier List + IA counters", included: true },
      { text: "Builds alternativas + IA tradeoffs", included: true },
      { text: "Jungle pathing completo + IA", included: true },
      { text: "Análise IA avançada (Gemini)", included: true },
      { text: "Plano de Subida + Missões diárias", included: true },
      { text: "Prep Mode pré-partida", included: true },
      { text: "Diagnóstico semanal IA", included: true },
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-16 sm:py-24 px-4 sm:px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-gold uppercase mb-3 sm:mb-4 block">
            Planos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-3 sm:mb-4">
            Escolha seu{" "}
            <span className="gradient-text">plano de treino</span>
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary max-w-xl mx-auto">
            Sempre com tier gratuito. Sem compromisso, cancele quando quiser.
          </p>
        </motion.div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className={`relative glass-card p-5 sm:p-7 flex flex-col border ${plan.color} ${
                plan.popular ? "glow-gold" : ""
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-gold to-gold-dark rounded-full text-[10px] font-bold tracking-wider uppercase text-[var(--bg-primary)]">
                  Mais Popular
                </div>
              )}

              {/* Icon */}
              <plan.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold mb-3 sm:mb-4" />

              {/* Plan name */}
              <h3 className="text-lg sm:text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-xs sm:text-sm text-text-muted mb-3 sm:mb-4">
                {plan.description}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-5 sm:mb-6">
                <span className="text-3xl sm:text-4xl font-black">{plan.price}</span>
                <span className="text-xs sm:text-sm text-text-muted">{plan.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8 flex-1">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2 sm:gap-3">
                    {feature.included ? (
                      <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green mt-0.5 flex-shrink-0" />
                    ) : (
                      <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-text-muted/30 mt-0.5 flex-shrink-0" />
                    )}
                    <span
                      className={`text-[11px] sm:text-sm ${
                        feature.included
                          ? "text-text-secondary"
                          : "text-text-muted/50 line-through"
                      }`}
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {plan.external ? (
                <a
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${plan.buttonClass} w-full justify-center flex items-center gap-2 text-sm`}
                >
                  <MessageSquare className="w-4 h-4" />
                  {plan.buttonText}
                </a>
              ) : (
                <Link
                  href={plan.href}
                  className={`${plan.buttonClass} w-full justify-center text-sm`}
                >
                  {plan.buttonText}
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        <p className="text-[10px] sm:text-xs text-text-muted text-center mt-6 sm:mt-8 max-w-md mx-auto px-2">
          O pagamento do plano Pro é feito via WhatsApp. Após confirmação, seu
          acesso é liberado em até 24 horas.
        </p>
      </div>
    </section>
  );
}
