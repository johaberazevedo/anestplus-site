import { topicIds, topics } from "./knowledge";

const aliases: Record<string, string> = {
  vc: "voce", vcs: "voces", q: "que", oq: "o que", pq: "por que", tb: "tambem",
  n: "nao", kd: "cade", hj: "hoje", tbm: "tambem", pfv: "por favor",
  cm: "como", pcte: "paciente", pct: "paciente", hrs: "horas", hr: "hora",
  dash: "dashboard", hosp: "hospital", prod: "producao", bkp: "backup", app: "aplicativo",
  sync: "sincronizacao", sinc: "sincronizacao", sincro: "sincronizacao",
  tel: "celular", cel: "celular", pc: "computador", zap: "whatsapp", wpp: "whatsapp",
  qrcode: "qr", notebook: "computador", r1: "residente", r2: "residente", r3: "residente",
  pdff: "pdf", pfd: "pdf", gps: "localizacao", fds: "fim de semana", preop: "pre",
  logar: "entrar", loguei: "entrei", logado: "conectado", net: "internet",
  msg: "mensagem", aap: "aplicativo", to: "estou", ta: "esta",
  anestbackup: "backup", pront: "prontuario",
};

export function plain(text: string) {
  return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/\be[- ]mail\b/g, "email").replace(/\bwi[- ]fi\b/g, "wifi")
    .replace(/\bpre[- ]?anestesic[ao]s?\b/g, "pre").replace(/\bqr[- ]?code\b/g, "qr")
    .replace(/\bback[- ]up\b/g, "backup").replace(/[^a-z0-9]+/g, " ").trim();
}

// Corrigir só termos do produto, preservando palavras válidas e ambiguidades.
const known = new Set(topicIds.flatMap(id => {
  const { question, answer, variants, label } = topics[id];
  return plain([question, answer, ...variants, label].join(" ")).split(" ");
}));
const vocabulary = (
  "anestesia anestesista anestesiologista prontuario procedimentos procedimento hospital hospitais " +
  "academico institucional pessoal conta perfil cadastro cadastrar residencia residente preceptor " +
  "conexao localizacao atualizar assinatura assinar imagem confirmar confirmacao restaurar backup " +
  "reembolso aplicativos aplicativo iphone ipad dashboard calendario plantao plantoes pagamento " +
  "financeiro producao repasse baixar download arquivo exportar exportei exportacao envio enviado " +
  "enviar enviei sincronizar sincronizacao sincronizei sincronizado sincronizada sincronizou " +
  "compartilhar transferencia passagem celular senha recuperar telefone consulta suporte contato " +
  "pesquisar buscar acesso errado errada paciente avaliar avaliacao ficha fichas ativar remover " +
  "avaliacoes visualizar editar bloquear copiar converter excluir periodo expirou recibo"
).split(" ");

function oneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.length < b.length
    ? a.slice(i) === b.slice(i + 1) : a.slice(i + 1) === b.slice(i);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function correct(word: string) {
  if (Object.hasOwn(aliases, word)) return aliases[word];
  if (word.length < 5 || word.length > 18 || known.has(word) || /\d/.test(word)) return word;
  const candidates = vocabulary.filter(x => oneEdit(word, x));
  return candidates.length === 1 ? candidates[0] : word;
}

export function normalize(text: string) {
  return plain(text).split(" ").map(correct).join(" ").replace(/\s+/g, " ").trim();
}

const skip = /^(?:e|o|a|as|os|no|na|nos|nas|por|que|quero|pra|para|um|uma|como|da|do|de|dos|das|em|com|posso|meu|minha|minhas|meus|eu|onde|qual|quais|foi|isso|aqui|pro|anest|ajuda|preciso|esta|tem|porfavor|consigo|usar|faco|fazer|pelo|pela|ao|me|se|estou|muito|favor|bom|ola|oi)$/;
export function keywords(text: string) {
  return [...new Set(text.split(" ").filter(w => !skip.test(w) && w.length > 1)
    .map(w => w.replace(/oes$/, "ao").replace(/([aeio])s$/, "$1")
      .replace(/^(sincroniz|compartilh|export|restaur|ativ|remov|apag|exclu|edit|filtr|corrig|localiz|compr|receb|baix|procur|ach|troc|pesquis|envi|busc|cadastr|convert|cancel|bloque|assin|imprim)\w*$/, "$1")))];
}
