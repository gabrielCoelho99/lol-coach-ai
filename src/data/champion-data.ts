export interface Item {
  id: string;
  name: string;
  iconUrl: string;
}

export interface ChampionBuild {
  coreItems: Item[];
  situationalItems: Item[];
  boots: Item;
  skillOrder: string[];
  runes: {
    primary: string;
    secondary: string;
    shards: string[];
  };
}

export interface Champion {
  id: string;
  name: string;
  title: string;
  role: "Top" | "Jungle" | "Mid" | "ADC" | "Support";
  tier: "S+" | "S" | "A" | "B" | "C" | "D";
  winRate: number;
  pickRate: number;
  banRate: number;
  imageUrl: string;
  difficulty: 1 | 2 | 3;
  builds: {
    popular: ChampionBuild;
    alternative?: ChampionBuild;
  };
  junglePathing?: string[]; // Arrays of camps to take
  matchups: {
    bestAgainst: string[];
    worstAgainst: string[];
  };
  coachTips: string[];
}

// Mocked data based on current meta
export const CHAMPIONS_DATA: Champion[] = [
  {
    id: "aatrox",
    name: "Aatrox",
    title: "A Espada Darkin",
    role: "Top",
    tier: "S",
    winRate: 51.2,
    pickRate: 12.5,
    banRate: 15.3,
    imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/Aatrox.png",
    difficulty: 2,
    builds: {
      popular: {
        coreItems: [
          { id: "3053", name: "Sinal de Sterak", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3053.png" },
          { id: "3156", name: "Foco do Vazio", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3156.png" },
          { id: "6630", name: "Ruptor Divino", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/6630.png" } // placeholder ids
        ],
        situationalItems: [
          { id: "3065", name: "Semblante Espiritual", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3065.png" }
        ],
        boots: { id: "3047", name: "Passos de Mercúrio", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3047.png" },
        skillOrder: ["Q", "E", "W"],
        runes: {
          primary: "Conquistador",
          secondary: "Determinação",
          shards: ["Force", "Force", "Armor"]
        }
      }
    },
    matchups: {
      bestAgainst: ["Sion", "Nasus"],
      worstAgainst: ["Fiora", "Irelia"]
    },
    coachTips: [
      "No nível 1, não seja muito agressivo. Aatrox brilha no nível 4 e 5.",
      "Sempre mire o Q1 de forma a forçar o inimigo a recuar ou tomar o dano no limite."
    ]
  },
  {
    id: "jarvaniv",
    name: "Jarvan IV",
    title: "O Exemplo de Demacia",
    role: "Jungle",
    tier: "S+",
    winRate: 52.8,
    pickRate: 8.9,
    banRate: 5.1,
    imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/JarvanIV.png",
    difficulty: 1,
    junglePathing: ["Red", "Krugs", "Raptors", "Gank Mid", "Scuttle"],
    builds: {
      popular: {
        coreItems: [
          { id: "6631", name: "Hemodrenário", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/6631.png" },
          { id: "3071", name: "Cutelo Negro", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3071.png" }
        ],
        situationalItems: [],
        boots: { id: "3047", name: "Passos de Mercúrio", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3047.png" },
        skillOrder: ["Q", "E", "W"],
        runes: {
          primary: "Conquistador",
          secondary: "Inspiração",
          shards: ["AS", "Force", "Armor"]
        }
      }
    },
    matchups: {
      bestAgainst: ["Nidalee", "Evelynn"],
      worstAgainst: ["Xin Zhao", "Lee Sin"]
    },
    coachTips: [
      "Faça ganks rápidos. Pular sobre as wards no nível 2 é uma especialidade dele.",
      "Lembre-se de ativar o W quando estiver no meio de vários inimigos para maximizar o escudo."
    ]
  },
  {
    id: "ahri",
    name: "Ahri",
    title: "A Raposa de Nove Caudas",
    role: "Mid",
    tier: "S",
    winRate: 50.5,
    pickRate: 15.2,
    banRate: 8.4,
    imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/Ahri.png",
    difficulty: 2,
    builds: {
      popular: {
        coreItems: [
          { id: "6655", name: "Tormenta de Luden", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/6655.png" },
          { id: "4288", name: "Chama Sombria", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/4288.png" }
        ],
        situationalItems: [],
        boots: { id: "3020", name: "Sapatos do Feiticeiro", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3020.png" },
        skillOrder: ["Q", "W", "E"],
        runes: {
          primary: "Eletrocutar",
          secondary: "Feitiçaria",
          shards: ["Force", "Force", "MR"]
        }
      }
    },
    matchups: {
      bestAgainst: ["Lux", "Veigar"],
      worstAgainst: ["Yasuo", "Zed"]
    },
    coachTips: [
      "Ahri é fraca antes do 6. Evite trocar 1v1 até ter certeza que acertará o E.",
      "Sua passiva te mantém na rota. Use Q nas waves para se curar quando necessário."
    ]
  },
  {
    id: "jinx",
    name: "Jinx",
    title: "O Gatilho Desenfreado",
    role: "ADC",
    tier: "A",
    winRate: 50.1,
    pickRate: 18.2,
    banRate: 2.4,
    imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/Jinx.png",
    difficulty: 2,
    builds: {
      popular: {
        coreItems: [
          { id: "6672", name: "Mata-Cráquens", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/6672.png" },
          { id: "3085", name: "Furacão de Runaan", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3085.png" }
        ],
        situationalItems: [],
        boots: { id: "3006", name: "Grevas do Berserker", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3006.png" },
        skillOrder: ["Q", "W", "E"],
        runes: {
          primary: "Ritmo Fatal",
          secondary: "Inspiração",
          shards: ["AS", "Force", "Armor"]
        }
      }
    },
    matchups: {
      bestAgainst: ["Ezreal", "Vayne"],
      worstAgainst: ["Lucian", "Draven"]
    },
    coachTips: [
      "Não abuse dos foguetes (Q) cedo, pois drenam muita mana.",
      "Você precisa da sua passiva para brilhar nas teamfights; aguarde o momento certo para entrar."
    ]
  },
  {
    id: "thresh",
    name: "Thresh",
    title: "O Guardião das Correntes",
    role: "Support",
    tier: "S+",
    winRate: 51.0,
    pickRate: 20.1,
    banRate: 18.0,
    imageUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/Thresh.png",
    difficulty: 3,
    builds: {
      popular: {
        coreItems: [
          { id: "3190", name: "Medalhão dos Solari", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3190.png" },
          { id: "3050", name: "Convergência de Zeke", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3050.png" }
        ],
        situationalItems: [],
        boots: { id: "3117", name: "Botas da Mobilidade", iconUrl: "https://ddragon.leagueoflegends.com/cdn/14.5.1/img/item/3117.png" },
        skillOrder: ["Q", "E", "W"],
        runes: {
          primary: "Pós-choque",
          secondary: "Inspiração",
          shards: ["CDR", "Armor", "Armor"]
        }
      }
    },
    matchups: {
      bestAgainst: ["Leona", "Nautilus"],
      worstAgainst: ["Morgana", "Zyra"]
    },
    coachTips: [
      "Use seu E (Esfolar) antes do Q (Sentença) para garantir que não vai errar a corrente.",
      "A lanterna não é apenas para engages. Use-a para coletar almas remotamente ou dar visão."
    ]
  }
];
