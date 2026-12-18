import { productionTopics, type ProductionTopicId } from "./knowledge";

export type ProductionChoice = Readonly<{
  intent: ProductionTopicId;
  label: string;
}>;

export type ProductionTopicReply = Readonly<{
  intent: ProductionTopicId;
  reply: string;
  detail: string;
  example?: string;
  suggestions: readonly ProductionChoice[];
}>;

const menu = [
  "anest_production_busca",
  "anest_production_ficha_ausente",
  "anest_production_chd",
  "anest_production_classificacao",
  "anest_production_versions",
  "anest_production_review",
  "anest_production_copy",
  "anest_production_download",
  "anest_production_retirar_efeito",
  "anest_production_triagem",
] as const satisfies readonly ProductionTopicId[];

// Esta intenção só pode ser resolvida por uma pergunta direta.
// Não tem rótulo, detalhe, exemplo, contato externo nem destinos de navegação.
const accessIntent = "anest_production_access";
const accessQuestions = [
  "Com quem falo sobre o acesso à Produção?",
  "Não consigo acessar",
  "Não consigo entrar na Produção",
  "Como entrar no painel de Produção?",
  "Problema de acesso ao painel",
  "Como faço login na Produção?",
  "Qual é a senha da Produção?",
];

export function accessReply() {
  return {
    intent: accessIntent,
    reply: "Para questões relacionadas ao acesso ao painel de Produção, entre em contato com o responsável interno pelo serviço.",
    suggestions: [],
  } as const;
}

export type ProductionReply = ProductionTopicReply | ReturnType<typeof accessReply>;

export function isTopic(id: unknown): id is ProductionTopicId {
  return typeof id === "string" && Object.hasOwn(productionTopics, id);
}

function choice(intent: ProductionTopicId): ProductionChoice {
  return { intent, label: productionTopics[intent].label };
}

export function getProductionMenu(): readonly ProductionChoice[] {
  return menu.map(choice);
}

export function topicReply(intent: ProductionTopicId): ProductionTopicReply {
  const topic = productionTopics[intent];
  return {
    intent,
    reply: topic.answer,
    detail: topic.detail,
    ...(topic.example && { example: topic.example }),
    suggestions: topic.related.map(choice),
  };
}

// Sem origem, somente os atalhos iniciais são válidos. Nunca tratar o texto
// de um botão ou um identificador fornecido pelo cliente como resposta.
export function selectProductionChoice(
  intent: unknown,
  from?: unknown,
): ProductionTopicReply | undefined {
  if (!isTopic(intent)) return;
  const allowed: readonly ProductionTopicId[] = from === undefined
    ? menu
    : isTopic(from) ? productionTopics[from].related : [];
  return allowed.includes(intent) ? topicReply(intent) : undefined;
}

// Correspondência apenas de frases completas cadastradas. Mantém números,
// negações, horários e sinais das técnicas. Não guarda a mensagem recebida.
function questionKey(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[?!.,…“”"]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildQuestionIndex() {
  const index = new Map<string, ProductionReply["intent"]>();
  function add(intent: ProductionReply["intent"], phrases: readonly string[]) {
    for (const phrase of phrases) {
      const key = questionKey(phrase);
      const existing = index.get(key);
      if (!key || (existing && existing !== intent)) {
        throw new Error("Pergunta inválida ou ambígua na base de Produção.");
      }
      index.set(key, intent);
    }
  }

  add(accessIntent, accessQuestions);
  for (const id of Object.keys(productionTopics)) {
    if (!isTopic(id)) continue;
    const topic = productionTopics[id];
    add(id, [topic.question, topic.label, ...topic.variants]);
  }
  return index;
}

const questions = buildQuestionIndex();

export function answerProductionQuestion(text: string): ProductionReply | undefined {
  const intent = questions.get(questionKey(text));
  if (intent === accessIntent) return accessReply();
  return intent ? topicReply(intent) : undefined;
}
