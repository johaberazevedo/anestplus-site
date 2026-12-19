import { isTopic, topicReply } from "./catalog";
import { available, cleanContext, followUps, option, permitted, prompts, type GeneralChoice, type GeneralContext } from "./dialogue";
import { generalTopics, reservedReply, type TopicId } from "./knowledge";
import { normalizeGeneral, requestedAction } from "./language";
import { incidents } from "./protection";
import { facts, route, type Decision } from "./routing";

export { getGeneralMenu, type GeneralChoice, type GeneralContext } from "./dialogue";

export type GeneralTurn = Readonly<{
  intent: TopicId | "anest_dashboard_login_producao" | "anest_dashboard_triagem" | "fora" | "social";
  reply: string;
  detail?: string;
  example?: string;
  reset?: true;
  suggestions: readonly GeneralChoice[];
  context: GeneralContext;
}>;

function social(reply: string, context: GeneralContext): GeneralTurn {
  return { intent: "social", reply, context, suggestions: available(context).map(option) };
}

function respond(decision: Decision, previous: GeneralContext, t = ""): GeneralTurn {
  if (decision === "reserved") return {
    intent: "anest_dashboard_login_producao", reply: reservedReply, suggestions: [], context: {},
  };
  const known = facts(t, previous);
  if (decision === "outside") return {
    intent: "fora", reply: "Posso ajudar com o uso do Anest+. Você precisa localizar uma ficha, conferir um envio ou acessar sua conta?",
    suggestions: [], context: known.resident ? { resident: true } : {},
  };
  const key = permitted(decision, known) ? decision : "residente";
  if (!isTopic(key)) {
    const again = key === previous.pending;
    const context: GeneralContext = {
      ...known, pending: key,
      ...(key === "geral" || again ? { misses: previous.misses ? 2 : 1 } : {}),
    };
    let reply = prompts[key].question;
    if (context.misses === 2) reply = "Ainda não identifiquei a etapa. Escolha uma opção ou procure o atendimento humano. Não envie dados da ficha.";
    else if (key === "visibilidade" && known.device) {
      reply = known.device === "computador"
        ? "Confirme primeiro a sincronização. Baixe o PDF no Dashboard e abra Imprimir no leitor do computador. A impressora aparece na lista de destinos?"
        : "Confirme primeiro a sincronização. Abra o PDF, toque em Compartilhar, depois em Imprimir e em Selecionar Impressora. O equipamento aparece na lista?";
    }
    return { intent: "anest_dashboard_triagem", reply, context, suggestions: available(context).map(option) };
  }

  const answer = topicReply(key);
  const exposure = (previous.last === "exposicao" || previous.exposure) &&
    ["contato", "relato", "privacidade", "print"].includes(key);
  const context: GeneralContext = {
    ...(incidents.has(key) || exposure ? {} : known),
    ...(known.resident && { resident: true }),
    ...(exposure && { exposure: true }),
    last: key,
  };
  const result: GeneralTurn = { ...answer, context, suggestions: available(context).map(option) };
  const follow = followUps[key];
  if (follow) return { ...result, reply: follow.question, detail: answer.reply };
  if (key === "data" && /ontem.*hoje|hoje.*ontem/.test(t)) {
    return { ...result, reply: "Se o procedimento começou ontem, selecione a data de ontem e clique em Buscar novamente. Se a linha já aparecer, abra as versões para conferir o último envio.", detail: answer.reply };
  }
  if (key === "confirmou_falta" && (previous.last === key || /ja (?:conferi|revisei|verifiquei|olhei)|mesmo assim|continua ausente/.test(t))) {
    return { ...result, reply: "Se já conferiu hospital, CRM, data de início, nova busca e versões, procure primeiro a responsável pelo faturamento. Com o envio confirmado, não reexporte por conta própria.", detail: answer.reply };
  }
  if (key === "completo") {
    if (/(?:quais|que|quais sao os) (?:dados|informacoes)|o que (?:vai|leva|vem|inclui|transfere)/.test(t)) return result;
    return { ...result, reply: "Em outro aparelho, use Transferir via QR e escolha Caso completo. O residente entrega a ficha sem assinar nem enviar. O preceptor recebe, revisa, assina no próprio perfil e exporta.", detail: answer.reply };
  }
  if (key === "contato" && exposure) {
    return { ...result, reply: "Comunique imediatamente o responsável local pelo canal institucional. Informe em que tela surgiu o registro indevido, sem enviar nomes, imagens nem dados da ficha. Mantenha a visualização interrompida." };
  }
  if (key === "corrigir" && /nao (?:assinei|esta assinad|foi assinad)|antes de assinar|sem assinar/.test(t)) return result;
  if (key === "corrigir" && /ja (?:assinei|exportei|enviei)|assinei|assinada/.test(t)) {
    return { ...result, reply: "Preserve a original e use Copiar caso. O anestesiologista responsável revisa a cópia, corrige, assina e exporta novamente. Confira a sincronização e faça uma nova busca no Dashboard.", detail: answer.reply };
  }
  if (key === "residente" && !/confirmar envio|confirmacao/.test(t)) {
    if (previous.resident && /assinar|exportar|subir|enviar/.test(t)) {
      return { ...result, reply: "Mesmo com autorização do preceptor, o residente não deve assinar nem enviar a ficha ao sistema institucional. Deixe a ficha sem assinatura para o preceptor revisar, assinar e exportar pelo próprio perfil.", detail: answer.reply };
    }
    return { ...result, reply: answer.reply.replace("Selecione Cancelar.", "Se a confirmação de envio estiver aberta, selecione Cancelar.") };
  }
  if (key === "passagem_saida" && /escrev|texto|relat|descric/.test(t)) {
    return { ...result, reply: "Na descrição, basta registrar a passagem e a hora. Use, por exemplo, “Passo o plantão às 13h”. Deixe o término do procedimento em branco e use o QR Passagem. Assine e exporte sua ficha.", detail: answer.reply };
  }
  if (key === "destino") {
    return { ...result, reply: "Destino acrescenta texto à descrição da ficha. Para passar o caso a outro aparelho, use Transferir via QR. A opção Transferência na descrição serve para preparar o texto.", detail: answer.reply };
  }
  if (answer.detail && ["copiar_caso", "pre", "agrupar", "totais"].includes(key)) {
    return { ...result, reply: answer.reply + " " + answer.detail, detail: undefined };
  }
  if (key === "impressora" || key === "fila") {
    return { ...result, reply: "Primeiro sincronize e confira o aviso de envio. " + answer.reply };
  }
  if (key === "passagem_painel" && /duplic|mesmo procedimento/.test(t)) {
    return { ...result, reply: "Confira se houve passagem de plantão. Nesse caso, cada anestesiologista assina e exporta a própria ficha. Preserve os dois envios.", detail: answer.reply };
  }
  if (key === "destino_sync") {
    return { ...result, reply: "Se o aviso menciona apenas a sua conta, ele não confirma o envio ao hospital. Confira no resumo se a unidade também aparece na confirmação e consulte o painel correspondente.", detail: answer.reply };
  }
  if (key === "pro_destino") {
    return { ...result, reply: "A confirmação só da conta não garante o envio ao hospital. Veja se o aviso menciona também a unidade e confira o painel correspondente. O aviso do Pro, sozinho, não confirma a presença no Dashboard hospitalar que pede CRM.", detail: answer.reply };
  }
  if (key === "escopo") {
    return { ...result, reply: "Posso orientar você. Não tenho acesso às fichas e não executo buscas, cópias, downloads, alterações, envios ou retiradas.", detail: answer.reply };
  }
  return result;
}

// Chamador fornece apenas o contexto da última resposta, sem dados do painel.
export function getGeneralReply(message: string, previous: GeneralContext = {}): GeneralTurn {
  const ctx = cleanContext(previous);
  if (message.length > 1200) return respond(ctx.exposure || ctx.last === "exposicao" ? "exposicao" : "geral", ctx);
  const normalized = normalizeGeneral(message);
  if (/^(?:reiniciar|recomecar|nova conversa|encerrar|limpar conversa)$/.test(normalized)) {
    return { ...social("Conversa encerrada.", {}), reset: true };
  }
  if (/^(?:cancelar|cancela|parar|esquece|menu|inicio|voltar ao inicio|mudar de assunto|outra duvida)$/.test(normalized)) {
    return social("Qual assunto do Anest+ você quer consultar?", ctx.resident ? { resident: true } : {});
  }
  if (/^(?:ola|oi|opa|oi tudo bem|bom dia|boa tarde|boa noite)$/.test(normalized)) {
    return social("Olá! Como posso ajudar com o Anest+?", ctx);
  }
  if (/^(?:obrigad[ao]|valeu|ok|blz|entendi|deu certo|resolvi|resolvido|achei|agora achei)$/.test(normalized)) {
    return social("Se precisar, você pode consultar outro assunto.", ctx.resident ? { resident: true } : {});
  }
  const t = requestedAction(normalized);
  if (/^(?:resuma|resume|pode resumir|quero um resumo|resumo)$/.test(t)) {
    if (ctx.pending === "aviso" || ctx.pending === "sincronizacao") {
      return social("Confira o destino e o aviso no resumo do caso. Sem confirmação, consulte o painel e as versões antes de repetir o envio.", ctx);
    }
    if (ctx.last) return respond(ctx.last, ctx);
    return respond(ctx.pending ?? "relato", ctx);
  }
  if (/^(?:nao entendi|como assim|explica melhor|pode explicar de novo|tem exemplo|me da um exemplo|mais detalhes)$/.test(t)) {
    if (ctx.last && permitted(ctx.last, ctx)) {
      const answer = respond(ctx.last, ctx);
      const more = answer.example ?? answer.detail;
      if (more) return { ...answer, reply: more, detail: answer.reply, example: undefined };
    }
    return respond(ctx.pending ?? "geral", ctx);
  }
  if (/^(?:ainda |continua |ja tentei e |e se )?(?:deu erro de novo|nao deu certo|nao funcionou|nao funcionar|nao resolveu|continua falhando|nao consegui)$/.test(t) && ctx.last) {
    if (incidents.has(ctx.last)) return respond(ctx.last, ctx);
    if (ctx.last === "confirmou_falta") return respond("confirmou_falta", ctx, "ja conferi");
    if (ctx.last !== "copiar") return respond("contato", ctx);
  }
  const change = /^(?:mudei de assunto|outra duvida|outro assunto|agora outra|outra pergunta|novo caso) /;
  const current = change.test(t) ? (ctx.resident ? { resident: true as const } : {}) : ctx;
  const request = t.replace(change, "");
  // Digitar o texto inteiro de uma das opções equivale a tocar nela.
  // As demais perguntas mantêm a interpretação da área e da etapa atuais.
  const button = available(current).find(item => normalizeGeneral(option(item).label) === request);
  const decision = button?.[0] ?? route(request, current) ?? "geral";
  return respond(decision, current, request);
}

export function chooseGeneralReply(intent: unknown, previous: GeneralContext = {}): GeneralTurn | undefined {
  const ctx = cleanContext(previous);
  const match = available(ctx).find(item => option(item).intent === intent);
  return match && respond(match[0], ctx);
}

export function titleFor(turn: GeneralTurn): string | undefined {
  if (turn.intent === "anest_dashboard_login_producao") return;
  if (turn.context.pending) return prompts[turn.context.pending].label;
  if (turn.context.last) return generalTopics[turn.context.last].label;
  return "Suporte do Anest+";
}
