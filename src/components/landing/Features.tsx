"use client";

import { motion } from "framer-motion";
import {
  BarChart3, MessageSquare, Target, Trophy, Eye, Swords, Map, Layers,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Análise Profunda de Partida",
    description:
      "CS/min, vision score, KDA, builds e objetivos — a IA analisa tudo e te diz exatamente o que melhorar.",
    color: "from-blue to-blue-light",
    tag: "Post-Game Review",
  },
  {
    icon: MessageSquare,
    title: "Chat com Coach IA",
    description:
      "Pergunte qualquer coisa: matchups, builds, macro, micro. Respostas personalizadas com dados do patch atual.",
    color: "from-purple to-purple-light",
    tag: "IA Conversacional",
  },
  {
    icon: Layers,
    title: "Tier List & Builds",
    description:
      "Rankings de campeões por lane, melhores builds, runas e builds alternativas atualizadas a cada patch.",
    color: "from-gold to-gold-light",
    tag: "Estilo OP.GG",
  },
  {
    icon: Map,
    title: "Jungle Pathing",
    description:
      "Rotas de jungle otimizadas com timing de cada camp, melhor clear e ganks ideais para cada jungler.",
    color: "from-green to-[#4ade80]",
    tag: "Guides",
  },
  {
    icon: Target,
    title: "Plano de Subida",
    description:
      "IA gera missões diárias personalizadas, diagnóstico semanal e prep antes de cada partida.",
    color: "from-orange to-[#fbbf24]",
    tag: "Exclusivo PRO",
  },
  {
    icon: Trophy,
    title: "Tracking de Progresso",
    description:
      "Gráficos de evolução, barra de XP, nível de Coach Score e conquistas para manter você motivado.",
    color: "from-red to-[#f87171]",
    tag: "Gamificação",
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
    <section id="features" className="relative py-16 sm:py-24 px-4 sm:px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-gold uppercase mb-3 sm:mb-4 block">
            Features
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-3 sm:mb-4">
            Tudo que você precisa para{" "}
            <span className="gradient-text">subir de elo</span>
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-xl mx-auto px-2">
            Ferramentas poderosas alimentadas por IA, usando apenas dados
            permitidos pela Riot Games.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-5 sm:p-6 group cursor-default transition-all duration-300 hover:translate-y-[-4px]"
            >
              {/* Tag */}
              <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-text-muted mb-3 sm:mb-4 block">
                {feature.tag}
              </span>

              {/* Icon */}
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform`}
              >
                <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--bg-primary)]" />
              </div>

              {/* Content */}
              <h3 className="text-base sm:text-lg font-bold mb-1.5 sm:mb-2">{feature.title}</h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
