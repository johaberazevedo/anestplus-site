import { topics, type Topic } from "./knowledge";

export const steps = {
  menu_account: ["Conta e acesso", "O que você quer conferir?", [
    "login", "cadastro", "recuperar", "perfil", "perfil_bloqueado", "menu_plan", "residencia", "vinculo", "sair",
  ]],
  menu_plan: ["Plano do Pro", "Qual é a sua dúvida sobre a assinatura?", [
    "compra", "restaurar_compra", "compra_falhou", "codigo", "gerenciar", "cobranca", "acessos_simultaneos",
  ]],
  menu_search: ["Encontrar um PDF", "Que documento ou etapa da consulta você procura?", [
    "busca", "buscar_pre", "datas", "ask_missing", "baixar", "abrir_pre", "prazo", "ask_remove",
  ]],
  menu_hospital: ["Envio ao hospital", "Vamos conferir o vínculo ou o resultado do envio?", [
    "vinculo", "hospital_ausente", "zona", "compartilhar", "institucional_pdf", "pre_envio", "ask_sync", "envio_errado",
  ]],
  menu_case: ["Ficha ou pré", "Em qual etapa você está?", [
    "novo", "resumo", "menu_pre", "ask_sign", "ask_fix", "qr", "passagem", "validar", "excluir_mes",
  ]],
  menu_pre: ["Pré-anestésica", "O que você precisa fazer com a avaliação?", [
    "nova_pre", "residencia", "exportar_pre", "assinar_pre", "converter", "bloqueio_pre", "buscar_pre", "pre_pendente",
  ]],
  menu_backup: ["Backup e aparelho", "Qual é a situação do seu aparelho?", [
    "trocar_aparelho", "cobertura_backup", "fazer_backup", "restaurar_backup", "senha_backup", "conflitos_backup", "erro_backup",
  ]],
  menu_shifts: ["Plantões e Financeiro", "O que você quer consultar na agenda pessoal?", [
    "plantoes", "criar_plantao", "repetir_plantao", "pago", "pagamentos", "producao_pessoal", "horas_pessoais", "repasse",
  ]],
  ask_link: ["Link expirado", "O link era para abrir um PDF, confirmar seu cadastro ou recuperar a conta?", [
    "prazo", "reenviar_email", "link_email",
  ]],
  ask_missing: ["Documento ausente", "Onde você está procurando o documento?", [
    "local_falta", "falta", "buscar_pre", "so_conta", "confirmado_falta",
  ]],
  ask_pre_search: ["Localizar a pré", "Você procura a avaliação no aplicativo, o PDF na sua conta no site ou a confirmação de envio ao hospital?", [
    "busca_pre_local", "buscar_pre", "pre_envio",
  ]],
  keep_pre: ["Pré no aplicativo", "Preserve a avaliação original. Remover o PDF da conta no site mantém a pré no aparelho. Se a intenção é corrigir uma pré já finalizada, confira a opção de cópia. Para retirar o registro do aparelho, confirme o alcance com o suporte antes de prosseguir.", [
    "copiar_pre", "remover_pre", "suporte",
  ]],
  ask_sign: ["Assinatura", "Você fala do plano do Pro, da imagem no PDF ou da assinatura de um documento?", [
    "menu_plan", "imagem", "assinar", "assinar_pre",
  ]],
  ask_restore: ["Restauração", "O que você quer recuperar?", [
    "restaurar_compra", "restaurar_backup", "recuperar",
  ]],
  ask_remove: ["Antes de excluir", "Onde está o item? As ações têm efeitos diferentes. Confira o alcance antes de confirmar.", [
    "excluir_local", "excluir_mes", "excluir_conta", "remover_painel", "remover_pre", "apagar_plantao",
  ]],
  ask_fix: ["Corrigir um registro", "O que você precisa corrigir?", [
    "resumo", "corrigir", "corrigir_passagem", "bloqueio_pre", "perfil_site",
  ]],
  ask_production: ["Produção", "Você está no calendário pessoal do aplicativo ou quer informações do grupo de anestesia?", [
    "producao_pessoal", "repasse", "acesso_area",
  ]],
  ask_sync: ["Conferir o envio", "Qual foi o último aviso? Basta escolher a situação, sem enviar dados do documento.", [
    "visualizar", "pendente", "so_conta", "confirmado_falta", "parcial", "vencido", "sem_aviso",
  ]],
  ask_retry: ["Nova tentativa", "A dificuldade apareceu na busca do site ou durante o envio pelo app?", [
    "parcial", "pendente", "confirmado_falta", "renovar_pdf",
  ]],
  ask_export: ["Depois da exportação", "Você exportou uma ficha anestésica ou uma avaliação pré-anestésica?", ["bloqueio_caso", "ask_after", "ask_sync"]],
  ask_after: ["Pré já exportada", "O que pretende fazer agora com a avaliação exportada?", [
    "bloqueio_pre", "converter", "pre_envio", "buscar_pre",
  ]],
  ask_hospital: ["Hospital", "Qual cadastro você está usando?", [
    "personalizado", "academico", "vinculo", "locais",
  ]],
  ask_area: ["Localizar a dúvida", "Em qual tela ou etapa isso aconteceu?", [
    "menu_account", "menu_search", "menu_hospital", "menu_case", "menu_backup", "menu_shifts", "suporte",
  ]],
} as const;

export type Step = keyof typeof steps;
export type Target = Topic | Step;
export const home = ["menu_account", "menu_search", "menu_hospital", "menu_case", "menu_backup", "menu_shifts", "suporte"] as const;
export const isStep = (id: Target): id is Step => Object.hasOwn(steps, id);
const labels: Partial<Record<Step, Partial<Record<Target, string>>>> = {
  ask_link: { prazo: "Download do PDF", reenviar_email: "Confirmação de cadastro", link_email: "Recuperação da conta" },
  ask_missing: { local_falta: "No aparelho", falta: "Na minha conta, no site", buscar_pre: "Na aba Pré-anestésicas", so_conta: "No hospital", confirmado_falta: "O envio foi confirmado, mas sumiu" },
  ask_pre_search: { busca_pre_local: "No aplicativo", buscar_pre: "Na minha conta, no site", pre_envio: "No hospital" },
  keep_pre: { remover_pre: "Remover o PDF no site" },
  ask_sign: { menu_plan: "Plano ou renovação", imagem: "Imagem manuscrita", assinar: "Assinar a ficha", assinar_pre: "Assinar a pré" },
  ask_restore: { recuperar: "Acesso à conta", restaurar_backup: "Dados do backup" },
  ask_remove: { excluir_local: "Uma ficha no aparelho", excluir_mes: "O mês inteiro no aparelho", excluir_conta: "Um PDF pessoal no site", remover_painel: "Uma ficha institucional no painel", remover_pre: "Uma pré no site", apagar_plantao: "Um plantão na agenda" },
  ask_fix: { resumo: "Ficha em andamento", corrigir: "Ficha assinada ou exportada", corrigir_passagem: "Ficha de uma passagem", bloqueio_pre: "Pré já finalizada", perfil_site: "Identificação do perfil" },
  ask_sync: { pendente: "Sincronização pendente", confirmado_falta: "Confirmado, mas não apareceu", so_conta: "Sincronizado só com a conta", parcial: "A lista não carregou por completo" },
  ask_retry: { parcial: "Falha na consulta", pendente: "Envio pendente", renovar_pdf: "O prazo do hospital venceu" },
  ask_export: { bloqueio_caso: "Ficha anestésica", ask_after: "Pré-anestésica", ask_sync: "Quero conferir o envio" },
  ask_after: { bloqueio_pre: "Corrigir o conteúdo", converter: "Criar ficha", pre_envio: "Conferir o envio", buscar_pre: "Encontrar no site" },
  ask_hospital: { vinculo: "Vínculo institucional", locais: "Local de plantão" },
};

export function choice(id: Target, parent?: Step) {
  const label = parent && labels[parent]?.[id];
  return { id, label: label || (isStep(id) ? steps[id][0] : topics[id].label) };
}

export type Context = {
  last?: Topic;
  pending?: Step;
  document?: "case" | "pre";
  source?: "device" | "account" | "hospital";
  handoff?: boolean;
  exported?: boolean;
  confirmed?: boolean;
  missed?: boolean;
  reserved?: boolean;
  sharing?: boolean;
};

export function contextFor(id: Target, previous: Context, text = ""): Context {
  const last = isStep(id) ? previous.last : id;
  const chapter = isStep(id) ? 0 : topics[id].chapter;
  const keep = id.startsWith("ask_") || [6, 7, 8, 9, 10, 11, 12].includes(chapter);
  const pre = id === "menu_pre" || id === "ask_after" || id === "ask_pre_search" || id === "keep_pre" || chapter === 8 ||
    ["pre_pendente", "buscar_pre", "abrir_pre", "remover_pre"].includes(id) || /\b(pre|avaliacao)\b/.test(text);
  const document = pre ? "pre" : [6, 7, 9, 10].includes(chapter) ||
    /\b(ficha|caso)\b/.test(text) ? "case" : keep ? previous.document : undefined;
  const source = id === "local_falta" || id === "historico" || id === "busca_pre_local" ? "device" :
    /\b(hospital|unidade|institucional)\b/.test(text) || id === "remover_painel" || id === "menu_hospital" ? "hospital" :
    chapter === 12 || id === "menu_search" || id === "so_conta" ? "account" : keep ? previous.source : undefined;
  const same = keep && document === previous.document && id !== "novo" && id !== "nova_pre";
  return {
    last: id.startsWith("menu_") ? undefined : last,
    pending: isStep(id) ? id : undefined,
    document, source,
    handoff: (chapter === 10 && !["qr", "qr_completo", "camera", "receber_qr", "qr_inst", "qr_diferenca"].includes(id)) ||
      (same && previous.handoff) || false,
    exported: id === "ask_after" || id === "bloqueio_pre" || (keep && /\b(exportei|exportada|exportado)\b/.test(text)) || (same && previous.exported) || false,
    confirmed: id === "confirmado_falta" || (same && previous.confirmed) || false,
  };
}
