import { Zap } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30 px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-8 sm:mb-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-card border border-[var(--border-color)] flex items-center justify-center shadow-[0_0_10px_rgba(255,70,85,0.1)]">
                <Zap className="w-3.5 h-3.5 text-red-light" />
              </div>
              <span className="text-base font-black tracking-tight uppercase">
                <span className="text-white">LoL Coach</span>{" "}
                <span className="text-red">AI</span>
              </span>
            </Link>
            <p className="text-xs text-text-muted leading-relaxed max-w-md">
              Seu coach pessoal de League of Legends com inteligência artificial.
              Análise pós-jogo, plano de melhoria e chat — 100% permitido pela
              Riot Games.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold mb-3 sm:mb-4">Produto</h4>
            <ul className="space-y-2">
              {[
                { label: "Features", href: "#features" },
                { label: "Planos", href: "#pricing" },
                { label: "Campeões", href: "/champions" },
                { label: "Coach IA", href: "/coach" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[11px] sm:text-xs text-text-muted hover:text-red transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs sm:text-sm font-semibold mb-3 sm:mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Termos de Uso", "Privacidade", "Cookies"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[11px] sm:text-xs text-text-muted hover:text-red transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Riot disclaimer */}
        <div className="border-t border-border pt-6 sm:pt-8">
          <p className="text-[9px] sm:text-[10px] text-text-muted leading-relaxed text-center italic max-w-3xl mx-auto mb-3 sm:mb-4 px-2">
            LoL Coach AI não é endossado pela Riot Games e não reflete as opiniões
            da Riot Games ou de qualquer pessoa envolvida oficialmente na produção
            ou gerenciamento de propriedades da Riot Games. Riot Games e todas as
            propriedades associadas são marcas registradas da Riot Games, Inc.
          </p>
          <p className="text-[9px] sm:text-[10px] text-text-muted text-center">
            © {new Date().getFullYear()} LoL Coach AI. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
