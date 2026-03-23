"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Zap,
  Loader2,
  Swords,
  Eye,
  Coins,
  Shield,
  Target,
  Skull,
  Crown,
  Brain,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  Trophy,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface MatchDetail {
  matchId: string;
  gameMode: string;
  gameDuration: string;
  gameDurationSeconds: number;
  gameCreation: number;
  win: boolean;
  player: {
    champion: string;
    championIcon: string;
    role: string;
    level: number;
  };
  stats: {
    kills: number;
    deaths: number;
    assists: number;
    kda: string;
    cs: number;
    csPerMin: string;
    visionScore: number;
    wardsPlaced: number;
    wardsKilled: number;
    controlWardsPlaced: number;
    goldEarned: number;
    goldSpent: number;
    goldPerMin: number;
    totalDamage: number;
    totalDamageTaken: number;
    damagePerMin: number;
    damageToObjectives: number;
    damageToTurrets: number;
    killParticipation: number;
    damagePerGold: string;
  };
  combat: {
    doubleKills: number;
    tripleKills: number;
    quadraKills: number;
    pentaKills: number;
    firstBlood: boolean;
    firstTower: boolean;
    turretKills: number;
  };
  deaths: {
    totalDeaths: number;
    timeSpentDead: number;
    percentTimeDead: number;
    longestLife: number;
  };
  objectives: {
    baron: { first: boolean; kills: number };
    dragon: { first: boolean; kills: number };
    tower: { first: boolean; kills: number };
    riftHerald: { first: boolean; kills: number };
  } | null;
  items: { id: number; iconUrl: string }[];
  trinket: { id: number; iconUrl: string | null };
  participants: {
    name: string;
    champion: string;
    championIcon: string;
    teamId: number;
    kills: number;
    deaths: number;
    assists: number;
    kda: string;
    cs: number;
    csPerMin: string;
    visionScore: number;
    goldEarned: number;
    totalDamage: number;
    role: string;
    isPlayer: boolean;
  }[];
}

interface AIAnalysis {
  rating: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  tips: {
    category: string;
    title: string;
    description: string;
    priority: string;
  }[];
  challengeForNext: string;
}

const ROLE_LABELS: Record<string, string> = {
  TOP: "Top",
  JUNGLE: "Jungle",
  MIDDLE: "Mid",
  BOTTOM: "ADC",
  UTILITY: "Suporte",
};

const RATING_COLORS: Record<string, string> = {
  "S+": "from-yellow-400 to-amber-500",
  S: "from-yellow-400 to-amber-500",
  "A+": "from-green-400 to-emerald-500",
  A: "from-green-400 to-emerald-500",
  B: "from-blue-400 to-cyan-500",
  C: "from-orange-400 to-yellow-500",
  D: "from-red-400 to-orange-500",
  F: "from-red-600 to-red-400",
};

const PRIORITY_COLORS: Record<string, string> = {
  alta: "bg-red/20 text-red border-red/30",
  média: "bg-gold/20 text-gold border-gold/30",
  baixa: "bg-green/20 text-green border-green/30",
};

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color = "text-foreground",
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
}) {
  return (
    <div className="glass-card p-4 text-center">
      <Icon className={`w-4 h-4 mx-auto mb-2 ${color}`} />
      <div className={`text-lg font-black ${color}`}>{value}</div>
      <div className="text-[10px] text-text-muted">{label}</div>
      {sub && <div className="text-[9px] text-text-muted mt-0.5">{sub}</div>}
    </div>
  );
}

function AIAnalysisPanel({
  analysis,
  loading,
  onAnalyze,
}: {
  analysis: AIAnalysis | null;
  loading: boolean;
  onAnalyze: () => void;
}) {
  if (!analysis && !loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 border border-dashed border-gold/30 text-center"
      >
        <Brain className="w-10 h-10 text-gold mx-auto mb-3" />
        <h3 className="text-lg font-black mb-2">Análise com IA</h3>
        <p className="text-xs text-text-secondary mb-4 max-w-md mx-auto">
          Receba uma análise personalizada desta partida com dicas práticas para
          melhorar seu gameplay.
        </p>
        <button onClick={onAnalyze} className="btn-primary text-sm !py-3 !px-8">
          <Sparkles className="w-4 h-4 mr-2" />
          Analisar com IA
        </button>
      </motion.div>
    );
  }

  if (loading) {
    return (
      <div className="glass-card p-8 text-center">
        <Loader2 className="w-8 h-8 text-gold animate-spin mx-auto mb-3" />
        <p className="text-sm text-text-secondary">
          Analisando sua performance...
        </p>
        <p className="text-xs text-text-muted mt-1">
          A IA está avaliando seu CS, visão, mortes e posicionamento
        </p>
      </div>
    );
  }

  if (!analysis) return null;

  const ratingGradient =
    RATING_COLORS[analysis.rating] || "from-gray-400 to-gray-500";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Rating + Summary */}
      <div className="glass-card p-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div
            className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${ratingGradient} flex items-center justify-center flex-shrink-0`}
          >
            <span className="text-3xl font-black text-[var(--bg-primary)]">
              {analysis.rating}
            </span>
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-black mb-1 flex items-center gap-2 justify-center sm:justify-start">
              <Brain className="w-5 h-5 text-gold" />
              Análise do Coach IA
            </h3>
            <p className="text-sm text-text-secondary">{analysis.summary}</p>
          </div>
        </div>
      </div>

      {/* Strengths + Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <h4 className="text-sm font-bold text-green flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4" />
            Pontos Fortes
          </h4>
          <ul className="space-y-2">
            {analysis.strengths.map((s, i) => (
              <li key={i} className="text-xs text-text-secondary flex gap-2">
                <span className="text-green flex-shrink-0">✓</span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-5">
          <h4 className="text-sm font-bold text-red flex items-center gap-2 mb-3">
            <TrendingDown className="w-4 h-4" />
            Pontos a Melhorar
          </h4>
          <ul className="space-y-2">
            {analysis.weaknesses.map((w, i) => (
              <li key={i} className="text-xs text-text-secondary flex gap-2">
                <span className="text-red flex-shrink-0">✗</span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tips */}
      <div className="glass-card p-5">
        <h4 className="text-sm font-bold text-gold flex items-center gap-2 mb-4">
          <Lightbulb className="w-4 h-4" />
          Dicas de Melhoria
        </h4>
        <div className="space-y-3">
          {analysis.tips.map((tip, i) => (
            <div key={i} className="p-3 bg-card rounded-xl border border-border">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    PRIORITY_COLORS[tip.priority] || "bg-card text-text-muted border-border"
                  }`}
                >
                  {tip.priority}
                </span>
                <span className="text-[10px] text-text-muted">
                  {tip.category}
                </span>
              </div>
              <div className="text-sm font-bold mb-1">{tip.title}</div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Challenge */}
      <div className="glass-card p-5 border border-gold/20 bg-gold/5">
        <div className="flex items-center gap-3">
          <Trophy className="w-8 h-8 text-gold flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-gold">
              🎯 Desafio para a Próxima Partida
            </h4>
            <p className="text-sm text-text-secondary mt-1">
              {analysis.challengeForNext}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MatchContent() {
  const searchParams = useSearchParams();
  const matchId = searchParams.get("matchId");
  const puuid = searchParams.get("puuid");
  const region = searchParams.get("region") || "BR1";

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<MatchDetail | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (!matchId || !puuid) return;

    const fetchMatch = async () => {
      try {
        const res = await fetch(
          `/api/match?matchId=${matchId}&puuid=${puuid}&region=${region}`
        );
        const json = await res.json();
        if (!res.ok) throw new Error(json.error);
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro");
      } finally {
        setLoading(false);
      }
    };

    fetchMatch();
  }, [matchId, puuid, region]);

  const handleAnalyze = async () => {
    if (!data || aiLoading) return;
    setAiLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (res.ok && json.rating) {
        setAiAnalysis(json);
      } else {
        setAiAnalysis({
          rating: "?",
          summary: "Não foi possível gerar a análise. Tente novamente.",
          strengths: ["Erro ao processar"],
          weaknesses: ["Erro ao processar"],
          tips: [],
          challengeForNext: "Tente novamente mais tarde.",
        });
      }
    } catch {
      setAiAnalysis({
        rating: "?",
        summary: "Erro de conexão. Verifique sua internet.",
        strengths: [],
        weaknesses: [],
        tips: [],
        challengeForNext: "Tente novamente.",
      });
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-gold animate-spin mb-4" />
        <p className="text-sm text-text-secondary">Analisando partida...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="text-center py-20">
        <p className="text-red mb-4">❌ {error || "Partida não encontrada"}</p>
        <Link href="/dashboard" className="btn-secondary text-sm">
          Voltar ao Dashboard
        </Link>
      </div>
    );
  }

  const team1 = data.participants.filter((p) => p.teamId === 100);
  const team2 = data.participants.filter((p) => p.teamId === 200);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Match Header */}
      <div
        className={`glass-card p-6 border-l-4 ${
          data.win ? "border-l-green" : "border-l-red"
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <Image
            src={data.player.championIcon}
            alt={data.player.champion}
            width={72}
            height={72}
            className="rounded-2xl border-2 border-gold/30"
            unoptimized
          />
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <h2 className="text-2xl font-black">{data.player.champion}</h2>
              <span className="text-xs px-2 py-1 bg-card rounded-full text-text-muted">
                {ROLE_LABELS[data.player.role] || data.player.role}
              </span>
              <span
                className={`text-sm font-bold ${
                  data.win ? "text-green" : "text-red"
                }`}
              >
                {data.win ? "✅ Vitória" : "❌ Derrota"}
              </span>
            </div>
            <p className="text-sm text-text-muted mt-1">
              {data.gameMode} • {data.gameDuration} • Level {data.player.level}
            </p>
          </div>
          <div className="sm:ml-auto text-center">
            <div className="text-3xl font-black">
              <span className="text-green">{data.stats.kills}</span>
              <span className="text-text-muted">/</span>
              <span className="text-red">{data.stats.deaths}</span>
              <span className="text-text-muted">/</span>
              <span className="text-blue-light">{data.stats.assists}</span>
            </div>
            <div className="text-sm text-text-muted">{data.stats.kda} KDA</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        <StatCard
          icon={Swords}
          label="CS"
          value={data.stats.cs}
          sub={`${data.stats.csPerMin}/min`}
          color={
            parseFloat(data.stats.csPerMin) >= 7
              ? "text-green"
              : parseFloat(data.stats.csPerMin) >= 5
                ? "text-gold"
                : "text-red"
          }
        />
        <StatCard
          icon={Eye}
          label="Vision Score"
          value={data.stats.visionScore}
          sub={`${data.stats.wardsPlaced} wards`}
          color={
            data.stats.visionScore >= 20
              ? "text-green"
              : data.stats.visionScore >= 10
                ? "text-gold"
                : "text-red"
          }
        />
        <StatCard
          icon={Coins}
          label="Gold"
          value={`${(data.stats.goldEarned / 1000).toFixed(1)}K`}
          sub={`${data.stats.goldPerMin}/min`}
          color="text-gold"
        />
        <StatCard
          icon={Target}
          label="Dano"
          value={`${(data.stats.totalDamage / 1000).toFixed(1)}K`}
          sub={`${data.stats.damagePerMin}/min`}
          color="text-orange"
        />
        <StatCard
          icon={Shield}
          label="Dano Recebido"
          value={`${(data.stats.totalDamageTaken / 1000).toFixed(1)}K`}
          color="text-purple-light"
        />
        <StatCard
          icon={Crown}
          label="Kill Participation"
          value={`${data.stats.killParticipation}%`}
          color={
            data.stats.killParticipation >= 60
              ? "text-green"
              : data.stats.killParticipation >= 40
                ? "text-gold"
                : "text-red"
          }
        />
      </div>

      {/* AI Analysis Section */}
      <AIAnalysisPanel
        analysis={aiAnalysis}
        loading={aiLoading}
        onAnalyze={handleAnalyze}
      />

      {/* Death Analysis */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4 flex items-center gap-2">
          <Skull className="w-4 h-4 text-red" />
          Análise de Mortes
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-black text-red">
              {data.deaths.totalDeaths}
            </div>
            <div className="text-[10px] text-text-muted">Mortes Totais</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-orange">
              {data.deaths.percentTimeDead}%
            </div>
            <div className="text-[10px] text-text-muted">Tempo Morto</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-text-secondary">
              {Math.floor(data.deaths.timeSpentDead / 60)}:
              {(data.deaths.timeSpentDead % 60).toString().padStart(2, "0")}
            </div>
            <div className="text-[10px] text-text-muted">Total Morto</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-green">
              {Math.floor(data.deaths.longestLife / 60)}:
              {(data.deaths.longestLife % 60).toString().padStart(2, "0")}
            </div>
            <div className="text-[10px] text-text-muted">Maior Vida</div>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4">
          🛡️ Build
        </h3>
        <div className="flex gap-2 flex-wrap">
          {data.items.map((item, i) => (
            <Image
              key={i}
              src={item.iconUrl}
              alt={`Item ${item.id}`}
              width={44}
              height={44}
              className="rounded-lg border border-border"
              unoptimized
            />
          ))}
          {data.trinket.iconUrl && (
            <Image
              src={data.trinket.iconUrl}
              alt="Trinket"
              width={44}
              height={44}
              className="rounded-lg border border-yellow-500/30"
              unoptimized
            />
          )}
        </div>
        <p className="text-xs text-text-muted mt-3">
          Eficiência de Gold:{" "}
          <span className="text-gold font-semibold">
            {data.stats.damagePerGold}
          </span>{" "}
          dano por gold gasto
        </p>
      </div>

      {/* Objectives */}
      {data.objectives && (
        <div className="glass-card p-6">
          <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4">
            🏰 Objetivos do Time
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Torres", data: data.objectives.tower, emoji: "🏗️" },
              { name: "Dragões", data: data.objectives.dragon, emoji: "🐉" },
              { name: "Barões", data: data.objectives.baron, emoji: "👾" },
              { name: "Heralds", data: data.objectives.riftHerald, emoji: "🦀" },
            ].map((obj, i) => (
              <div key={i} className="text-center">
                <div className="text-lg mb-1">{obj.emoji}</div>
                <div className="text-xl font-black">{obj.data.kills}</div>
                <div className="text-[10px] text-text-muted">{obj.name}</div>
                {obj.data.first && (
                  <span className="text-[9px] text-gold">Primeiro!</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scoreboard */}
      <div className="glass-card p-6 overflow-x-auto">
        <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4">
          📊 Placar da Partida
        </h3>

        {[team1, team2].map((team, teamIdx) => (
          <div key={teamIdx} className="mb-6 last:mb-0">
            <div
              className={`text-xs font-bold mb-2 ${
                teamIdx === 0 ? "text-blue" : "text-red"
              }`}
            >
              {teamIdx === 0 ? "🔵 Time Azul" : "🔴 Time Vermelho"}
            </div>
            <div className="space-y-1">
              {team.map((p, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-2 rounded-lg text-xs ${
                    p.isPlayer
                      ? "bg-gold/10 border border-gold/20"
                      : "bg-card/50"
                  }`}
                >
                  <Image
                    src={p.championIcon}
                    alt={p.champion}
                    width={28}
                    height={28}
                    className="rounded-md"
                    unoptimized
                  />
                  <span
                    className={`w-24 truncate font-medium ${
                      p.isPlayer ? "text-gold" : ""
                    }`}
                  >
                    {p.name}
                  </span>
                  <span className="w-16 text-text-muted">
                    {ROLE_LABELS[p.role] || p.role}
                  </span>
                  <span className="w-20 font-bold">
                    {p.kills}/{p.deaths}/{p.assists}
                  </span>
                  <span className="w-14 text-text-muted">{p.kda} KDA</span>
                  <span className="w-14 text-text-muted">{p.cs} CS</span>
                  <span className="w-14 text-text-muted">
                    {(p.totalDamage / 1000).toFixed(1)}K DMG
                  </span>
                  <span className="w-12 text-text-muted">{p.visionScore} VS</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function MatchPage() {
  return (
    <div className="min-h-screen bg-background bg-grid">
      {/* Header */}
      <header className="border-b border-border bg-secondary/30 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gold to-purple flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-[var(--bg-primary)]" />
            </div>
            <span className="text-sm font-bold">
              <span className="gradient-text">LoL Coach</span>{" "}
              <span className="text-text-secondary text-xs">AI</span>
            </span>
          </Link>
          <Link
            href="/dashboard"
            className="text-xs text-text-muted hover:text-gold transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="w-3 h-3" />
            Voltar ao Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-gold animate-spin" />
            </div>
          }
        >
          <MatchContent />
        </Suspense>
      </main>
    </div>
  );
}
