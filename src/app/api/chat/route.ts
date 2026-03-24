import { NextRequest } from "next/server";

const SYSTEM_PROMPT = `Você é o LoL Coach AI, um coach profissional e amigável de League of Legends especializado em ajudar jogadores de low elo (Iron até Gold) e iniciantes a melhorarem.

Suas características:
- Sempre responde em português do Brasil
- É motivador mas honesto — aponta erros com gentileza
- Dá respostas práticas e acionáveis, não teóricas
- Usa exemplos específicos (campeões, itens, situações)
- Conhece a meta atual e os patches recentes
- Adapta as respostas ao nível do jogador (low elo)
- Evita jargão sem explicar o que significa

Regras:
- Nunca recomende ferramentas ou softwares que violem os termos da Riot
- Sempre cite múltiplas opções de build/play, nunca "a melhor" única
- Incentive a melhoria individual sobre culpar o time
- Se não souber uma informação específica do patch atual, mencione isso

Contexto do jogador (se disponível):
{playerContext}`;

export async function POST(request: NextRequest) {
  try {
    const { message, history = [], playerContext = "" } = await request.json();

    if (!message) {
      return Response.json({ error: "Mensagem é obrigatória" }, { status: 400 });
    }

    const systemMessage = SYSTEM_PROMPT.replace("{playerContext}", playerContext || "Não disponível");

    const messages = [
      { role: "system", content: systemMessage },
      ...history.slice(-10), // Keep last 10 messages for context
      { role: "user", content: message },
    ];

    const openaiKey = process.env.OPENAI_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    let reply: string;

    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages,
          temperature: 0.8,
          max_tokens: 1000,
        }),
      });

      if (!res.ok) throw new Error("OpenAI API error");
      const data = await res.json();
      reply = data.choices[0]?.message?.content || "Desculpe, não consegui processar.";
    } else if (geminiKey) {
      // Build Gemini chat format
      const geminiContents = messages
        .filter((m) => m.role !== "system")
        .map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));

      // Prepend system prompt as first user message
      geminiContents.unshift({
        role: "user",
        parts: [{ text: `INSTRUÇÕES DO SISTEMA: ${systemMessage}\n\nAgora responda normalmente às mensagens seguintes.` }],
      });
      geminiContents.splice(1, 0, {
        role: "model",
        parts: [{ text: "Entendido! Sou o LoL Coach AI e estou pronto para ajudar. Me pergunte qualquer coisa sobre League of Legends!" }],
      });

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: geminiContents,
            generationConfig: { temperature: 0.8, maxOutputTokens: 1000 },
          }),
        }
      );

      if (!res.ok) throw new Error("Gemini API error");
      const data = await res.json();
      reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Desculpe, não consegui processar.";
    } else {
      // Fallback: local responses for common questions
      reply = getLocalResponse(message);
    }

    return Response.json({ reply });
  } catch (error) {
    console.error("Chat error:", error);
    return Response.json(
      { error: "Erro ao processar mensagem" },
      { status: 500 }
    );
  }
}

function getLocalResponse(message: string): string {
  const msg = message.toLowerCase();

  if (msg.includes("cs") || msg.includes("farm") || msg.includes("creep") || msg.includes("minion")) {
    return `🌾 **Dicas de Farming (CS)**

Para melhorar seu CS no low elo:

1. **Practice Tool**: Antes de jogar ranked, passe 10 min praticando last hit SEM usar habilidades
2. **Regra dos 10 CS/min**: O ideal é 10 CS/min, mas no low elo, 6-7 CS/min já te coloca acima de ~80% dos jogadores
3. **Não perca CS por trades**: Muitos jogadores trocam dano com o inimigo e perdem 3-4 minions. Na maioria dos casos, o gold dos minions vale mais
4. **Farm sob torre**: 2 tower shots + 1 auto em melee, 1 auto + tower shot + 1 auto em ranged (pode variar com AD)
5. **Wave management**: No low elo, foque em slow push + crash na torre antes de roam/recall

Quer que eu detalhe algum desses pontos? 🎮`;
  }

  if (msg.includes("ward") || msg.includes("visão") || msg.includes("vision")) {
    return `👁️ **Dicas de Visão (Vision)**

Visão é o superpoder mais ignorado no low elo:

1. **Compre Control Wards**: Gaste 75g em 1-2 control wards TODA vez que voltar à base
2. **Ward no cooldown**: Sua ward amarela não serve nada no inventário — use assim que tiver carga
3. **Onde wardar**:
   - **Laning**: Arbusto do rio + arbusto da jungle próximo (previne ganks)
   - **Mid game**: Objetivos (Drake/Baron) + entradas da jungle inimiga
   - **Late game**: Baron + caminhos de flank do inimigo
4. **Destrua wards**: Use Oracle Lens (troca no lvl 9) para limpar visão inimiga
5. **Vision Score ideal**: ~1 por minuto de jogo (30min = 30+ vision score)

*"Se você não vê o inimigo, assuma que ele está vindo te matar"* 💡`;
  }

  if (msg.includes("rank") || msg.includes("elo") || msg.includes("subir") || msg.includes("climb")) {
    return `📈 **Como Subir de Elo**

A verdade sobre climbing no low elo:

1. **Pool pequeno**: Jogue 2-3 campeões no máximo. Consistência > variedade
2. **Foque em você**: Mute chat se precisar. Você não vai mudar o jogo dos outros
3. **Morra menos**: A coisa #1 para subir de elo é reduzir mortes. Cada morte dá ~300g + XP pro inimigo
4. **CS é ouro**: 15 CS = 1 kill em gold. Jogadores de low elo ignoram farm pra brigar
5. **Objetivos > Kills**: Drake, Baron, Torres valem mais que kills. Depois de ganhar uma teamfight, vá para o objetivo mais próximo
6. **Aprenda 1 role bem**: Jogar fill não te ajuda a melhorar. Escolha 1 role e domine
7. **Volume**: Jogue pelo menos 3-5 ranked por dia para ter uma amostra significativa

Quer dicas específicas para alguma role ou elo? 🏆`;
  }

  if (msg.includes("build") || msg.includes("item") || msg.includes("runa")) {
    return `🛡️ **Dicas de Build e Runas**

No low elo, builds importam menos do que execução, mas ainda ajudam:

1. **Use sites de referência**: Op.gg, U.gg e Lolalytics mostram as builds com maior winrate
2. **Adapte a build**: Não siga cegamente. Contra AP pesado? Considere Manto/MR mais cedo
3. **Runas**: No low elo, use a runa mais popular (>10% pick rate) no site — ela funciona na maioria dos cenários
4. **Boots importam**: Compre boots cedo. Movimento = posicionamento = menos mortes
5. **Itens anti-heal**: Se o inimigo tem muito sustain (Mundo, Soraka, Aatrox), compre executioners/oblivion orb

Qual campeão está jogando? Posso dar sugestões mais específicas! ⚔️`;
  }

  // Default response
  return `🎮 **LoL Coach AI**

Posso te ajudar com várias coisas sobre League of Legends! Aqui estão alguns tópicos:

- 🌾 **Farming/CS** — Como melhorar last hit e wave management
- 👁️ **Visão** — Onde wardar e como usar vision score
- 📈 **Subir de Elo** — Estratégias para climbing
- 🛡️ **Builds** — Itens e runas
- ⚔️ **Matchups** — Como jogar contra campeões difíceis
- 🗺️ **Macro** — Rotações, objetivos, wave management
- 🎯 **Champions** — Quais campeões jogar no seu elo

Pergunte qualquer coisa! Estou aqui pra te ajudar a melhorar. 💪

*Dica: Para análises mais avançadas, adicione sua API key do OpenAI ou Gemini no .env.local*`;
}
