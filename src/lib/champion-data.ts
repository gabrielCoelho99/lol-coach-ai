// Static champion data for tier lists, builds and jungle pathing
// In production, this would come from Data Dragon / Community Dragon APIs

export interface ChampionBuild {
  items: string[];
  runes: { primary: string; secondary: string; keystones: string[] };
  skills: string;
  summoners: string[];
}

export interface ChampionData {
  id: string;
  name: string;
  imageUrl: string;
  roles: string[];
  tier: "S+" | "S" | "A" | "B" | "C" | "D";
  winRate: number;
  pickRate: number;
  banRate: number;
  difficulty: "Fácil" | "Médio" | "Difícil";
  builds: {
    popular: ChampionBuild;
    alternative?: ChampionBuild;
  };
  counters: string[];
  synergies: string[];
  junglePath?: {
    route: string[];
    firstClear: string;
    timing: string;
    gankPriority: string;
  };
  tips: string[];
}

// Top champions by role for tier list
export const CHAMPION_DATA: Record<string, ChampionData[]> = {
  Top: [
    {
      id: "darius", name: "Darius", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Darius.png",
      roles: ["Top"], tier: "S", winRate: 52.4, pickRate: 8.1, banRate: 12.3, difficulty: "Fácil",
      builds: {
        popular: { items: ["Trinity Force", "Sterak's Gage", "Dead Man's Plate", "Force of Nature", "Gargoyle Stoneplate"], runes: { primary: "Precision", secondary: "Resolve", keystones: ["Conqueror", "Triumph", "Legend: Tenacity", "Last Stand"] }, skills: "Q > E > W", summoners: ["Flash", "Ghost"] },
        alternative: { items: ["Stridebreaker", "Black Cleaver", "Death's Dance", "Spirit Visage", "Randuin's Omen"], runes: { primary: "Precision", secondary: "Sorcery", keystones: ["Conqueror", "Triumph", "Legend: Tenacity", "Last Stand"] }, skills: "Q > E > W", summoners: ["Flash", "Teleport"] },
      },
      counters: ["Vayne", "Quinn", "Kayle"], synergies: ["Yuumi", "Lulu"],
      tips: ["Stack passiva antes de ultar", "Use E para cancelar dashes", "Ghost é melhor que Teleport em low elo"],
    },
    {
      id: "garen", name: "Garen", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Garen.png",
      roles: ["Top"], tier: "S+", winRate: 53.8, pickRate: 7.4, banRate: 3.2, difficulty: "Fácil",
      builds: {
        popular: { items: ["Stridebreaker", "Mortal Reminder", "Dead Man's Plate", "Force of Nature", "Sterak's Gage"], runes: { primary: "Precision", secondary: "Resolve", keystones: ["Conqueror", "Triumph", "Legend: Tenacity", "Last Stand"] }, skills: "Q > E > W", summoners: ["Flash", "Ignite"] },
      },
      counters: ["Vayne", "Teemo", "Camille"], synergies: ["Yuumi", "Soraka"],
      tips: ["Use W para reduzir burst do inimigo", "Esconda no bush para Q surpresa", "Passiva regenera HP — apenas recue e volte"],
    },
    {
      id: "mordekaiser", name: "Mordekaiser", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Mordekaiser.png",
      roles: ["Top"], tier: "S", winRate: 52.1, pickRate: 6.8, banRate: 8.5, difficulty: "Fácil",
      builds: {
        popular: { items: ["Riftmaker", "Rylai's Crystal Scepter", "Zhonya's Hourglass", "Demonic Embrace", "Spirit Visage"], runes: { primary: "Precision", secondary: "Domination", keystones: ["Conqueror", "Triumph", "Legend: Tenacity", "Last Stand"] }, skills: "Q > E > W", summoners: ["Flash", "Teleport"] },
      },
      counters: ["Fiora", "Vayne", "Gangplank"], synergies: ["Lulu", "Karma"],
      tips: ["Ulte o carry inimigo em teamfights", "E + Q é seu combo principal", "QSS cancela sua ult — foque quem não tem"],
    },
  ],
  Jungle: [
    {
      id: "amumu", name: "Amumu", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Amumu.png",
      roles: ["Jungle"], tier: "S+", winRate: 54.2, pickRate: 5.8, banRate: 4.1, difficulty: "Fácil",
      builds: {
        popular: { items: ["Sunfire Aegis", "Demonic Embrace", "Abyssal Mask", "Thornmail", "Gargoyle Stoneplate"], runes: { primary: "Resolve", secondary: "Precision", keystones: ["Aftershock", "Font of Life", "Conditioning", "Unflinching"] }, skills: "Q > E > W", summoners: ["Flash", "Smite"] },
      },
      counters: ["Lee Sin", "Kindred", "Graves"], synergies: ["Yasuo", "Miss Fortune"],
      junglePath: { route: ["Red Buff", "Krugs", "Raptors", "Wolves", "Blue Buff", "Gromp"], firstClear: "Full clear → Scuttle", timing: "3:15-3:30", gankPriority: "Nível 3 (Q duplo)" },
      tips: ["Dois Q's permitem ganks devastadores", "Ult + Flash é combo reverso poderoso", "Em low elo, full clear e gank é suficiente"],
    },
    {
      id: "warwick", name: "Warwick", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Warwick.png",
      roles: ["Jungle"], tier: "S", winRate: 53.5, pickRate: 6.2, banRate: 5.0, difficulty: "Fácil",
      builds: {
        popular: { items: ["Blade of the Ruined King", "Sundered Sky", "Spirit Visage", "Dead Man's Plate", "Sterak's Gage"], runes: { primary: "Precision", secondary: "Resolve", keystones: ["Lethal Tempo", "Triumph", "Legend: Tenacity", "Last Stand"] }, skills: "Q > W > E", summoners: ["Flash", "Smite"] },
      },
      counters: ["Lillia", "Karthus", "Graves"], synergies: ["Leona", "Nautilus"],
      junglePath: { route: ["Blue Buff", "Gromp", "Wolves", "Raptors", "Red Buff", "Krugs"], firstClear: "3 camps → Gank level 3", timing: "2:45-3:00", gankPriority: "Nível 3 (W blood trail + E fear)" },
      tips: ["W mostra inimigos com HP baixo — siga o rastro", "Segure E para fear mais longo", "Ult pode ser usado para escapar se necessário"],
    },
    {
      id: "vi", name: "Vi", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Vi.png",
      roles: ["Jungle"], tier: "A", winRate: 51.8, pickRate: 5.5, banRate: 3.2, difficulty: "Médio",
      builds: {
        popular: { items: ["Trinity Force", "Sterak's Gage", "Death's Dance", "Guardian Angel", "Black Cleaver"], runes: { primary: "Precision", secondary: "Inspiration", keystones: ["Conqueror", "Triumph", "Legend: Alacrity", "Coup de Grace"] }, skills: "Q > E > W", summoners: ["Flash", "Smite"] },
      },
      counters: ["Elise", "Lee Sin", "Nidalee"], synergies: ["Lux", "Caitlyn"],
      junglePath: { route: ["Blue Buff", "Gromp", "Wolves", "Raptors", "Red Buff", "Krugs"], firstClear: "Full clear → Scuttle/Gank", timing: "3:10-3:25", gankPriority: "Nível 3 (Q dash)" },
      tips: ["Q pode ser seguro para followup pós-flash inimigo", "R não pode ser parado — use no carry", "Resetar AA com E após Q"],
    },
  ],
  Mid: [
    {
      id: "vex", name: "Vex", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Vex.png",
      roles: ["Mid"], tier: "S", winRate: 52.7, pickRate: 4.8, banRate: 6.1, difficulty: "Fácil",
      builds: {
        popular: { items: ["Luden's Tempest", "Shadowflame", "Zhonya's Hourglass", "Rabadon's Deathcap", "Void Staff"], runes: { primary: "Domination", secondary: "Sorcery", keystones: ["Electrocute", "Cheap Shot", "Eyeball Collection", "Ultimate Hunter"] }, skills: "Q > W > E", summoners: ["Flash", "Ignite"] },
      },
      counters: ["Xerath", "Lux", "Ziggs"], synergies: ["Amumu", "Leona"],
      tips: ["Passiva de Fear é seu maior trunfo — controle bem", "Ult para all-in a partir do 6", "Contra assassinos, W defensivo é key"],
    },
    {
      id: "annie", name: "Annie", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Annie.png",
      roles: ["Mid"], tier: "S+", winRate: 54.1, pickRate: 3.6, banRate: 1.8, difficulty: "Fácil",
      builds: {
        popular: { items: ["Luden's Tempest", "Shadowflame", "Zhonya's Hourglass", "Rabadon's Deathcap", "Banshee's Veil"], runes: { primary: "Domination", secondary: "Inspiration", keystones: ["Electrocute", "Cheap Shot", "Eyeball Collection", "Ultimate Hunter"] }, skills: "Q > W > E", summoners: ["Flash", "Ignite"] },
      },
      counters: ["LeBlanc", "Fizz", "Zed"], synergies: ["Jarvan IV", "Amumu"],
      tips: ["Stack passiva com Q em minions (reembolsa mana se mata)", "Flash + R com stun é combo insta-kill", "Tibbers permanece ativo após morte"],
    },
  ],
  ADC: [
    {
      id: "missfortune", name: "Miss Fortune", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/MissFortune.png",
      roles: ["ADC"], tier: "S", winRate: 52.8, pickRate: 9.2, banRate: 5.4, difficulty: "Fácil",
      builds: {
        popular: { items: ["The Collector", "Infinity Edge", "Lord Dominik's Regards", "Rapid Firecannon", "Guardian Angel"], runes: { primary: "Precision", secondary: "Sorcery", keystones: ["Press the Attack", "Presence of Mind", "Legend: Bloodline", "Coup de Grace"] }, skills: "Q > W > E", summoners: ["Flash", "Heal"] },
      },
      counters: ["Draven", "Caitlyn", "Vayne"], synergies: ["Leona", "Nautilus", "Amumu"],
      tips: ["Q ricochete faz dano dobrado no segundo alvo", "Posicione ult atrás do front line", "W reset de movespeed é OP para kiting"],
    },
    {
      id: "jinx", name: "Jinx", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Jinx.png",
      roles: ["ADC"], tier: "S", winRate: 52.3, pickRate: 10.1, banRate: 7.2, difficulty: "Médio",
      builds: {
        popular: { items: ["Kraken Slayer", "Runaan's Hurricane", "Infinity Edge", "Rapid Firecannon", "Lord Dominik's Regards"], runes: { primary: "Precision", secondary: "Sorcery", keystones: ["Lethal Tempo", "Presence of Mind", "Legend: Alacrity", "Coup de Grace"] }, skills: "Q > W > E", summoners: ["Flash", "Heal"] },
      },
      counters: ["Draven", "Lucian", "Tristana"], synergies: ["Lulu", "Thresh", "Nami"],
      tips: ["Alterne entre minigun (single) e rocket (teamfight)", "Passiva de reset após kill — use para cleanup", "Chompers em chokepoints durante objectives"],
    },
  ],
  Support: [
    {
      id: "leona", name: "Leona", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Leona.png",
      roles: ["Support"], tier: "S", winRate: 52.5, pickRate: 7.3, banRate: 8.8, difficulty: "Fácil",
      builds: {
        popular: { items: ["Locket of the Iron Solari", "Knight's Vow", "Zeke's Convergence", "Thornmail", "Redemption"], runes: { primary: "Resolve", secondary: "Inspiration", keystones: ["Aftershock", "Font of Life", "Bone Plating", "Unflinching"] }, skills: "E > Q > W", summoners: ["Flash", "Ignite"] },
      },
      counters: ["Morgana", "Janna", "Zyra"], synergies: ["Miss Fortune", "Jinx", "Draven"],
      tips: ["E + Q lock é 1.75s de CC — ADC mata fácil", "W antes de entrar para absorver dano", "Ult para engage em teamfight — R + E + Q"],
    },
    {
      id: "lulu", name: "Lulu", imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Lulu.png",
      roles: ["Support"], tier: "S+", winRate: 53.4, pickRate: 8.5, banRate: 9.1, difficulty: "Fácil",
      builds: {
        popular: { items: ["Moonstone Renewer", "Staff of Flowing Water", "Redemption", "Ardent Censer", "Mikael's Blessing"], runes: { primary: "Sorcery", secondary: "Resolve", keystones: ["Summon Aery", "Manaflow Band", "Transcendence", "Scorch"] }, skills: "E > W > Q", summoners: ["Flash", "Exhaust"] },
      },
      counters: ["Zyra", "Brand", "Xerath"], synergies: ["Jinx", "Kog'Maw", "Vayne"],
      tips: ["W no aliado = velocidade, W no inimigo = polimorfo", "E + Q combo de poke é forte", "Ult para peel do ADC em teamfights"],
    },
  ],
};

export const ROLES = ["Top", "Jungle", "Mid", "ADC", "Support"] as const;
export type Role = typeof ROLES[number];

export function getChampionsByRole(role: Role): ChampionData[] {
  return CHAMPION_DATA[role] || [];
}

export function getChampionById(id: string): ChampionData | null {
  for (const role of ROLES) {
    const found = CHAMPION_DATA[role].find((c) => c.id === id);
    if (found) return found;
  }
  return null;
}

export function getTierColor(tier: string): string {
  const colors: Record<string, string> = {
    "S+": "text-[#ff7777] bg-[#ff7777]/10 border-[#ff7777]/30",
    S: "text-orange bg-orange/10 border-orange/30",
    A: "text-gold bg-gold/10 border-gold/30",
    B: "text-green bg-green/10 border-green/30",
    C: "text-blue-light bg-blue-light/10 border-blue-light/30",
    D: "text-text-muted bg-card border-border",
  };
  return colors[tier] || colors.D;
}
