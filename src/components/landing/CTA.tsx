"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto relative overflow-hidden rounded-2xl sm:rounded-3xl"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-card via-secondary to-card" />
        <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-gold/10 rounded-full blur-[80px] sm:blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-purple/10 rounded-full blur-[80px] sm:blur-[100px]" />

        {/* Content */}
        <div className="relative text-center px-6 sm:px-8 py-12 sm:py-16 md:py-20">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-3 sm:mb-4">
            Pronto para{" "}
            <span className="gradient-text">subir de elo?</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-text-secondary max-w-lg mx-auto mb-6 sm:mb-8">
            Comece grátis. Sem instalar nada. Sem risco de ban.
            <br className="hidden sm:block" />
            Apenas você, seus dados e seu coach IA.
          </p>
          <Link
            href="/register"
            className="btn-primary text-sm sm:text-base inline-flex px-8 sm:px-10 py-3 sm:py-4"
          >
            Começar Agora — É Grátis
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
