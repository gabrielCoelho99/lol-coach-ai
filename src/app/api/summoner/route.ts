import { NextRequest } from "next/server";
import {
  getAccountByRiotId,
  getSummonerByPuuid,
  getLeagueEntries,
  getChampionMasteries,
  getMatchIds,
  getMatch,
  getLatestVersion,
  getChampionNameById,
  getContinentForRegion,
  calculateKDA,
  calculateCSPerMin,
  formatGameDuration,
  safeFetch,
  QUEUE_TYPES,
  type Region,
} from "@/lib/riot-api";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const gameName = searchParams.get("gameName");
  const tagLine = searchParams.get("tagLine");
  const region = (searchParams.get("region") || "BR1") as Region;

  if (!gameName || !tagLine) {
    return Response.json(
      { error: "gameName e tagLine são obrigatórios" },
      { status: 400 }
    );
  }

  try {
    const continent = getContinentForRegion(region);

    console.log(`[Summoner Route] Searching: ${gameName}#${tagLine} on ${region} (${continent})`);

    // 1. Get account by Riot ID (continental endpoint - usually works)
    const account = await getAccountByRiotId(gameName, tagLine, continent);
    console.log(`[Summoner Route] Account found: ${account.puuid}`);

    // 2. Get Data Dragon version (public, no API key needed)
    const version = await getLatestVersion();

    // 3. Try to get summoner data (regional endpoint - might 403 on dev keys)
    const summoner = await safeFetch(() => getSummonerByPuuid(account.puuid, region));

    // 4. Try to get ranked entries (regional endpoint)
    let leagueEntries = null;
    if (summoner) {
      leagueEntries = await safeFetch(() => getLeagueEntries(summoner.id, region));
    }

    // 5. Try to get champion masteries (regional endpoint)
    const masteries = await safeFetch(() => getChampionMasteries(account.puuid, region, 10));

    // Resolve champion names for masteries
    let masteriesWithNames: { championId: number; championName: string; championLevel: number; championPoints: number }[] = [];
    if (masteries && masteries.length > 0) {
      masteriesWithNames = await Promise.all(
        masteries.map(async (m) => ({
          championId: m.championId,
          championName: await getChampionNameById(m.championId, version),
          championLevel: m.championLevel,
          championPoints: m.championPoints,
        }))
      );
    }

    // 6. Get recent match IDs (continental endpoint - usually works)
    const matchIds = await safeFetch(() => getMatchIds(account.puuid, continent, 10));

    // 7. Get match details for recent matches
    let matches: (Record<string, unknown> | null)[] = [];
    if (matchIds && matchIds.length > 0) {
      matches = await Promise.all(
        matchIds.slice(0, 5).map(async (id) => {
          try {
            const match = await getMatch(id, continent);
            const participant = match.info.participants.find(
              (p) => p.puuid === account.puuid
            );

            if (!participant) return null;

            return {
              matchId: id,
              gameMode: QUEUE_TYPES[match.info.queueId] || match.info.gameMode,
              gameDuration: formatGameDuration(match.info.gameDuration),
              gameDurationSeconds: match.info.gameDuration,
              gameCreation: match.info.gameCreation,
              champion: participant.championName,
              win: participant.win,
              kills: participant.kills,
              deaths: participant.deaths,
              assists: participant.assists,
              kda: calculateKDA(
                participant.kills,
                participant.deaths,
                participant.assists
              ),
              cs:
                participant.totalMinionsKilled + participant.neutralMinionsKilled,
              csPerMin: calculateCSPerMin(
                participant.totalMinionsKilled,
                participant.neutralMinionsKilled,
                match.info.gameDuration
              ),
              visionScore: participant.visionScore,
              wardsPlaced: participant.wardsPlaced,
              controlWardsPlaced: participant.controlWardsPlaced,
              goldEarned: participant.goldEarned,
              totalDamage: participant.totalDamageDealtToChampions,
              role: participant.teamPosition || participant.individualPosition,
              items: [
                participant.item0,
                participant.item1,
                participant.item2,
                participant.item3,
                participant.item4,
                participant.item5,
                participant.item6,
              ],
            };
          } catch (err) {
            console.warn(`[Summoner Route] Failed to fetch match ${id}:`, err);
            return null;
          }
        })
      );
    }

    // Build ranked info
    const soloEntry = leagueEntries?.find(
      (e) => e.queueType === "RANKED_SOLO_5x5"
    );
    const flexEntry = leagueEntries?.find(
      (e) => e.queueType === "RANKED_FLEX_SR"
    );

    return Response.json({
      account: {
        gameName: account.gameName,
        tagLine: account.tagLine,
        puuid: account.puuid,
      },
      summoner: summoner
        ? {
            level: summoner.summonerLevel,
            profileIconId: summoner.profileIconId,
            profileIconUrl: `https://ddragon.leagueoflegends.com/cdn/${version}/img/profileicon/${summoner.profileIconId}.png`,
          }
        : {
            level: 0,
            profileIconId: 29,
            profileIconUrl: `https://ddragon.leagueoflegends.com/cdn/${version}/img/profileicon/29.png`,
          },
      ranked: {
        solo: soloEntry
          ? {
              tier: soloEntry.tier,
              rank: soloEntry.rank,
              lp: soloEntry.leaguePoints,
              wins: soloEntry.wins,
              losses: soloEntry.losses,
              winrate: Math.round(
                (soloEntry.wins / (soloEntry.wins + soloEntry.losses)) * 100
              ),
              hotStreak: soloEntry.hotStreak,
            }
          : null,
        flex: flexEntry
          ? {
              tier: flexEntry.tier,
              rank: flexEntry.rank,
              lp: flexEntry.leaguePoints,
              wins: flexEntry.wins,
              losses: flexEntry.losses,
              winrate: Math.round(
                (flexEntry.wins / (flexEntry.wins + flexEntry.losses)) * 100
              ),
            }
          : null,
      },
      masteries: masteriesWithNames.map((m) => ({
        championId: m.championId,
        championName: m.championName,
        championIconUrl: `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${m.championName}.png`,
        level: m.championLevel,
        points: m.championPoints,
      })),
      recentMatches: matches.filter(Boolean),
      version,
    });
  } catch (error) {
    console.error("Riot API Error:", error);
    const message =
      error instanceof Error ? error.message : "Erro desconhecido";
    return Response.json({ error: message }, { status: 500 });
  }
}
