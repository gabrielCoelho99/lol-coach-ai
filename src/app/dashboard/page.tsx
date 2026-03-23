"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Loader2,
  Trophy,
  Swords,
  Eye,
  Coins,
  TrendingUp,
  TrendingDown,
  Flame,
  ChevronRight,
  Zap,
  ArrowLeft,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PlayerData {
  account: { gameName: string; tagLine: string; puuid: string };
  summoner: { level: number; profileIconId: number; profileIconUrl: string };
  ranked: {
    solo: {
      tier: string;
      rank: string;
      lp: number;
      wins: number;
      losses: number;
      winrate: number;
      hotStreak: boolean;
    } | null;
    flex: {
      tier: string;
      rank: string;
      lp: number;
      wins: number;
      losses: number;
      winrate: number;
    } | null;
  };
  masteries: {
    championId: number;
    championName: string;
    championIconUrl: string;
    level: number;
    points: number;
  }[];
  recentMatches: {
    matchId: string;
    gameMode: string;
    gameDuration: string;
    gameDurationSeconds: number;
    gameCreation: number;
    champion: string;
    win: boolean;
    kills: number;
    deaths: number;
    assists: number;
    kda: string;
    cs: number;
    csPerMin: string;
    visionScore: number;
    wardsPlaced: number;
    controlWardsPlaced: number;
    goldEarned: number;
    totalDamage: number;
    role: string;
    items: number[];
  }[];
  version: string;
}

const ROLE_LABELS: Record<string, string> = {
  TOP: "Top",
  JUNGLE: "Jungle",
  MIDDLE: "Mid",
  BOTTOM: "ADC",
  UTILITY: "Suporte",
};

function getTierEmoji(tier: string): string {
  const emojis: Record<string, string> = {
    IRON: "⬛",
    BRONZE: "🟫",
    SILVER: "⬜",
    GOLD: "🟨",
    PLATINUM: "🟦",
    EMERALD: "🟩",
    DIAMOND: "💎",
    MASTER: "🟪",
    GRANDMASTER: "🔴",
    CHALLENGER: "👑",
  };
  return emojis[tier?.toUpperCase()] || "❓";
}

export default function DashboardPage() {
  const [gameName, setGameName] = useState("");
  const [tagLine, setTagLine] = useState("");
  const [region, setRegion] = useState("BR1");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<PlayerData | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gameName || !tagLine) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/summoner?gameName=${encodeURIComponent(gameName)}&tagLine=${encodeURIComponent(tagLine)}&region=${region}`
      );
      const json = await res.json();

      if (!res.ok) throw new Error(json.error || "Erro ao buscar jogador");
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido");
    } finally {
      setLoading(false);
    }
  };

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
            href="/"
            className="text-xs text-text-muted hover:text-gold transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="w-3 h-3" />
            Voltar
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-black mb-2">
            🎮 Buscar Jogador
          </h1>
          <p className="text-sm text-text-secondary mb-6">
            Insira o Riot ID para analisar o perfil e as partidas recentes.
          </p>

          <form onSubmit={handleSearch} className="flex flex-wrap gap-3">
            <div className="flex-1 min-w-[200px]">
              <input
                type="text"
                placeholder="Nome do Jogador"
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
                className="w-full px-4 py-3 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-text-muted focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div className="w-32">
              <input
                type="text"
                placeholder="Tag (ex: BR1)"
                value={tagLine}
                onChange={(e) => setTagLine(e.target.value)}
                className="w-full px-4 py-3 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-text-muted focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="px-4 py-3 bg-card border border-border rounded-xl text-sm text-text-secondary focus:outline-none focus:border-gold/50 transition-colors"
            >
              <option value="BR1">BR</option>
              <option value="NA1">NA</option>
              <option value="EUW1">EUW</option>
              <option value="EUN1">EUNE</option>
              <option value="KR">KR</option>
              <option value="JP1">JP</option>
              <option value="LA1">LAN</option>
              <option value="LA2">LAS</option>
              <option value="OC1">OCE</option>
              <option value="TR1">TR</option>
              <option value="RU">RU</option>
            </select>
            <button
              type="submit"
              disabled={loading || !gameName || !tagLine}
              className="btn-primary !py-3 !px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              Buscar
            </button>
          </form>
        </motion.div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 p-4 bg-red/10 border border-red/20 rounded-xl text-sm text-red"
            >
              ❌ {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-gold animate-spin mb-4" />
            <p className="text-sm text-text-secondary">
              Buscando dados do jogador...
            </p>
          </div>
        )}

        {/* Results */}
        <AnimatePresence>
          {data && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Profile Card */}
              <div className="glass-card p-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="relative">
                  <Image
                    src={data.summoner.profileIconUrl}
                    alt="Profile Icon"
                    width={80}
                    height={80}
                    className="rounded-2xl border-2 border-gold/30"
                    unoptimized
                  />
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-card border border-border rounded-full text-[10px] font-bold text-gold">
                    {data.summoner.level}
                  </span>
                </div>
                <div className="text-center sm:text-left">
                  <h2 className="text-2xl font-black">
                    {data.account.gameName}
                    <span className="text-text-muted font-medium text-lg">
                      #{data.account.tagLine}
                    </span>
                  </h2>
                  {data.ranked.solo && (
                    <div className="flex items-center gap-2 mt-1 justify-center sm:justify-start">
                      <span className="text-lg">
                        {getTierEmoji(data.ranked.solo.tier)}
                      </span>
                      <span className="text-sm font-semibold">
                        {data.ranked.solo.tier} {data.ranked.solo.rank}
                      </span>
                      <span className="text-xs text-text-muted">
                        {data.ranked.solo.lp} LP
                      </span>
                      {data.ranked.solo.hotStreak && (
                        <Flame className="w-4 h-4 text-orange" />
                      )}
                    </div>
                  )}
                </div>

                {/* Ranked stats */}
                {data.ranked.solo && (
                  <div className="sm:ml-auto flex gap-6">
                    <div className="text-center">
                      <div className="text-lg font-black text-green">
                        {data.ranked.solo.wins}W
                      </div>
                      <div className="text-[10px] text-text-muted">
                        Vitórias
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-black text-red">
                        {data.ranked.solo.losses}L
                      </div>
                      <div className="text-[10px] text-text-muted">
                        Derrotas
                      </div>
                    </div>
                    <div className="text-center">
                      <div
                        className={`text-lg font-black ${
                          data.ranked.solo.winrate >= 50
                            ? "text-green"
                            : "text-red"
                        }`}
                      >
                        {data.ranked.solo.winrate}%
                      </div>
                      <div className="text-[10px] text-text-muted">
                        Winrate
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Champion Masteries */}
              <div className="glass-card p-6">
                <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4">
                  🏆 Campeões Mais Jogados
                </h3>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {data.masteries.map((m, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center gap-2 min-w-[70px]"
                    >
                      <div className="relative">
                        <Image
                          src={m.championIconUrl}
                          alt={m.championName}
                          width={48}
                          height={48}
                          className="rounded-xl border border-border"
                          unoptimized
                        />
                        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-purple text-[9px] font-bold flex items-center justify-center text-white">
                          {m.level}
                        </span>
                      </div>
                      <span className="text-[10px] text-text-muted truncate max-w-[70px]">
                        {m.championName}
                      </span>
                      <span className="text-[9px] text-text-muted">
                        {(m.points / 1000).toFixed(0)}K
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Matches */}
              <div className="glass-card p-6">
                <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-4">
                  ⚔️ Partidas Recentes
                </h3>
                <div className="space-y-3">
                  {data.recentMatches.map((match, i) => (
                    <Link
                      key={i}
                      href={`/dashboard/match?matchId=${match.matchId}&puuid=${data.account.puuid}&region=${region}`}
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-all hover:translate-x-1 ${
                        match.win
                          ? "bg-green/5 border-green/20 hover:border-green/40"
                          : "bg-red/5 border-red/20 hover:border-red/40"
                      }`}
                    >
                      {/* Win/Loss indicator */}
                      <div
                        className={`w-1 h-12 rounded-full ${
                          match.win ? "bg-green" : "bg-red"
                        }`}
                      />

                      {/* Champion */}
                      <Image
                        src={`https://ddragon.leagueoflegends.com/cdn/${data.version}/img/champion/${match.champion}.png`}
                        alt={match.champion}
                        width={40}
                        height={40}
                        className="rounded-lg"
                        unoptimized
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold">
                            {match.champion}
                          </span>
                          <span className="text-[10px] text-text-muted px-2 py-0.5 bg-card rounded-full">
                            {ROLE_LABELS[match.role] || match.role}
                          </span>
                          <span
                            className={`text-[10px] font-bold ${
                              match.win ? "text-green" : "text-red"
                            }`}
                          >
                            {match.win ? "Vitória" : "Derrota"}
                          </span>
                        </div>
                        <div className="text-xs text-text-muted mt-1">
                          {match.gameMode} • {match.gameDuration}
                        </div>
                      </div>

                      {/* KDA */}
                      <div className="text-center hidden sm:block">
                        <div className="text-sm font-bold">
                          {match.kills}/{match.deaths}/{match.assists}
                        </div>
                        <div className="text-[10px] text-text-muted">
                          {match.kda} KDA
                        </div>
                      </div>

                      {/* CS */}
                      <div className="text-center hidden sm:block">
                        <div className="text-sm font-bold flex items-center gap-1">
                          <Swords className="w-3 h-3 text-blue" />
                          {match.cs}
                        </div>
                        <div className="text-[10px] text-text-muted">
                          {match.csPerMin}/min
                        </div>
                      </div>

                      {/* Vision */}
                      <div className="text-center hidden md:block">
                        <div className="text-sm font-bold flex items-center gap-1">
                          <Eye className="w-3 h-3 text-purple-light" />
                          {match.visionScore}
                        </div>
                        <div className="text-[10px] text-text-muted">
                          Vision
                        </div>
                      </div>

                      {/* Gold */}
                      <div className="text-center hidden md:block">
                        <div className="text-sm font-bold flex items-center gap-1">
                          <Coins className="w-3 h-3 text-gold" />
                          {(match.goldEarned / 1000).toFixed(1)}K
                        </div>
                        <div className="text-[10px] text-text-muted">Gold</div>
                      </div>

                      {/* Arrow */}
                      <ChevronRight className="w-4 h-4 text-text-muted" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Quick stats summary */}
              {data.recentMatches.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {(() => {
                    const matches = data.recentMatches;
                    const wins = matches.filter((m) => m.win).length;
                    const avgKda = (
                      matches.reduce(
                        (sum, m) => sum + parseFloat(m.kda === "Perfect" ? "10" : m.kda),
                        0
                      ) / matches.length
                    ).toFixed(2);
                    const avgCs = (
                      matches.reduce(
                        (sum, m) => sum + parseFloat(m.csPerMin),
                        0
                      ) / matches.length
                    ).toFixed(1);
                    const avgVision = Math.round(
                      matches.reduce((sum, m) => sum + m.visionScore, 0) /
                        matches.length
                    );

                    return [
                      {
                        label: "Winrate Recente",
                        value: `${Math.round((wins / matches.length) * 100)}%`,
                        sub: `${wins}V ${matches.length - wins}D`,
                        icon: wins / matches.length >= 0.5 ? TrendingUp : TrendingDown,
                        color:
                          wins / matches.length >= 0.5
                            ? "text-green"
                            : "text-red",
                      },
                      {
                        label: "KDA Médio",
                        value: avgKda,
                        sub: "últimas partidas",
                        icon: Trophy,
                        color:
                          parseFloat(avgKda) >= 3
                            ? "text-green"
                            : parseFloat(avgKda) >= 2
                              ? "text-gold"
                              : "text-red",
                      },
                      {
                        label: "CS/min Médio",
                        value: avgCs,
                        sub: "creeps por minuto",
                        icon: Swords,
                        color:
                          parseFloat(avgCs) >= 7
                            ? "text-green"
                            : parseFloat(avgCs) >= 5
                              ? "text-gold"
                              : "text-red",
                      },
                      {
                        label: "Vision Score",
                        value: avgVision.toString(),
                        sub: "média por jogo",
                        icon: Eye,
                        color:
                          avgVision >= 20
                            ? "text-green"
                            : avgVision >= 10
                              ? "text-gold"
                              : "text-red",
                      },
                    ].map((stat, i) => (
                      <div key={i} className="glass-card p-4 text-center">
                        <stat.icon
                          className={`w-5 h-5 mx-auto mb-2 ${stat.color}`}
                        />
                        <div className={`text-xl font-black ${stat.color}`}>
                          {stat.value}
                        </div>
                        <div className="text-[10px] text-text-muted">
                          {stat.label}
                        </div>
                        <div className="text-[9px] text-text-muted mt-0.5">
                          {stat.sub}
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
