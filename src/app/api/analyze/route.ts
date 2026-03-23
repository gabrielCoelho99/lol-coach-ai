import { NextRequest } from "next/server";

// AI Analysis prompt builder for match data
function buildAnalysisPrompt(matchData: Record<string, unknown>): string {
  const stats = matchData.stats as Record<string, unknown>;
  const deaths = matchData.deaths as Record<string, unknown>;
  const combat = matchData.combat as Record<string, unknown>;
  const player = matchData.player as Record<string, unknown>;
  const objectives = matchData.objectives as Record<string, { kills: number; first: boolean }> | null;

  return `Você é um coach profissional de League of Legends especializado em ajudar jogadores de low elo (Iron até Gold) a melhorarem.

Analise a seguinte partida e forneça um relatório de coaching em português do Brasil. Seja direto, prático e motivador.

## Dados da Partida:
- **Campeão:** ${player.champion} (${player.role})
- **Resultado:** ${matchData.win ? "VITÓRIA" : "DERROTA"}
- **Duração:** ${matchData.gameDuration}
- **Modo:** ${matchData.gameMode}

## Estatísticas:
- **KDA:** ${stats.kills}/${stats.deaths}/${stats.assists} (${stats.kda})
- **CS:** ${stats.cs} (${stats.csPerMin}/min)
- **Vision Score:** ${stats.visionScore} (${stats.wardsPlaced} wards, ${stats.controlWardsPlaced} control wards)
- **Gold:** ${stats.goldEarned} (${stats.goldPerMin}/min)
- **Dano:** ${stats.totalDamage} (${stats.damagePerMin}/min)
- **Dano Recebido:** ${stats.totalDamageTaken}
- **Kill Participation:** ${stats.killParticipation}%
- **Eficiência de Gold:** ${stats.damagePerGold} dano/gold

## Mortes:
- **Total:** ${deaths.totalDeaths}
- **% Tempo Morto:** ${deaths.percentTimeDead}%
- **Maior tempo vivo:** ${deaths.longestLife}s

## Combate:
- Double Kills: ${combat.doubleKills}, Triple Kills: ${combat.tripleKills}
- Penta Kills: ${combat.pentaKills}
- First Blood: ${combat.firstBlood ? "Sim" : "Não"}

## Objetivos do Time:
${objectives ? `- Torres: ${objectives.tower?.kills || 0}
- Dragões: ${objectives.dragon?.kills || 0}
- Barões: ${objectives.baron?.kills || 0}
- Heralds: ${objectives.riftHerald?.kills || 0}` : "Dados não disponíveis"}

---

Forneça o relatório no seguinte formato JSON:
{
  "rating": "A/B/C/D/F (nota geral da performance)",
  "summary": "resumo de 1-2 frases da performance",
  "strengths": ["lista de 2-3 pontos fortes"],
  "weaknesses": ["lista de 2-3 pontos fracos"],
  "tips": [
    {
      "category": "Farming/Vision/Deaths/Build/Objectives/Posicionamento",
      "title": "título curto da dica",
      "description": "explicação detalhada e acionável de como melhorar (2-3 frases)",
      "priority": "alta/média/baixa"
    }
  ],
  "challengeForNext": "um desafio específico para a próxima partida (ex: 'Coloque pelo menos 10 wards')"
}

Responda APENAS com o JSON, sem markdown ou texto adicional.`;
}

export async function POST(request: NextRequest) {
  try {
    const matchData = await request.json();

    if (!matchData || !matchData.stats) {
      return Response.json(
        { error: "Dados da partida são obrigatórios" },
        { status: 400 }
      );
    }

    const prompt = buildAnalysisPrompt(matchData);

    // Try OpenAI first, fall back to a structured analysis
    const openaiKey = process.env.OPENAI_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    let analysis;

    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7,
          max_tokens: 1500,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const content = data.choices[0]?.message?.content || "";
        try {
          analysis = JSON.parse(content.replace(/```json\n?|\n?```/g, "").trim());
        } catch {
          analysis = generateLocalAnalysis(matchData);
        }
      } else {
        analysis = generateLocalAnalysis(matchData);
      }
    } else if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 1500 },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const content =
          data.candidates?.[0]?.content?.parts?.[0]?.text || "";
        try {
          analysis = JSON.parse(content.replace(/```json\n?|\n?```/g, "").trim());
        } catch {
          analysis = generateLocalAnalysis(matchData);
        }
      } else {
        analysis = generateLocalAnalysis(matchData);
      }
    } else {
      // No AI key available, generate local analysis
      analysis = generateLocalAnalysis(matchData);
    }

    return Response.json(analysis);
  } catch (error) {
    console.error("Analysis error:", error);
    return Response.json(
      { error: "Erro ao gerar análise" },
      { status: 500 }
    );
  }
}

// Fallback: rule-based analysis when no AI API key is available
function generateLocalAnalysis(matchData: Record<string, unknown>) {
  const stats = matchData.stats as Record<string, number | string>;
  const deaths = matchData.deaths as Record<string, number>;
  const player = matchData.player as Record<string, string>;

  const csPerMin = parseFloat(stats.csPerMin as string);
  const kda = stats.kda === "Perfect" ? 99 : parseFloat(stats.kda as string);
  const visionScore = stats.visionScore as number;
  const killPart = stats.killParticipation as number;
  const deathCount = deaths.totalDeaths;
  const percentDead = deaths.percentTimeDead;

  // Calculate rating
  let score = 0;
  if (csPerMin >= 7) score += 3;
  else if (csPerMin >= 5) score += 2;
  else if (csPerMin >= 3) score += 1;

  if (kda >= 4) score += 3;
  else if (kda >= 2.5) score += 2;
  else if (kda >= 1.5) score += 1;

  if (visionScore >= 25) score += 2;
  else if (visionScore >= 15) score += 1;

  if (killPart >= 60) score += 2;
  else if (killPart >= 40) score += 1;

  if (deathCount <= 3) score += 2;
  else if (deathCount <= 5) score += 1;

  if (matchData.win) score += 1;

  const ratings = ["F", "D", "D", "C", "C", "B", "B", "A", "A", "A+", "S", "S+", "S+"];
  const rating = ratings[Math.min(score, ratings.length - 1)];

  // Build strengths
  const strengths: string[] = [];
  if (csPerMin >= 6) strengths.push(`Farming excelente: ${csPerMin} CS/min`);
  if (kda >= 3) strengths.push(`KDA sólido: ${stats.kda}`);
  if (visionScore >= 20) strengths.push(`Boa visão de mapa: ${visionScore} vision score`);
  if (killPart >= 60) strengths.push(`Alta participação nas lutas: ${killPart}%`);
  if (deathCount <= 3) strengths.push(`Poucas mortes: apenas ${deathCount}`);
  if (strengths.length === 0) strengths.push("Conseguiu completar a partida — cada jogo é aprendizado!");

  // Build weaknesses
  const weaknesses: string[] = [];
  if (csPerMin < 5) weaknesses.push(`CS baixo: ${csPerMin}/min (ideal: 7+)`);
  if (deathCount > 6) weaknesses.push(`Muitas mortes: ${deathCount} (${percentDead}% do tempo morto)`);
  if (visionScore < 10) weaknesses.push(`Vision score baixo: ${visionScore} (usar mais wards!)`);
  if (killPart < 40) weaknesses.push(`Participação em kills baixa: ${killPart}%`);
  if (weaknesses.length === 0) weaknesses.push("Sem pontos fracos críticos nesta partida");

  // Build tips
  const tips: { category: string; title: string; description: string; priority: string }[] = [];

  if (csPerMin < 6) {
    tips.push({
      category: "Farming",
      title: "Melhore seu CS",
      description: `Você está fazendo ${csPerMin} CS/min. No seu elo, 6+ CS/min já te coloca acima da média. Pratique 10 minutos no Practice Tool antes de jogar ranked, focando apenas em last hit sem usar habilidades.`,
      priority: csPerMin < 4 ? "alta" : "média",
    });
  }

  if (deathCount > 5) {
    tips.push({
      category: "Deaths",
      title: "Reduza suas mortes",
      description: `Você morreu ${deathCount} vezes e ficou ${percentDead}% do tempo morto. Regra simples: antes de engajar, conte quantos inimigos estão visíveis no mapa. Se menos de 3, recue. Cada morte é ~30s de XP e gold perdido.`,
      priority: "alta",
    });
  }

  if (visionScore < 15) {
    tips.push({
      category: "Vision",
      title: "Coloque mais wards",
      description: `Seu vision score foi ${visionScore}. Compre pelo menos 2 Control Wards por jogo e use sua ward amarela no cooldown. Visão = informação = menos mortes = mais gold.`,
      priority: deathCount > 4 ? "alta" : "média",
    });
  }

  if (killPart < 50) {
    tips.push({
      category: "Posicionamento",
      title: "Participe mais das lutas",
      description: `Sua kill participation foi ${killPart}%. Fique de olho no minimap e pinge quando inimigos sumirem. Estar presente nas teamfights é mais importante que pegar 2-3 minions a mais.`,
      priority: "média",
    });
  }

  if (tips.length === 0) {
    tips.push({
      category: "Geral",
      title: "Continue assim!",
      description: "Sua performance foi sólida nesta partida. Foque em manter a consistência e aplicar os mesmos conceitos nos próximos jogos.",
      priority: "baixa",
    });
  }

  // Challenge
  let challenge = "Morra no máximo 4 vezes na próxima partida";
  if (csPerMin < 5) challenge = `Faça pelo menos ${Math.ceil(csPerMin + 1.5)} CS/min na próxima partida`;
  else if (visionScore < 10) challenge = "Coloque pelo menos 10 wards na próxima partida";
  else if (deathCount > 6) challenge = `Morra no máximo ${Math.max(3, deathCount - 3)} vezes na próxima partida`;

  const summary = matchData.win
    ? `Vitória sólida com ${player.champion}. ${strengths[0]}.`
    : `Derrota com ${player.champion}, mas com oportunidades de melhoria. ${weaknesses[0]}.`;

  return {
    rating,
    summary,
    strengths: strengths.slice(0, 3),
    weaknesses: weaknesses.slice(0, 3),
    tips: tips.slice(0, 4),
    challengeForNext: challenge,
  };
}
