// Os ajustes são feitos por palavra inteira. Uma parte de “confirmação”,
// por exemplo, não identifica outro assunto.
const aliases: Readonly<Record<string, string>> = {
  pq: "por que", pk: "por que", q: "que", oq: "o que", eh: "e", vc: "voce",
  n: "nao", kd: "cade", tb: "tambem", cm: "como", nd: "nada",
  hosp: "hospital", dr: "medico", dra: "medica", hrs: "horas", hr: "hora",
  pcte: "paciente", pct: "paciente", reg: "registro", pfv: "por favor",
  prod: "producao", exel: "excel", xls: "excel", xlsx: "excel", versaoes: "versoes",
  hgv: "hgvc", vcs: "voces", anest: "anest", wpp: "whatsapp",
  zap: "whatsapp", logar: "entrar", printar: "print",
  raque: "raqui", raquianestesia: "raqui", sedasao: "sedacao", revizar: "revisar",
  brutu: "bruto", relacao: "lista", guia: "aba",
  reexportacao: "reenvio", reexportou: "reenviou",
};

const vocabulary = [
  "producao", "paciente", "procedimento", "ficha", "hospital", "afranio", "anestesista",
  "procedimentos", "anestesia", "agrupamento", "anestesiologista", "endoscopia",
  "planilha", "planilhas", "copiar", "coluna", "colunas", "excel", "revisar", "revisao",
  "registro", "versao", "versoes", "extras", "arquivo", "arquivos", "baixar", "download",
  "retirar", "retirada", "retirei", "engano", "remover", "removi", "confirmar", "confirmacao",
  "duplicado", "duplicada", "problema", "suporte", "sincronizou", "classificacao",
  "sedacao", "peridural", "raqui", "bloqueio", "duracao", "horario", "acesso", "senha",
];

// Uma edição, inclusive troca de vizinhas. Só corrige se houver um único candidato.
function near(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) {
    return a.length < b.length ? a.slice(i) === b.slice(i + 1) : b.slice(i) === a.slice(i + 1);
  }
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function word(w: string): string {
  if (Object.hasOwn(aliases, w)) return aliases[w];
  if (w.endsWith("s") && vocabulary.includes(w.slice(0, -1))) return w;
  if (w.length < 5 || w.length > 18 || vocabulary.includes(w) || /\d/.test(w)) return w;
  const options = vocabulary.filter(v => near(w, v));
  return options.length === 1 ? options[0] : w;
}

export function normalizeProduction(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\bbai\s+xar\b/g, "baixar")
    .replace(/\b(?:h\s*g\s*v\s*c)\b/g, "hgvc")
    .replace(/[^\da-z:+,]+/g, " ").replace(/,(?!\d)/g, " ")
    .trim().split(/\s+/).map(word).join(" ");
}

// O alvo de um verbo negado não deve prevalecer sobre a nova solicitação.
// Preservar negativas de resultado (“não apareceu”, “não foi autorizado”).
export function requestedAction(text: string) {
  return text
    .replace(/\bnao (?:quero|preciso) (?:falar com |chamar )(?:o |um )?(?:suporte|atendente|humano)\b/g, " ")
    .replace(/\b(?:nao (?:era|foi|e|teve)|sem) (?:anestesia )?(?:geral|sedacao|raqui|peridural|bloqueio(?: regional)?)\b/g, " ")
    .replace(/\bnao (?:quero|preciso|vou|e para|precisa|pretendo) (?:de )?(?:excluir|apagar|retirar|copiar|baixar|remover|reenviar|rever|imprimir|o pdf|a planilha)\b/g, " ")
    .replace(/\bnao (?:e|foi) (?:a |uma |o )?(?:lista toda|versao|retirada errada|chd|pdf|duplicidade)\b/g, " ")
    .replace(/\bnao tenho (?:um )?problema (?:de|com o) acesso\b/g, " ")
    .replace(/\s+/g, " ").trim();
}

export function withoutSalutation(t: string) {
  return t.replace(/^(?:(?:oi|ola|bom dia|boa (?:noite|tarde)|obrigad[ao]|por favor|valeu|blz|ok|entendi|ja resolvi) )+(?:e )?/, "");
}
