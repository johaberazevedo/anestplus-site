import { choice, isTopic } from "./catalog";
import { generalTopics, type Topic } from "./knowledge";

export type Step = "sincronizacao" | "aviso" | "falha" | "impressao" | "visibilidade" | "unidade" | "exclusao" | "geral";
export type Destination = Topic | Step;
export type GeneralContext = Readonly<{
  last?: Topic;
  pending?: Step;
  hospital?: "hgvc" | "afranio";
  device?: "iphone" | "ipad" | "computador";
  resident?: true;
  exposure?: true;
  misses?: 1 | 2;
}>;

type Option = readonly [Destination, string?];
type Prompt = { label: string; question: string; options: readonly Option[] };
export const prompts: Record<Step, Prompt> = {
  sincronizacao: {
    label: "Sincronização",
    question: "Você já exportou o PDF? Confira no resumo se o destino é o hospital ou a Conta Pro. Qual aviso apareceu depois da exportação?",
    options: [["exportar", "Ainda não exportei"], ["confirmacao", "Sucesso no hospital"], ["pro_destino", "Minha conta"], ["sem_aviso", "Sem confirmação"], ["falha"]],
  },
  aviso: {
    label: "Aviso no resumo",
    question: "A rede, sozinha, não confirma o envio. Após exportar, volte ao resumo. Apareceu “Ficha sincronizada com sucesso”, uma indicação da Conta Pro ou um aviso de falha?",
    options: [["confirmacao", "Sucesso no hospital"], ["pro_destino", "Minha conta"], ["sem_aviso", "Não apareceu"], ["falha"]],
  },
  falha: {
    label: "Falha de envio",
    question: "Qual foi o motivo indicado depois de “PDF exportado, mas não sincronizado”? Escolha a categoria, sem informar seus dados.",
    options: [["sem_crm"], ["sem_nome"], ["sem_hospital"], ["internet"], ["tempo"], ["conexao"], ["preparar"]],
  },
  impressao: {
    label: "Impressão",
    question: "Primeiro sincronize e confirme o envio. No HGVC e no Afrânio, imprimir é opcional. Use o PDF já gerado. Você está no iPhone, no iPad ou no computador?",
    options: [["imprimir", "iPhone ou iPad"], ["imprimir_pc", "Computador"], ["sem_aviso", "Não vi a confirmação"]],
  },
  visibilidade: {
    label: "Conferir impressora",
    question: "Confirme primeiro a sincronização. No PDF, abra a opção Imprimir. No computador, use o leitor do PDF baixado no Dashboard. No iPhone ou iPad, use o compartilhamento. A impressora aparece na lista de destinos?",
    options: [["impressora", "Não aparece"], ["fila", "Aparece, mas não imprime"], ["rede", "Conferir a rede"]],
  },
  unidade: {
    label: "Conferir a unidade",
    question: "Se a ficha já foi enviada para outra unidade, interrompa novas tentativas e avise o responsável institucional. O hospital incorreto está no filtro, no aplicativo ou no envio já feito?",
    options: [["hospital", "Filtro do Dashboard"], ["hospital_app", "No aplicativo"], ["hospital_errado", "Já enviei"], ["exposicao", "Vi uma ficha indevida"]],
  },
  exclusao: {
    label: "Conferir antes de excluir",
    question: "Onde está o registro? Excluir no aparelho não retira documentos já enviados. Para corrigir uma ficha, preserve o original.",
    options: [["excluir_local", "No aparelho"], ["copias", "PDF já baixado"], ["corrigir", "Quero corrigir"], ["retirada", "Retirada na Produção"]],
  },
  geral: {
    label: "Ajuda com o Anest+",
    question: "Em qual etapa você precisa de ajuda? Indique a tela ou o que tentou fazer, sem dados pessoais nem conteúdo da ficha.",
    options: [["buscar"], ["outra_area"], ["sincronizacao"], ["baixar"], ["assinatura_qual"], ["contato"]],
  },
};

const menu: Option[] = [
  ["buscar", "Buscar minhas fichas"], ["outra_area", "Ficha não encontrada"], ["sincronizacao"],
  ["versoes"], ["baixar"], ["copiar"], ["corrigir", "Corrigir ficha"],
  ["assinar"], ["qr", "QR e passagem"], ["pro", "Conta Pro"], ["contato"],
];

export function option([key, label]: Option) {
  return isTopic(key) ? choice(key, label) : { intent: `anest_dashboard_step_${key}` as const, label: prompts[key].label };
}

export type GeneralChoice = ReturnType<typeof option>;

export function getGeneralMenu() {
  return menu.map(option);
}

// Perguntas curtas têm opções próprias. Os links do manual permanecem no catálogo.
export const followUps: Partial<Record<Topic, Prompt>> = {
  outra_area: {
    label: "Localizar minha ficha",
    question: "Onde você esperava encontrar a ficha?",
    options: [["falta", "Neste painel"], ["local_falta", "No aparelho"], ["pro_falta", "Na Conta Pro"], ["producao", "Na Produção"]],
  },
  falta: {
    label: "Ficha ausente",
    question: "O que aconteceu depois de clicar em Buscar?",
    options: [["uma", "Faltou só uma"], ["vazia", "A lista veio vazia"], ["erro_buscar", "Apareceu um erro"], ["buscar", "Ainda não busquei"], ["confirmou_falta", "Vi a confirmação"]],
  },
};

// Impede reaproveitar comandos de assinatura ou envio se o usuário é residente.
const restricted = new Set<Topic>([
  "assinar", "assinar_ipad", "assinar_iphone", "assinado_local", "visual", "cadastrar_assinatura",
  "exportar", "incerto", "reenvio_pedido", "corrigir", "passagem", "passagem_saida", "passagem_entrada",
  "passagem_virada", "pro_envio", "preparar", "internet", "sem_hospital", "sem_crm", "sem_nome",
]);

export function permitted(key: Destination, ctx: GeneralContext) {
  return !ctx.resident || (isTopic(key) ? !restricted.has(key) : !["sincronizacao", "falha", "aviso"].includes(key));
}

export function available(ctx: GeneralContext): readonly Option[] {
  let choices: readonly Option[] = menu;
  if (ctx.pending) choices = prompts[ctx.pending].options;
  else if (ctx.exposure) choices = [["exposicao"], ["privacidade"], ["relato"], ["contato"]];
  else if (ctx.last) {
    const related = generalTopics[ctx.last].related;
    // Ao sair do Pro, explicitar a área de destino no próprio botão.
    choices = followUps[ctx.last]?.options ?? related.map((topic): Option => {
      if (ctx.last === "pro_download" && topic === "baixar") return [topic, "Baixar no Dashboard"];
      if (ctx.last === "pro_busca" && topic === "periodo") return [topic, "Período no Dashboard"];
      return [topic];
    });
  }
  const allowed = choices.filter(([key]) => permitted(key, ctx));
  if (ctx.misses && !allowed.some(([id]) => id === "contato")) return [...allowed, ["contato"]];
  return allowed;
}

export function cleanContext(input: GeneralContext): GeneralContext {
  const { pending, last, hospital, device, resident, misses } = input;
  return {
    ...(typeof pending === "string" && Object.hasOwn(prompts, pending) ? { pending } : isTopic(last) ? { last } : {}),
    ...(hospital === "afranio" || hospital === "hgvc" ? { hospital } : {}),
    ...(device === "iphone" || device === "ipad" || device === "computador" ? { device } : {}),
    ...(resident === true && { resident }),
    ...(input.exposure === true && { exposure: true }),
    ...(misses === 1 || misses === 2 ? { misses } : {}),
  };
}
