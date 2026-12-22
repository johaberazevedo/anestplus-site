import { topics, type Topic } from "./knowledge";
import { choice, contextFor, home, isStep, steps, type Target, type Context, type Step } from "./dialogue";
import { normalize } from "./language";
import { exactPhrase, exactQuestion, nearest } from "./catalog";
import { route } from "./routing";
import { protect, boundaries, type Boundary } from "./protection";

export type ProTurn = {
  id: Target | Boundary;
  title: string;
  reply: string;
  example?: string;
  detail?: string;
  choices: ReturnType<typeof choice>[];
  context: Context;
};

export const menu = () => home.map(id => choice(id));

export function select(id: Target, prior: Context = {}, t = ""): ProTurn {
  const context = contextFor(id, prior, t);
  if (isStep(id)) {
    const [title, reply, next] = steps[id];
    return { id, title, reply, context, choices: next.map(k => choice(k, id)) };
  }
  const item = topics[id];
  let next = item.related;
  // Em ocorrências sensíveis, não oferecer atalhos para repetir a operação.
  if (id === "envio_errado" || id === "exposicao" || id === "identidade") next = ["privacidade", "suporte"];
  if (id === "privacidade") next = ["suporte", "exposicao"];
  if (id === "corrigir_passagem") next = ["varios_qr", "suporte"];
  const detail = id === "tipo_assinatura" || id === "imagem"
    ? "A imagem sozinha não assina a ficha digitalmente. Para confirmar a assinatura, procure Documento assinado no resumo. Na ficha institucional, o anestesiologista deve assinar antes de enviar."
    : id === "confirmado_falta" && context.source === "hospital"
      ? "Se o aviso confirmou apenas a conta, verifique o compartilhamento com a unidade antes de concluir que houve entrega ao hospital."
      : undefined;
  return { id, title: item.label, reply: item.answer, example: item.example, detail, context,
    choices: next.map(k => choice(k)) };
}

function boundary(id: Boundary, context: Context = {}): ProTurn {
  const choices = id === "unknown" || id === "sharing" ? [choice("suporte"), choice("privacidade")] :
    id === "continue" && context.last ? select(context.last, context).choices : menu();
  return { id, title: id === "sharing" ? "Compartilhamento indevido" : "Suporte Anest+",
    reply: boundaries[id], choices, context };
}

// Alternativas curtas digitadas são interpretadas apenas na pergunta em curso.
const answers: Partial<Record<Step, [RegExp, Target][]>> = {
  ask_link: [[/pdf|download/, "prazo"], [/confirm|cadastro/, "reenviar_email"], [/recuper|senha/, "link_email"]],
  ask_missing: [
    [/^(no )?(celular|aparelho|iphone|ipad|aplicativo|historico)$/, "local_falta"],
    [/^(na |no |minha |na minha )?(conta|site|web|painel|computador|dashboard)( pro)?$/, "falta"],
    [/^(no )?(hospital|servico)$/, "so_conta"], [/confirmou|confirmado/, "confirmado_falta"],
  ],
  ask_pre_search: [
    [/^(?:e |estou |procuro )?(?:(?:no|na|pelo|pela) )?(?:aplicativo|celular|iphone|ipad|aparelho|historico)$/, "busca_pre_local"],
    [/^(?:e |estou |procuro )?(?:(?:no|na|pelo|pela) )?(?:minha )?(?:conta|site|web|painel|computador|dashboard)( pro)?$/, "buscar_pre"],
    [/^(?:no |na |para o )?(?:hospital|unidade)$/, "pre_envio"],
  ],
  ask_sign: [
    [/^(a |do |o )?(mensal|plano|assinatura paga|comercial|pro|renovacao)$/, "menu_plan"],
    [/^(a )?(imagem|foto|manuscrita|visual)$/, "imagem"],
    [/^(da |a |do )?(ficha|digital|documento|caso)$/, "assinar"],
    [/^(da |a )?(pre|avaliacao)$/, "assinar_pre"],
  ],
  ask_restore: [[/^(a )?(compra|assinatura|plano)$/, "restaurar_compra"], [/^(o )?(arquivo|backup|dados)$/, "restaurar_backup"], [/^(a )?(conta|senha|acesso)$/, "recuperar"]],
  ask_remove: [
    [/^(uma |no |do )?(ficha no (?:aplicativo|celular)|aparelho|celular|aplicativo|historico|local)$/, "excluir_local"],
    [/\bmes\b/, "excluir_mes"], [/institucional|hospital/, "remover_painel"], [/\bpre\b|avaliacao/, "remover_pre"],
    [/pessoal|da conta|no site|^site$/, "excluir_conta"], [/agenda|plantao/, "apagar_plantao"],
  ],
  ask_sync: [[/s[o ]* (?:a )?(?:minha )?conta|^conta$/, "so_conta"], [/confirmad|confirmou|sucesso/, "confirmado_falta"], [/pendente/, "pendente"], [/^nenhum/, "sem_aviso"]],
  ask_retry: [[/busca|consulta|site/, "parcial"], [/^envio|aplicativo|pendente/, "pendente"]],
  ask_fix: [[/passagem/, "corrigir_passagem"], [/pre\b|avaliacao/, "bloqueio_pre"], [/assinad|exportad/, "corrigir"], [/andamento/, "resumo"]],
  ask_production: [[/calendario|aplicativo|agenda|pessoal/, "producao_pessoal"], [/grupo|hospital|repasse|institucional/, "repasse"]],
  ask_hospital: [[/academico|residencia/, "academico"], [/personalizado|pessoal/, "personalizado"], [/institucional|vinculado/, "vinculo"]],
  ask_export: [[/pre\b|avaliacao/, "ask_after"], [/ficha|caso/, "bloqueio_caso"], [/envio|sincroniz/, "ask_sync"]],
  ask_after: [[/corrig|alterar|editar/, "bloqueio_pre"], [/converter|criar|ficha/, "converter"], [/onde|buscar/, "buscar_pre"]],
};

function followUp(t: string, c: Context): Target | undefined {
  if (c.pending === "ask_remove" && /\bpre\b|avaliacao/.test(t) && /aplicativo|iphone|ipad|celular|historico|aparelho/.test(t)) return "keep_pre";
  if (c.pending && t.split(" ").length <= 6) {
    const target = answers[c.pending]?.find(([pattern]) => pattern.test(t))?.[1];
    if (target) return target;
  }
  const last = c.last;
  if (/^(?:e )?(?:a )?(?:assinatura|assinar)$/.test(t)) {
    if (c.pending === "menu_plan" || (last && topics[last].chapter === 2)) return "compra";
    if (c.document === "pre") return "assinar_pre";
    if (c.document === "case") return c.source === "hospital" ? "assinar_inst" : "assinar";
  }
  if (/^(?:e )?(?:se )?ja exportei$/.test(t)) {
    if (last === "converter" || last === "converter_inst" || last === "ja_convertida") return last;
    if (c.document === "case") return "bloqueio_caso";
  }
  if (/^(e )?(a |na |no |se for (?:uma? )?)?(pre|avaliacao)$/.test(t)) {
    if (last === "assinar") return "assinar_pre";
    if (last === "baixar" || last === "baixado") return "abrir_pre";
    if (last === "historico" || last === "local_falta") return "busca_pre_local";
    if (last === "corrigir") return "bloqueio_pre";
    if (last === "falta" || last === "busca" || last === "datas") return "buscar_pre";
    if (last === "remover_painel" || last === "excluir_conta") return "remover_pre";
  }
  if (/^(e )?(no |o |pro |para o )?hospital( tambem)?$/.test(t) && last) {
    if (last === "confirmado_falta") return "confirmado_falta";
    if (last === "remover_painel" || last === "excluir_conta") return "remover_painel";
    if (topics[last].chapter === 4) return "funcao_residencia";
    return c.document === "pre" ? "pre_envio" : "so_conta";
  }
  if (last === "parcial" && /^(e )?(mando|tento|envio|envio outra vez|reenvio|mando de novo|tento de novo)$/.test(t)) return last;
  if (last === "hospital_ausente" && /continua|ainda nada|mesmo assim|ja atualizei/.test(t)) return "hospital_ausente";
  if (last === "zona" && /continua|ainda nada|mesmo assim|ja tentei/.test(t)) return "zona";
  if (last === "confirmado_falta" && /quem|aviso|procuro|falo/.test(t)) return last;
  if (last === "passagem" && /quem (?:finaliza|encerra|coloca o fim)/.test(t)) return "entrada";
  if (last && topics[last].chapter === 4 && /^(e )?(sou assinante|assino|tenho o pro|pago o pro)$/.test(t)) return "residente_pro";
  if (last === "remover_painel" && /perde|continua|ainda (?:tem|ve)/.test(t)) return last;
}

// Oferecer a escolha antes de responder a duas solicitações independentes.
// A opção guarda o destino do catálogo, nunca o texto recebido.
function twoRequests(text: string, context: Context): ProTurn | undefined {
  if (context.handoff || /passagem|diferenca|comparar|tentar novamente|por engano/.test(text)) return;
  const parts = text.split(/\be (?:depois |tambem |em seguida )?(?=(?:como |quero |preciso )?(?:baixar|abrir|assinar|apagar|excluir|remover|cancelar|restaurar|recuperar|fazer|criar|exportar|editar|alterar|corrigir|enviar)\b)/);
  if (parts.length !== 2) return;
  const [a, b] = parts.map(s => exactQuestion(s.trim()) ?? route(s.trim(), context));
  if (!a || !b || a === b) return;
  return { ...boundary("priority"), choices: [choice(a), choice(b)] };
}

export function ask(input: string, context: Context = {}): ProTurn {
  if (input.length > 700) return select("privacidade");
  const text = normalize(input);
  const blocked = protect(input, text, context);
  if (blocked) return Object.hasOwn(boundaries, blocked)
    ? boundary(blocked as Boundary, blocked === "reserved" ? { reserved: true } : blocked === "sharing" ? { sharing: true } : {}) : select(blocked as Topic);
  if (/^(oi+|ola|bom dia|boa noite|boa tarde|ajuda|bora|opa|e ai|oi tudo bem)$/.test(text)) return boundary("welcome");
  if (/^(muito )?(obrigad[oa]|valeu|show|beleza|blz|perfeito|resolvi|deu certo)$/.test(text)) return boundary("thanks");
  const exact = exactQuestion(text);
  if (context.handoff && /corrigir|corrijo|correcao|corrigida/.test(text) && !/\bpre\b|avaliacao/.test(text)) return select("corrigir_passagem", context, text);
  if (exact) return select(exact, context, text);
  const t = text.replace(/^.*\b(?:na verdade|quis dizer|corrigindo|me enganei)\b */, "")
    .replace(/\bnao (?:quero|preciso|e (?:pra|para)) (?:apagar|baixar|excluir|enviar|assinar|remover)\b/g, "")
    .replace(/^nao (?:e|eh|era) (?:o |a )?(?:ficha|pre|backup|compra|assinatura|plano|hospital|aplicativo|site|agenda|calendario|producao) (?:e |eh )?/, "").trim();
  const current = t === text ? context : {};
  // Se a pessoa corrigiu só o tipo do documento, manter a tarefa de consulta.
  if (t !== text && /^(?:a )?ficha$/.test(t) && context.document === "pre") {
    return select(context.source === "device" ? "historico" : "busca");
  }
  const pair = twoRequests(t, current);
  if (pair) return pair;
  const next = followUp(t, current) ?? route(t, current) ?? exactPhrase(t) ?? nearest(t, current.last);
  if (next) return select(next, current, t);
  if (/^(sim|ok|certo|e agora|e depois|o que mais)$/.test(t) && context.last && !context.pending) return boundary("continue", context);
  if (context.missed || context.pending === "ask_area") return boundary("unknown");
  const result = select("ask_area", context);
  result.context.missed = true;
  return result;
}
