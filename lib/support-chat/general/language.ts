// Só o texto de trabalho passa por aqui. Não gravar texto livre no contexto.
const aliases: Record<string, string> = {
  vc: "voce", vcs: "voces", q: "que", oq: "o que", pq: "por que", tb: "tambem",
  n: "nao", kd: "cade", hj: "hoje", tbm: "tambem", pfv: "por favor",
  cm: "como", pcte: "paciente", pct: "paciente", hrs: "horas", reg: "registro",
  dash: "dashboard", hosp: "hospital", prod: "producao", hgv: "hgvc", hgc: "hgvc",
  bkp: "backup", logar: "entrar", sinc: "sincronizacao", sync: "sincronizacao",
  sincronia: "sincronizacao", qrcode: "qr", cel: "celular", pc: "computador",
  tablet: "ipad", note: "computador", notebook: "computador", zap: "whatsapp",
  r1: "residente", r2: "residente", r3: "residente",
  pdff: "pdf", pfd: "pdf",
};

const vocabulary = [
  "afranio", "hospital", "dashboard", "producao", "assinatura", "assinar", "ficha", "fichas",
  "buscar", "prontuario", "procedimento", "paciente", "versao", "versoes", "baixar", "download",
  "copiar", "atualizar", "enviado", "enviei", "exportei", "exportar", "exportacao", "servidor",
  "sincronizou", "sincronizada", "sincronizado", "sincronizar", "sincronizacao", "confirmacao",
  "imprimir", "impressora", "impressao", "iphone", "aplicativo", "computador", "compartilhar",
  "residente", "preceptor", "plantao", "passagem", "backup", "restaurar", "suporte", "atendente",
  "conexao", "internet", "senha", "validar", "validador", "autenticacao", "biometria", "perfil",
];

// Uma edição ou uma transposição. Não escolher entre candidatos empatados.
function near(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.length < b.length
    ? a.slice(i) === b.slice(i + 1) : b.slice(i) === a.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function correct(word: string) {
  if (Object.hasOwn(aliases, word)) return aliases[word];
  if (word.length < 5 || word.length > 16 || /\d/.test(word) || vocabulary.includes(word) ||
    vocabulary.includes(word.replace(/s$/, "")) || /^(buscaram|busca|busco|baixei|envio|enviar|envia|enviou|passar|assina|copiei|copio|copia|credito|folha|fechar|ficar|exporta|importar|assinei|confirma|inicio|pacientes|ativo|ganha|senhas)$/.test(word)) return word;
  const candidates = vocabulary.filter(item => near(word, item));
  return candidates.length === 1 ? candidates[0] : word;
}

export function normalizeGeneral(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\bh\s*g\s*v\s*c\b/g, "hgvc").replace(/\bwi[- ]fi\b/g, "wifi")
    .replace(/\b(?:qr code|q r)\b/g, "qr").replace(/\be-mail\b/g, "email")
    .replace(/\bpre[- ]anestesica/g, "preanestesica").replace(/[^a-z0-9]+/g, " ")
    .trim().split(" ").map(correct).join(" ");
}

// Remover apenas a intenção recusada. "Não apareceu" e "não sincronizou"
// são resultados importantes para o diagnóstico.
export function requestedAction(t: string) {
  return t.replace(/^(?:(?:oi|ola|opa|bom dia|boa tarde|boa noite|por favor|obrigad[ao]|valeu|entendi|ok|blz) )+/, "")
    .replace(/ por favor$/, "")
    .replace(/^(?:esquece|esqueca|deixa pra la) (?:a |o )?(?:impressao|imprimir|baixar|download|copia|copiar) /, "")
    .replace(/\bnao (?:quero|vou|preciso|pretendo) (?:de |da |do )?(?:baixar|imprimir|copiar|reenviar|exportar|assinar|falar com (?:o |um )?(?:suporte|atendente)|suporte)\b/g, " ")
    .replace(/\bnao (?:e|era|foi|estou) (?:no |na |a |o )?(?:conta pro|pro(?! (?:hospital|painel|dashboard|site|hgvc|afranio))|dashboard|aplicativo|ipad|iphone|computador|hgvc|afranio|producao|impressora)\b/g, " ")
    .replace(/\s+/g, " ").trim();
}
