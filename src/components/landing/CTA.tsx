"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto relative overflow-hidden border border-[var(--border-color)] bg-card group"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-zinc-950" />
        <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-red/5 rounded-full blur-[80px] sm:blur-[100px] group-hover:bg-red/10 transition-colors" />

        {/* Content */}
        <div className="relative text-center px-6 sm:px-8 py-12 sm:py-16 md:py-20 backdrop-blur-sm">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 tracking-tighter uppercase leading-tight">
          PRONTO PARA O <span className="text-red">DIAMANTE?</span>
        </h2>
          <p className="text-sm sm:text-base md:text-lg text-text-secondary max-w-lg mx-auto mb-8 sm:mb-10 font-medium">
            Comece grátis. Sem instalar nada. Sem risco de ban.
            <br className="hidden sm:block" />
            Apenas você, seus dados e a IA trabalhando pelo seu PDL.
          </p>
          <a
            href="/register"
            className="group relative inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 bg-gold text-bg-primary font-black text-base sm:text-lg uppercase tracking-wider overflow-hidden rounded-sm transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(200,170,110,0.4)]"
          >
            Começar Agora
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
