// Riot API configuration and helper functions

const RIOT_API_KEY = process.env.RIOT_API_KEY!;

// Regional routing values
const REGIONS = {
  BR1: "br1.api.riotgames.com",
  NA1: "na1.api.riotgames.com",
  EUW1: "euw1.api.riotgames.com",
  EUN1: "eun1.api.riotgames.com",
  KR: "kr.api.riotgames.com",
  JP1: "jp1.api.riotgames.com",
  LA1: "la1.api.riotgames.com",
  LA2: "la2.api.riotgames.com",
  OC1: "oc1.api.riotgames.com",
  TR1: "tr1.api.riotgames.com",
  RU: "ru.api.riotgames.com",
} as const;

// Continental routing for match-v5 and account-v1
const CONTINENTS = {
  AMERICAS: "americas.api.riotgames.com", // NA, BR, LA1, LA2
  EUROPE: "europe.api.riotgames.com", // EUW, EUN, TR, RU
  ASIA: "asia.api.riotgames.com", // KR, JP
  SEA: "sea.api.riotgames.com", // OC1
} as const;

export type Region = keyof typeof REGIONS;
export type Continent = keyof typeof CONTINENTS;

// Map regions to continents
const REGION_TO_CONTINENT: Record<Region, Continent> = {
  BR1: "AMERICAS",
  NA1: "AMERICAS",
  LA1: "AMERICAS",
  LA2: "AMERICAS",
  EUW1: "EUROPE",
  EUN1: "EUROPE",
  TR1: "EUROPE",
  RU: "EUROPE",
  KR: "ASIA",
  JP1: "ASIA",
  OC1: "SEA",
};

// Riot API fetch wrapper
async function riotFetch<T>(url: string): Promise<T> {
  console.log(`[Riot API] Fetching: ${url}`);
  const res = await fetch(url, {
    headers: {
      "X-Riot-Token": RIOT_API_KEY,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const errorBody = await res.text();
    console.error(`[Riot API] Error ${res.status}: ${errorBody}`);
    throw new Error(
      `Riot API Error (${res.status}): ${res.statusText} - ${errorBody}`
    );
  }

  return res.json();
}

// Safe fetch that returns null instead of throwing
export async function safeFetch<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch (error) {
    console.warn(`[Riot API] Non-critical fetch failed:`, error);
    return null;
  }
}

// === Account V1 ===
export interface RiotAccount {
  puuid: string;
  gameName: string;
  tagLine: string;
}

export async function getAccountByRiotId(
  gameName: string,
  tagLine: string,
  continent: Continent = "AMERICAS"
): Promise<RiotAccount> {
  const host = CONTINENTS[continent];
  return riotFetch<RiotAccount>(
    `https://${host}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`
  );
}

// === Summoner V4 ===
export interface Summoner {
  id: string;
  accountId: string;
  puuid: string;
  profileIconId: number;
  revisionDate: number;
  summonerLevel: number;
}

export async function getSummonerByPuuid(
  puuid: string,
  region: Region = "BR1"
): Promise<Summoner> {
  const host = REGIONS[region];
  return riotFetch<Summoner>(
    `https://${host}/lol/summoner/v4/summoners/by-puuid/${puuid}`
  );
}

// === League V4 ===
export interface LeagueEntry {
  leagueId: string;
  summonerId: string;
  queueType: string;
  tier: string;
  rank: string;
  leaguePoints: number;
  wins: number;
  losses: number;
  hotStreak: boolean;
  veteran: boolean;
  freshBlood: boolean;
  inactive: boolean;
}

export async function getLeagueEntries(
  summonerId: string,
  region: Region = "BR1"
): Promise<LeagueEntry[]> {
  const host = REGIONS[region];
  return riotFetch<LeagueEntry[]>(
    `https://${host}/lol/league/v4/entries/by-summoner/${summonerId}`
  );
}

// === Champion Mastery V4 ===
export interface ChampionMastery {
  championId: number;
  championLevel: number;
  championPoints: number;
  lastPlayTime: number;
  championPointsSinceLastLevel: number;
  championPointsUntilNextLevel: number;
}

export async function getChampionMasteries(
  puuid: string,
  region: Region = "BR1",
  count: number = 10
): Promise<ChampionMastery[]> {
  const host = REGIONS[region];
  return riotFetch<ChampionMastery[]>(
    `https://${host}/lol/champion-mastery/v4/champion-masteries/by-puuid/${puuid}/top?count=${count}`
  );
}

// === Match V5 ===
export async function getMatchIds(
  puuid: string,
  continent: Continent = "AMERICAS",
  count: number = 20,
  queue?: number,
  type?: string
): Promise<string[]> {
  const host = CONTINENTS[continent];
  const params = new URLSearchParams({ count: count.toString() });
  if (queue) params.set("queue", queue.toString());
  if (type) params.set("type", type);

  return riotFetch<string[]>(
    `https://${host}/lol/match/v5/matches/by-puuid/${puuid}/ids?${params}`
  );
}

export interface MatchParticipant {
  puuid: string;
  summonerName: string;
  riotIdGameName: string;
  riotIdTagline: string;
  championId: number;
  championName: string;
  teamId: number;
  win: boolean;
  kills: number;
  deaths: number;
  assists: number;
  totalMinionsKilled: number;
  neutralMinionsKilled: number;
  visionScore: number;
  wardsPlaced: number;
  wardsKilled: number;
  controlWardsPlaced: number;
  goldEarned: number;
  goldSpent: number;
  totalDamageDealtToChampions: number;
  totalDamageTaken: number;
  damageDealtToObjectives: number;
  damageDealtToTurrets: number;
  turretKills: number;
  dragonKills: number;
  baronKills: number;
  firstBloodKill: boolean;
  firstTowerKill: boolean;
  item0: number;
  item1: number;
  item2: number;
  item3: number;
  item4: number;
  item5: number;
  item6: number;
  summoner1Id: number;
  summoner2Id: number;
  role: string;
  lane: string;
  individualPosition: string;
  teamPosition: string;
  champLevel: number;
  spell1Casts: number;
  spell2Casts: number;
  spell3Casts: number;
  spell4Casts: number;
  timePlayed: number;
  totalTimeSpentDead: number;
  longestTimeSpentLiving: number;
  doubleKills: number;
  tripleKills: number;
  quadraKills: number;
  pentaKills: number;
}

export interface MatchTeam {
  teamId: number;
  win: boolean;
  objectives: {
    baron: { first: boolean; kills: number };
    champion: { first: boolean; kills: number };
    dragon: { first: boolean; kills: number };
    inhibitor: { first: boolean; kills: number };
    riftHerald: { first: boolean; kills: number };
    tower: { first: boolean; kills: number };
  };
}

export interface MatchData {
  metadata: {
    dataVersion: string;
    matchId: string;
    participants: string[];
  };
  info: {
    gameCreation: number;
    gameDuration: number;
    gameMode: string;
    gameType: string;
    gameVersion: string;
    mapId: number;
    queueId: number;
    participants: MatchParticipant[];
    teams: MatchTeam[];
  };
}

export async function getMatch(
  matchId: string,
  continent: Continent = "AMERICAS"
): Promise<MatchData> {
  const host = CONTINENTS[continent];
  return riotFetch<MatchData>(
    `https://${host}/lol/match/v5/matches/${matchId}`
  );
}

// === Data Dragon ===
const DDRAGON_BASE = "https://ddragon.leagueoflegends.com";

export async function getLatestVersion(): Promise<string> {
  const versions = await fetch(`${DDRAGON_BASE}/api/versions.json`).then((r) =>
    r.json()
  );
  return versions[0];
}

export function getChampionIconUrl(version: string, championName: string) {
  return `${DDRAGON_BASE}/cdn/${version}/img/champion/${championName}.png`;
}

export function getItemIconUrl(version: string, itemId: number) {
  return `${DDRAGON_BASE}/cdn/${version}/img/item/${itemId}.png`;
}

export function getProfileIconUrl(version: string, iconId: number) {
  return `${DDRAGON_BASE}/cdn/${version}/img/profileicon/${iconId}.png`;
}

export function getSummonerSpellIconUrl(version: string, spellName: string) {
  return `${DDRAGON_BASE}/cdn/${version}/img/spell/${spellName}.png`;
}

// Champion data
export interface ChampionData {
  [key: string]: {
    id: string;
    key: string;
    name: string;
    title: string;
    image: { full: string };
  };
}

export async function getChampionData(
  version: string
): Promise<ChampionData> {
  const data = await fetch(
    `${DDRAGON_BASE}/cdn/${version}/data/pt_BR/champion.json`
  ).then((r) => r.json());
  return data.data;
}

// Get champion name by ID
export async function getChampionNameById(
  championId: number,
  version: string
): Promise<string> {
  const champions = await getChampionData(version);
  const champ = Object.values(champions).find(
    (c) => parseInt(c.key) === championId
  );
  return champ?.id || "Unknown";
}

// === Helpers ===
export function getContinentForRegion(region: Region): Continent {
  return REGION_TO_CONTINENT[region];
}

export function getTierColor(tier: string): string {
  const colors: Record<string, string> = {
    IRON: "#6b6b6b",
    BRONZE: "#a0522d",
    SILVER: "#c0c0c0",
    GOLD: "#ffd700",
    PLATINUM: "#1a9988",
    EMERALD: "#50c878",
    DIAMOND: "#b9f2ff",
    MASTER: "#9b59b6",
    GRANDMASTER: "#e74c3c",
    CHALLENGER: "#f1c40f",
  };
  return colors[tier.toUpperCase()] || "#ffffff";
}

export function formatGameDuration(seconds: number): string {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

export function calculateKDA(
  kills: number,
  deaths: number,
  assists: number
): string {
  if (deaths === 0) return "Perfect";
  return ((kills + assists) / deaths).toFixed(2);
}

export function calculateCSPerMin(
  totalMinions: number,
  neutralMinions: number,
  gameDurationSeconds: number
): string {
  const totalCS = totalMinions + neutralMinions;
  const minutes = gameDurationSeconds / 60;
  return (totalCS / minutes).toFixed(1);
}

// Queue IDs
export const QUEUE_TYPES: Record<number, string> = {
  420: "Ranked Solo/Duo",
  440: "Ranked Flex",
  400: "Normal Draft",
  430: "Normal Blind",
  450: "ARAM",
  700: "Clash",
  900: "URF",
  1020: "One for All",
};
