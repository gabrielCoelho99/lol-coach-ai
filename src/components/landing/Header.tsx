"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap, LogIn, UserPlus, ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "Como Funciona" },
  { href: "#pricing", label: "Planos" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg-primary)]/90 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-purple flex items-center justify-center">
            <Zap className="w-4 h-4 text-[var(--bg-primary)]" />
          </div>
          <span className="text-lg font-bold">
            <span className="gradient-text">LoL Coach</span>{" "}
            <span className="text-text-secondary text-sm font-medium">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${
                link.href === "/champions" ? "text-gold hover:text-red" : "text-text-secondary hover:text-red"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          {!loading && user ? (
            <>
              <Link
                href="/coach"
                className="text-sm font-medium text-text-secondary hover:text-foreground transition-colors"
              >
                Coach IA
              </Link>
              <Link href="/dashboard" className="btn-primary text-sm !py-2 !px-5">
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/dashboard"
                className="text-sm font-medium text-text-secondary hover:text-foreground transition-colors flex items-center gap-1.5"
              >
                <LogIn className="w-4 h-4" /> Entrar
              </Link>
              <Link href="/register" className="btn-primary text-sm !py-2 !px-5 flex items-center gap-1.5">
                <UserPlus className="w-3.5 h-3.5" /> Criar Conta
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-text-secondary hover:text-foreground"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[var(--bg-primary)]/95 backdrop-blur-xl border-b border-border"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex justify-between items-center text-lg font-bold uppercase tracking-wider border-b border-border pb-4 transition-colors ${
                    link.href === "/champions" ? "text-gold" : "text-white"
                  }`}
                >
                  {link.label}
                  <ChevronRight className="w-5 h-5 text-red" />
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-border">
                {!loading && user ? (
                  <>
                    <Link
                      href="/coach"
                      className="text-sm font-medium text-text-secondary text-center"
                      onClick={() => setMenuOpen(false)}
                    >
                      Coach IA
                    </Link>
                    <Link
                      href="/dashboard"
                      className="btn-primary text-sm justify-center"
                      onClick={() => setMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/dashboard"
                      className="text-sm font-medium text-text-secondary text-center"
                      onClick={() => setMenuOpen(false)}
                    >
                      Entrar
                    </Link>
                    <Link
                      href="/register"
                      className="btn-primary text-sm justify-center"
                      onClick={() => setMenuOpen(false)}
                    >
                      Criar Conta
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
