import { accessReply, answerProductionQuestion, getProductionMenu, isTopic, topicReply, type ProductionChoice } from "./catalog";
import { productionTopics, type ProductionTopicId } from "./knowledge";
import { normalizeProduction, requestedAction, withoutSalutation } from "./language";
import { protect, route, type Clarification, type ProductionContext, type Route } from "./routing";
import { calculateExample, itemCount, namedTechnique, validCalculation, type CalculationResult, type Topic } from "./calculation";

export type { ProductionContext } from "./routing";

export type ProductionTurn = Readonly<{
  intent: ProductionTopicId | "anest_production_access" | "fora" | "social";
  reply: string;
  detail?: string;
  example?: string;
  reset?: true;
  suggestions: readonly ProductionChoice[];
  context: ProductionContext;
}>;

function key(topic: Topic): ProductionTopicId {
  return topic === "producao" ? "anest_production" : `anest_production_${topic}`;
}

function suffix(id: ProductionTopicId): Topic {
  return id === "anest_production" ? "producao" : id.slice("anest_production_".length) as Topic;
}

type Prompt = [question: string, options: readonly Topic[]];
const prompts: Record<Clarification, Prompt> = {
  ausente: ["O que faltou aparecer? A lista inteira, uma ficha específica, uma versão ou o PDF depois de clicar em Baixar?", ["empty","ficha_ausente","versions","download_falha"]],
  duplicado: ["Você vê duas linhas parecidas ou uma única linha com várias versões? Preserve os envios enquanto confere.", ["duplicidade","versions","dois_procedimentos"]],
  divergencia: ["Onde está a diferença? No texto em Bruto, no tipo calculado ou nas células do Excel?", ["bruto","revisao_corrigir","planilha_formato"]],
  excluir: ["Você quer retirar um envio da Produção ou entender o que acontece com a ficha original e as cópias? Só a responsável pelas planilhas pode retirar envios.", ["retirar_efeito","copias","responsavel"]],
  retirada: ["Antes de repetir, confira os envios na busca. Houve recusa, mudança na seleção, falta de confirmação ou retirada por engano já confirmada?", ["retirar_autorizacao","retirar_selecao","retirar_incerta","retirar_engano"]],
  continua: ["O que ainda aparece? Outra versão na lista, o mesmo envio ou a linha no Excel? Confira o resultado da busca antes de repetir a retirada.", ["retirar_remanescente","retirar_incerta","planilha_retirada"]],
  abrir: ["Você tentou abrir o painel, um PDF ou o histórico de versões?", ["download_falha","versions"]],
  versao: ["Você quer comparar a versão anterior, baixar o PDF dela ou entender qual versão entra na planilha?", ["versions","download_anterior","versao_principal"]],
  geral: ["Em qual etapa você precisa de ajuda? Diga o que tentou fazer e o que apareceu, sem incluir informações da ficha.", ["busca","review","copy","download","retirar_efeito"]],
};

function options(pending: Clarification): ProductionChoice[] {
  return prompts[pending][1].map(t => ({intent:key(t), label:productionTopics[key(t)].label}));
}

// Reconstrói a memória com uma lista fechada de valores. Não há campo de texto livre.
function cleanContext(data: ProductionContext): ProductionContext {
  const last = data.last && isTopic(key(data.last)) ? data.last : undefined;
  const interval = last === "virada_dia" && Array.isArray(data.interval) && data.interval.length === 2 &&
    data.interval.every(n => Number.isInteger(n) && n >= 0 && n < 86400)
    ? [data.interval[0], data.interval[1]] as const : undefined;
  const pending = data.pending && Object.hasOwn(prompts, data.pending) ? data.pending : undefined;
  return {
    ...(last && {last}),
    ...(interval && {interval}),
    ...(last === "chd_mudanca" && data.afterRemoval === true ? {afterRemoval:true} : {}),
    ...(pending && {pending}),
    ...(data.hospital === "afranio" || data.hospital === "hgvc" ? {hospital:data.hospital} : {}),
    ...(data.misses === 1 || data.misses === 2 ? {misses:data.misses} : {}),
    ...(typeof data.start === "number" && Number.isInteger(data.start) && data.start >= 0 && data.start < 1440 ? {start:data.start} : {}),
    ...validCalculation(data),
  };
}

function clarify(pending: Clarification, ctx: ProductionContext): ProductionTurn {
  const again = pending === "geral" && !!ctx.misses;
  return {
    intent:"anest_production_triagem",
    reply: again ? "Ainda não consegui identificar a etapa. Escolha uma opção ou procure o responsável interno. Para uma falha técnica persistente, posso explicar como pedir suporte sem expor dados." : prompts[pending][0],
    context:{pending, misses:again ? 2 : 1, ...(ctx.hospital && {hospital:ctx.hospital})},
    suggestions: again ? [...options(pending), {intent:"anest_production_contato",label:"Falar com uma pessoa"}] : options(pending),
  };
}

function respond(decision: Route, ctx: ProductionContext, t = ""): ProductionTurn {
  if (decision === "access") return {...accessReply(),context:{}};
  if (decision === "fora") return {
    intent:"fora", reply:"Aqui posso orientar sobre a Produção do Anest+. Para outros recursos, procure o suporte geral. Dúvidas clínicas devem ser encaminhadas à equipe assistencial.",
    context:{}, suggestions:getProductionMenu(),
  };
  if (typeof decision === "object" && "ask" in decision) return clarify(decision.ask,ctx);

  const result: CalculationResult = typeof decision === "string" ? {topic:decision} : decision;
  const {topic,summary,start} = result;
  const answer = topicReply(key(topic));
  const hospital = /\bafranio\b/.test(t) ? "afranio" : /\bhgvc\b/.test(t) ? "hgvc" : ctx.hospital;
  const context: ProductionContext = {
    last:topic,
    ...(topic === "chd_mudanca" && ctx.last?.startsWith("retirar") ? {afterRemoval:true} : {}),
    ...(topic === "chd_identificacao" && namedTechnique(t) ? {technique:namedTechnique(t)} : {}),
    ...(hospital && {hospital}), ...validCalculation(result),
    ...(start !== undefined && {start}),
    ...(result.interval && {interval:result.interval}),
  };
  if (topic === "chd_mudanca" && /sumiu|perdi|desapareceu/.test(t)) {
    return {...answer,reply:"A mudança de lista, por si só, não apaga a versão anterior. Abra o número de versões na coluna “Paciente” e confira os envios disponíveis. É a versão principal que define a lista.",detail:answer.reply,context};
  }
  if (topic === "acesso_inesperado") return {...answer, context:{last:topic}};
  if (topic === "dois_procedimentos" && /retir|remov|apag|exclu/.test(t)) {
    return {...answer,reply:"Preserve os dois envios se forem procedimentos legítimos. Horários distintos não separam o grupo e os intervalos não são somados. Peça à responsável pelas planilhas que confira os dois documentos antes de lançar.",detail:answer.reply,context};
  }
  if (topic === "retirar_incerta" && /excel|planilha|colad|lancamento/.test(t)) {
    return {...answer, reply:"Não altere a planilha nem tente retirar de novo enquanto houver dúvida. Clique em “Buscar produção” e confira os envios restantes. No HGVC, confira Geral e CHD.",context};
  }
  if (topic === "ajuda" && /por mim|consegue|voce.*(?:abrir|retirar|alterar)/.test(t)) {
    return {...answer,reply:"Posso explicar os passos, mas não tenho acesso às fichas e não executo alterações. Somente a responsável pelas planilhas pode retirar envios da Produção.",context};
  }
  if (topic === "copias" && (ctx.last === "prazo" || /expir|prazo|venc/.test(t))) {
    return {...answer,reply:"O fim do prazo de consulta não apaga um PDF já salvo no computador. Mantenha cada cópia sob o controle da instituição e siga a orientação interna sobre a guarda do arquivo.",context};
  }
  if (topic === "planilha_retirada" && /nunca (?:foi )?colad|nao era .*colei|nao (?:tinha )?colado|nem foi.*excel/.test(t)) {
    return {...answer,reply:"Se saiu apenas uma versão antiga que não entrou no Excel, preserve a linha válida. Depois de refazer a busca, confira se a versão principal está representada uma única vez.",context};
  }
  if (topic === "retirar_unico" && /esperava|achei que|havia|mais de uma/.test(t)) {
    return {...answer,reply:answer.detail,detail:answer.reply,context};
  }
  if (summary) return {...answer, reply:summary, detail:answer.reply, example:undefined, context};
  if (topic === "falha_envio" && ctx.last === "falha_envio") {
    const check = /nao (?:aparec|vi|recebi)|sem confirmacao/.test(t);
    return {...answer,reply:check
      ? "Sem a confirmação, repita a busca da unidade e do dia do procedimento. Se a ficha continuar ausente, peça ao profissional que confira o aviso no aplicativo antes de exportar de novo."
      : "Mesmo na rede do hospital, confirme se havia internet. Depois da exportação, apareceu “Ficha sincronizada com sucesso”?",context};
  }
  if (topic === "bruto" && /excel|planilha|copi/.test(t)) {
    return {...answer,reply:"O Excel recebe a classificação calculada. O texto em Bruto fica fora da cópia. Se o tipo começar com REVISAR, a célula fica vazia.", detail:answer.reply,context};
  }
  if (topic === "empty" && /erro|nao foi possivel|falhou/.test(t)) {
    return {...answer,reply:answer.detail,detail:answer.reply,context};
  }
  if (topic === "planilha_formato" && /zero/.test(t)) {
    return {...answer,reply:"Formate a coluna de Registro como texto antes de colar. Se os zeros já sumiram, confira o registro na origem e corrija a célula sem duplicar o lançamento.",context};
  }
  if (topic === "planilha_formato" && /\bdata\b/.test(t)) {
    return {...answer,reply:"Compare a data com a linha do painel. Se o Excel fez uma conversão automática, prepare a coluna como texto antes de colar para conservar o formato ano-mês-dia.",context};
  }
  if (topic === "indicadores" && /(?:um|mesmo)(?: unico)? grupo/.test(t) && !/outro grupo|grupos|e (?:um|\d+) envios/.test(t)) {
    const n = itemCount(t.match(/\b(\w+) envios/)?.[1]);
    if (n && n >= 2) return {...answer,reply:"Em um grupo com " + n + " envios, há 1 caso único e " + (n-1) + (n===2?" versão extra.":" versões extras."), detail:answer.reply,example:undefined,context};
  }
  if (topic === "planilha_escopo") {
    const count = t.match(/\b(\w+) casos? (?:unicos?|e|com)\b/) ??
      (ctx.last === "indicadores" ? t.match(/\btenho (\d{1,4}) e .*versoes/) : null);
    const quantity = itemCount(count?.[1]);
    if (quantity && /\blinhas?\b/.test(t)) {
      const countText = quantity === 1 ? "Um caso único gera uma linha." : quantity + " casos únicos geram " + quantity + " linhas.";
      return {...answer,reply:countText + " As versões extras ficam de fora da cópia.",example:undefined,context};
    }
  }
  if (topic === "busca" && hospital) {
    const list = hospital === "afranio" ? "No Afrânio, use Produção geral." : "No HGVC, confira Geral e CHD separadamente.";
    return {...answer,reply:list + " Escolha a data do procedimento, clique em “Buscar produção” e aguarde a consulta.",context};
  }
  return {...answer,context};
}

function social(text: string, ctx: ProductionContext): ProductionTurn {
  const suggestions = ctx.pending ? options(ctx.pending) : ctx.last ? topicReply(key(ctx.last)).suggestions : getProductionMenu();
  return { intent:"social", reply:text, context:ctx, suggestions };
}

// Entrada para o componente da Produção. O chamador repassa apenas
// o contexto da resposta anterior. Conversas diferentes não compartilham estado.
export function getProductionReply(message: string, previous: ProductionContext = {}): ProductionTurn {
  const ctx = cleanContext(previous);
  if (message.length > 1200) return clarify("geral",{});
  const normalized = normalizeProduction(message);
  const t = requestedAction(withoutSalutation(normalized));
  const priority = protect(t);
  if (priority) return respond(priority,{},t);
  if (/^(?:reiniciar|recomecar|nova conversa|voltar ao inicio|limpar conversa|menu|inicio)$/.test(t)) {
    return { ...social("Vamos começar de novo. Qual é a sua dúvida sobre a Produção?",{}), reset:true };
  }
  if (/^(?:oi|ola|bom dia|boa tarde|boa noite|opa|oi tudo bem)$/.test(t)) return social("Olá! Qual etapa da Produção você quer conferir?",ctx);
  if (/^(?:obrigad[ao]|valeu|resolvido|deu certo|entendi|perfeito|ok|blz)$/.test(t)) return social("Por nada! Se precisar, você pode escolher outro assunto.",ctx);
  if (/^(?:eu )?(?:ainda )?(?:nao entendi|pode explicar de novo|nao compreendi|como assim|explica melhor|nao ficou claro)$/.test(t)) {
    if (!ctx.last) return clarify(ctx.pending ?? "geral",ctx);
    const help = topicReply(key(ctx.last));
    return { ...help, intent:"anest_production_triagem", reply:help.example ?? help.detail, detail:help.reply, example:undefined, context:ctx };
  }

  const exact = answerProductionQuestion(message) ?? answerProductionQuestion(t);
  if (exact?.intent === "anest_production_access") return respond("access",{},t);
  const current = /mud[ae]i? de assunto|outra duvida|novo caso|outro caso|agora outra/.test(t) ? {} : ctx;
  if (exact) {
    const topic = suffix(exact.intent);
    if (["limite_geral","limite_sedacao","turno","tecnicas_combinadas","classificacao","portes"].includes(topic)) {
      const example = calculateExample(t,current.last,current);
      if (example?.topic === topic) return respond(example,current,t);
    }
    return respond(topic,current,t);
  }
  const decision = route(t,current);
  if (decision) return respond(decision,current,t);
  return clarify("geral",current);
}

export function chooseProductionReply(intent: unknown, previous: ProductionContext = {}): ProductionTurn | undefined {
  if (!isTopic(intent)) return;
  const ctx = cleanContext(previous);
  const allowed = ctx.pending ? options(ctx.pending) : ctx.last ? topicReply(key(ctx.last)).suggestions : getProductionMenu();
  if (!allowed.some(c=>c.intent===intent) && !(ctx.misses === 2 && intent === "anest_production_contato")) return;
  return respond(suffix(intent),ctx);
}
