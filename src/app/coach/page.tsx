"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Loader2,
  Zap,
  ArrowLeft,
  Bot,
  User,
  Sparkles,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface PlayerContext {
  gameName: string;
  tagLine: string;
  level: number;
  rank: string | null;
  mainChampions: string[];
  recentWinrate: number | null;
}

const SUGGESTIONS = [
  "Como melhorar meu CS?",
  "Dicas para subir de elo",
  "Onde devo wardar?",
  "Qual melhor champion pra low elo?",
  "Como funciona wave management?",
  "Quando devo fazer drake ou baron?",
  "Como jogar de jungle?",
  "Me ajuda a entender matchups",
];

// Simple markdown-like rendering
function renderMessage(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];

  lines.forEach((line, i) => {
    let processed: React.ReactNode = line;

    // Bold: **text**
    if (line.includes("**")) {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      processed = parts.map((part, j) =>
        j % 2 === 1 ? (
          <strong key={j} className="text-foreground font-bold">
            {part}
          </strong>
        ) : (
          part
        )
      );
    }

    // Headers: lines starting with # or containing emojis + bold as titles
    if (line.startsWith("# ") || line.startsWith("## ")) {
      elements.push(
        <div key={i} className="text-sm font-black text-foreground mt-3 mb-1">
          {line.replace(/^#+\s*/, "")}
        </div>
      );
      return;
    }

    // Bullet points
    if (line.match(/^\s*[-•]\s/)) {
      elements.push(
        <div key={i} className="flex gap-2 ml-2">
          <span className="text-gold flex-shrink-0">•</span>
          <span>{processed}</span>
        </div>
      );
      return;
    }

    // Numbered lists
    if (line.match(/^\s*\d+\.\s/)) {
      const num = line.match(/^\s*(\d+)\./)?.[1];
      const content = line.replace(/^\s*\d+\.\s*/, "");
      let contentProcessed: React.ReactNode = content;
      if (content.includes("**")) {
        const parts = content.split(/\*\*(.*?)\*\*/g);
        contentProcessed = parts.map((part, j) =>
          j % 2 === 1 ? (
            <strong key={j} className="text-foreground font-bold">
              {part}
            </strong>
          ) : (
            part
          )
        );
      }
      elements.push(
        <div key={i} className="flex gap-2 ml-2">
          <span className="text-gold font-bold flex-shrink-0 w-5">{num}.</span>
          <span>{contentProcessed}</span>
        </div>
      );
      return;
    }

    // Empty lines → spacing
    if (line.trim() === "") {
      elements.push(<div key={i} className="h-2" />);
      return;
    }

    // Italic: *text*
    if (typeof processed === "string" && processed.match(/\*([^*]+)\*/)) {
      const parts = processed.split(/\*([^*]+)\*/g);
      processed = parts.map((part, j) =>
        j % 2 === 1 ? (
          <em key={j} className="text-text-muted italic">
            {part}
          </em>
        ) : (
          part
        )
      );
    }

    elements.push(<div key={i}>{processed}</div>);
  });

  return <>{elements}</>;
}

export default function CoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [playerContext, setPlayerContext] = useState<PlayerContext | null>(null);
  const [riotIdInput, setRiotIdInput] = useState("");
  const [loadingContext, setLoadingContext] = useState(false);
  const [showContextInput, setShowContextInput] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { primaryAccount } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadPlayerContext = async (gName?: string, tLine?: string) => {
    const gn = gName || (riotIdInput.includes("#") ? riotIdInput.split("#")[0] : "");
    const tl = tLine || (riotIdInput.includes("#") ? riotIdInput.split("#")[1] : "");
    
    if (!gn || !tl) return;
    
    setLoadingContext(true);
    try {
      const res = await fetch(
        `/api/summoner?gameName=${encodeURIComponent(gn)}&tagLine=${encodeURIComponent(tl)}&region=BR1`
      );
      const data = await res.json();

      if (res.ok) {
        const ctx: PlayerContext = {
          gameName: data.account.gameName,
          tagLine: data.account.tagLine,
          level: data.summoner.level,
          rank: data.ranked?.solo
            ? `${data.ranked.solo.tier} ${data.ranked.solo.rank} (${data.ranked.solo.lp} LP)`
            : null,
          mainChampions: data.masteries
            .slice(0, 5)
            .map((m: { championName: string }) => m.championName),
          recentWinrate:
            data.recentMatches.length > 0
              ? Math.round(
                  (data.recentMatches.filter((m: { win: boolean }) => m.win)
                    .length /
                    data.recentMatches.length) *
                    100
                )
              : null,
        };
        setPlayerContext(ctx);
        setShowContextInput(false);
      }
    } catch {
      // silently fail
    } finally {
      setLoadingContext(false);
    }
  };

  useEffect(() => {
    if (primaryAccount && !playerContext && !loadingContext) {
      loadPlayerContext(primaryAccount.game_name, primaryAccount.tag_line);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [primaryAccount]);

  const buildContextString = () => {
    if (!playerContext) return "";
    return `
Nome: ${playerContext.gameName}#${playerContext.tagLine}
Level: ${playerContext.level}
Elo: ${playerContext.rank || "Unranked"}
Campeões principais: ${playerContext.mainChampions.join(", ")}
Winrate recente: ${playerContext.recentWinrate !== null ? `${playerContext.recentWinrate}%` : "N/A"}
    `.trim();
  };

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || loading) return;

    const userMessage: ChatMessage = { role: "user", content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: messageText,
          history: messages,
          playerContext: buildContextString(),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "❌ Ops, algo deu errado. Tente novamente!",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "❌ Erro de conexão. Verifique sua internet e tente novamente.",
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background bg-grid">
      {/* Header */}
      <header className="border-b border-border bg-secondary/30 backdrop-blur-xl sticky top-0 z-50 flex-shrink-0">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-sm bg-red flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold uppercase tracking-wider">
              <span className="text-foreground">LoL Coach</span>{" "}
              <span className="text-red">AI</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {/* Player Context Badge */}
            {playerContext ? (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gold/10 border border-gold/20 rounded-full">
                <Sparkles className="w-3 h-3 text-gold" />
                <span className="text-[11px] text-gold font-medium">
                  {playerContext.gameName}
                </span>
                <span className="text-[10px] text-text-muted">
                  Lvl {playerContext.level}
                  {playerContext.rank ? ` • ${playerContext.rank.split(" ")[0]}` : ""}
                </span>
                <button
                  onClick={() => setPlayerContext(null)}
                  className="text-text-muted hover:text-red"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowContextInput(!showContextInput)}
                className="hidden sm:flex items-center gap-1 text-[11px] text-text-muted hover:text-gold transition-colors px-3 py-1.5 border border-border rounded-full"
              >
                <Search className="w-3 h-3" />
                Vincular Perfil
              </button>
            )}

            <Link
              href="/dashboard"
              className="text-xs text-text-muted hover:text-gold transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" />
              Dashboard
            </Link>
          </div>
        </div>

        {/* Context Input Dropdown */}
        <AnimatePresence>
          {showContextInput && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-border overflow-hidden"
            >
              <div className="max-w-4xl mx-auto px-6 py-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Riot ID (ex: GRB Scarlet King#BR1)"
                    value={riotIdInput}
                    onChange={(e) => setRiotIdInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && loadPlayerContext()}
                    className="flex-1 px-3 py-2 bg-card border border-border rounded-lg text-xs text-foreground placeholder:text-text-muted focus:outline-none focus:border-gold/50"
                  />
                  <button
                    onClick={() => loadPlayerContext()}
                    disabled={loadingContext || !riotIdInput.includes("#")}
                    className="btn-primary !py-2 !px-4 text-xs disabled:opacity-30 rounded-sm"
                  >
                    {loadingContext ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      "Vincular"
                    )}
                  </button>
                </div>
                <p className="text-[10px] text-text-muted mt-1">
                  Vincule seu perfil para respostas personalizadas com seus
                  dados reais
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-6">
          {/* Welcome State */}
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-12"
            >
              <div className="w-16 h-16 rounded-sm bg-red flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,70,85,0.2)]">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-black mb-2 uppercase tracking-wide">
                Coach <span className="text-red">IA</span>
              </h2>
              <p className="text-sm text-text-secondary text-center max-w-md mb-2">
                Seu treinador pessoal de League of Legends. Pergunte sobre
                farming, builds, macro, matchups e tudo que precisar para subir
                de elo!
              </p>
              {playerContext && (
                <p className="text-xs text-gold mb-6">
                  ✨ Contexto ativo: {playerContext.gameName} (
                  {playerContext.rank || "Unranked"})
                </p>
              )}
              {!playerContext && (
                <p className="text-xs text-text-muted mb-6">
                  💡 Dica: Vincule seu perfil no header para respostas
                  personalizadas!
                </p>
              )}

              {/* Suggestions */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 w-full max-w-2xl mt-4">
                {SUGGESTIONS.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(suggestion)}
                    className="p-3 bg-card border border-border rounded-sm text-xs text-text-secondary hover:border-red hover:text-red transition-all text-left"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Messages */}
          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex gap-3 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-sm bg-red flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-4 rounded-sm text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-red/10 border border-red/20 text-foreground"
                        : "bg-card border border-border text-text-secondary"
                    }`}
                  >
                    {msg.role === "assistant"
                      ? renderMessage(msg.content)
                      : msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-sm bg-card border border-border flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="w-4 h-4 text-text-muted" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Loading indicator */}
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3 items-start"
              >
                <div className="w-8 h-8 rounded-sm bg-red flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-card border border-border p-4 rounded-sm">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 bg-red/50 rounded-full animate-bounce" />
                    <span
                      className="w-2 h-2 bg-red/50 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <span
                      className="w-2 h-2 bg-red/50 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border bg-secondary/30 backdrop-blur-xl flex-shrink-0">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex gap-3">
            <input
              ref={inputRef}
              type="text"
              placeholder={
                playerContext
                  ? `Pergunte ao coach, ${playerContext.gameName}...`
                  : "Pergunte ao coach... (ex: Como melhorar CS?)"
              }
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              className="flex-1 px-4 py-3 bg-card border border-border rounded-sm text-sm text-foreground placeholder:text-text-muted focus:outline-none focus:border-red/50 transition-colors disabled:opacity-50"
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="btn-primary !py-3 !px-5 disabled:opacity-30 disabled:cursor-not-allowed rounded-sm"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>
          <p className="text-[10px] text-text-muted mt-2 text-center">
            Coach IA focado em coaching pós-jogo. Não fornece vantagens em tempo
            real. 100% compatível com as políticas da Riot Games.
          </p>
        </div>
      </div>
    </div>
  );
}
