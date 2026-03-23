import { NextRequest } from "next/server";
import {
  getMatch,
  getContinentForRegion,
  getLatestVersion,
  calculateKDA,
  calculateCSPerMin,
  formatGameDuration,
  QUEUE_TYPES,
  type Region,
} from "@/lib/riot-api";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const matchId = searchParams.get("matchId");
  const puuid = searchParams.get("puuid");
  const region = (searchParams.get("region") || "BR1") as Region;

  if (!matchId || !puuid) {
    return Response.json(
      { error: "matchId e puuid são obrigatórios" },
      { status: 400 }
    );
  }

  try {
    const continent = getContinentForRegion(region);
    const version = await getLatestVersion();
    const match = await getMatch(matchId, continent);

    const player = match.info.participants.find((p) => p.puuid === puuid);
    if (!player) {
      return Response.json(
        { error: "Jogador não encontrado na partida" },
        { status: 404 }
      );
    }

    const playerTeam = match.info.teams.find((t) => t.teamId === player.teamId);
    const totalCS = player.totalMinionsKilled + player.neutralMinionsKilled;
    const gameMins = match.info.gameDuration / 60;

    // Calculate per-minute stats
    const damagePerMin = Math.round(player.totalDamageDealtToChampions / gameMins);
    const goldPerMin = Math.round(player.goldEarned / gameMins);

    // Kill participation
    const teamKills = match.info.participants
      .filter((p) => p.teamId === player.teamId)
      .reduce((sum, p) => sum + p.kills, 0);
    const killParticipation =
      teamKills > 0
        ? Math.round(((player.kills + player.assists) / teamKills) * 100)
        : 0;

    // Gold efficiency (damage per gold spent)
    const damagePerGold =
      player.goldSpent > 0
        ? (player.totalDamageDealtToChampions / player.goldSpent).toFixed(2)
        : "0";

    // Death heatmap info
    const deathAnalysis = {
      totalDeaths: player.deaths,
      timeSpentDead: player.totalTimeSpentDead,
      percentTimeDead: Math.round(
        (player.totalTimeSpentDead / match.info.gameDuration) * 100
      ),
      longestLife: player.longestTimeSpentLiving,
    };

    // Build analysis
    const items = [
      player.item0,
      player.item1,
      player.item2,
      player.item3,
      player.item4,
      player.item5,
    ].filter((id) => id > 0);

    // All participants for comparison
    const allParticipants = match.info.participants.map((p) => ({
      name: p.riotIdGameName || p.summonerName,
      tagLine: p.riotIdTagline,
      champion: p.championName,
      championIcon: `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${p.championName}.png`,
      teamId: p.teamId,
      kills: p.kills,
      deaths: p.deaths,
      assists: p.assists,
      kda: calculateKDA(p.kills, p.deaths, p.assists),
      cs: p.totalMinionsKilled + p.neutralMinionsKilled,
      csPerMin: calculateCSPerMin(
        p.totalMinionsKilled,
        p.neutralMinionsKilled,
        match.info.gameDuration
      ),
      visionScore: p.visionScore,
      goldEarned: p.goldEarned,
      totalDamage: p.totalDamageDealtToChampions,
      role: p.teamPosition || p.individualPosition,
      isPlayer: p.puuid === puuid,
    }));

    return Response.json({
      matchId,
      gameMode: QUEUE_TYPES[match.info.queueId] || match.info.gameMode,
      gameDuration: formatGameDuration(match.info.gameDuration),
      gameDurationSeconds: match.info.gameDuration,
      gameCreation: match.info.gameCreation,
      gameVersion: match.info.gameVersion,
      win: player.win,
      player: {
        champion: player.championName,
        championIcon: `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${player.championName}.png`,
        role: player.teamPosition || player.individualPosition,
        level: player.champLevel,
        summoner1: player.summoner1Id,
        summoner2: player.summoner2Id,
      },
      stats: {
        kills: player.kills,
        deaths: player.deaths,
        assists: player.assists,
        kda: calculateKDA(player.kills, player.deaths, player.assists),
        cs: totalCS,
        csPerMin: calculateCSPerMin(
          player.totalMinionsKilled,
          player.neutralMinionsKilled,
          match.info.gameDuration
        ),
        visionScore: player.visionScore,
        wardsPlaced: player.wardsPlaced,
        wardsKilled: player.wardsKilled,
        controlWardsPlaced: player.controlWardsPlaced,
        goldEarned: player.goldEarned,
        goldSpent: player.goldSpent,
        goldPerMin,
        totalDamage: player.totalDamageDealtToChampions,
        totalDamageTaken: player.totalDamageTaken,
        damagePerMin,
        damageToObjectives: player.damageDealtToObjectives,
        damageToTurrets: player.damageDealtToTurrets,
        killParticipation,
        damagePerGold,
      },
      combat: {
        doubleKills: player.doubleKills,
        tripleKills: player.tripleKills,
        quadraKills: player.quadraKills,
        pentaKills: player.pentaKills,
        firstBlood: player.firstBloodKill,
        firstTower: player.firstTowerKill,
        turretKills: player.turretKills,
      },
      deaths: deathAnalysis,
      objectives: playerTeam?.objectives || null,
      items: items.map((id) => ({
        id,
        iconUrl: `https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${id}.png`,
      })),
      trinket: {
        id: player.item6,
        iconUrl:
          player.item6 > 0
            ? `https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${player.item6}.png`
            : null,
      },
      participants: allParticipants,
      version,
    });
  } catch (error) {
    console.error("Match API Error:", error);
    const message =
      error instanceof Error ? error.message : "Erro desconhecido";
    return Response.json({ error: message }, { status: 500 });
  }
}
