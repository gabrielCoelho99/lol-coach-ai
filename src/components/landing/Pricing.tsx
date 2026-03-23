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
    color: "border-[var(--border-color)]",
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
    color: "border-red",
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
    <section id="pricing" className="relative py-16 sm:py-24 px-4 sm:px-6 w-full">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-red-light uppercase mb-4 block">
            Planos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-2 mb-4 tracking-tight uppercase leading-tight">
            ESCOLHA SEU <span className="text-red">ARSENAL</span>
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-xl mx-auto font-medium">
            Sempre com tier gratuito. Sem compromisso, cancele quando quiser.
          </p>
        </motion.div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className={`relative bg-card p-6 sm:p-8 flex flex-col border ${plan.color} ${
                plan.popular ? "shadow-[0_0_30px_rgba(255,70,85,0.15)] mt-4 md:mt-0" : ""
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-red text-white text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase">
                  Obrigatório para Ranked
                </div>
              )}

              {/* Icon */}
              <plan.icon className={`w-6 h-6 sm:w-8 sm:h-8 mb-4 sm:mb-6 ${plan.popular ? 'text-red' : 'text-zinc-500'}`} />

              {/* Plan name */}
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-wide mb-2">{plan.name}</h3>
              <p className="text-sm text-text-secondary font-medium mb-4 sm:mb-6">
                {plan.description}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-6 sm:mb-8">
                <span className="text-4xl sm:text-5xl font-black">{plan.price}</span>
                <span className="text-sm text-text-secondary font-medium">{plan.period}</span>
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
