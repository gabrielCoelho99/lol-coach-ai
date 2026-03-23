"use client";

import { motion } from "framer-motion";
import {
  BarChart3, MessageSquare, Target, Trophy, Map, Layers,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Análise Profunda",
    description:
      "CS/min, vision score, KDA e objetivos. A IA disseca cada erro seu.",
    color: "text-red-light",
    tag: "Post-Game Review",
  },
  {
    icon: MessageSquare,
    title: "Chat com Coach IA",
    description:
      "Matchups, macro e micro em tempo real com dados do patch atual.",
    color: "text-zinc-300",
    tag: "IA Conversacional",
  },
  {
    icon: Layers,
    title: "Tier List & Builds",
    description:
      "Rankings por lane e builds alternativas testadas. Pura performance.",
    color: "text-gold",
    tag: "Meta Info",
  },
  {
    icon: Map,
    title: "Jungle Pathing",
    description:
      "Rotas otimizadas com timing de cada acampamento e prioridade de gank.",
    color: "text-zinc-400",
    tag: "Guides",
  },
  {
    icon: Target,
    title: "Plano de Subida",
    description:
      "Missões diárias e checklist pré-partida gerados pela IA para você.",
    color: "text-red",
    tag: "Exclusivo PRO",
  },
  {
    icon: Trophy,
    title: "Tracking Brutal",
    description:
      "Gráficos frios e diretos da sua evolução. O nível sobe quando você melhora.",
    color: "text-gold-dark",
    tag: "Stats",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  return (
    <section id="features" className="relative py-16 sm:py-24 px-4 sm:px-6 w-full">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-red-light uppercase mb-4 block">
            Arsenal Competitivo
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-2 mb-4 tracking-tight uppercase leading-tight">
            FERRAMENTAS PARA <span className="text-red">SUBIR DE ELO</span>
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-xl mx-auto px-2 font-medium">
            Tudo o que você precisa. Zero distrações. Totalmente focado em performance.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-card p-6 sm:p-8 group cursor-default border border-[var(--border-color)] hover:border-red-light transition-colors relative overflow-hidden"
            >
              {/* Highlight line on top */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-red/0 group-hover:bg-red-light transition-colors" />

              {/* Tag */}
              <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-text-muted mb-6 block">
                {feature.tag}
              </span>

              {/* Icon */}
              <div className="mb-4 sm:mb-6">
                <feature.icon className={`w-6 h-6 sm:w-8 sm:h-8 ${feature.color} group-hover:scale-110 transition-transform origin-left`} />
              </div>

              {/* Content */}
              <h3 className="text-lg sm:text-xl font-black mb-2 uppercase tracking-wide">{feature.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
