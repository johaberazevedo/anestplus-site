import { generalTopics, type GeneralTopic, type Topic, type TopicId } from "./knowledge";
import { normalizeGeneral } from "./language";

export function isTopic(value: unknown): value is Topic {
  return typeof value === "string" && Object.hasOwn(generalTopics, value);
}

export function intentOf(topic: Topic): TopicId {
  return `anest_dashboard_${topic}`;
}

export function choice(topic: Topic, label: string = generalTopics[topic].label) {
  return { intent: intentOf(topic), label };
}

export function topicReply(id: Topic) {
  const topic: GeneralTopic = generalTopics[id];
  return {
    intent: intentOf(id),
    reply: topic.answer,
    ...(topic.detail && { detail: topic.detail }),
    ...(topic.example && { example: topic.example }),
    suggestions: generalTopics[id].related.map(destination => choice(destination)),
  };
}

// Quanto mais assuntos usam uma palavra, menos ela ajuda a distinguir a pergunta.
const stop = new Set(("a o as os de do da das dos em no na nos nas pra para por pelo pela e ou " +
  "um uma que qual como onde quando se meu minha meus minhas ao com eu tem esta ja isso " +
  "o que quero preciso consigo posso da tenho pode tem fica aqui esse essa no la anest").split(" "));

function words(text: string) {
  return new Set(text.split(" ").filter(w => w.length >= 3 && !stop.has(w) && !/\d/.test(w)));
}

const exact = new Map<string, Topic | null>();
const patterns: { id: Topic; terms: Set<string> }[] = [];
const frequencies = new Map<string, number>();
const ids = Object.keys(generalTopics).filter(isTopic);

for (const id of ids) {
  const item = generalTopics[id];
  const seen = new Set<string>();
  for (const phrase of [item.label, item.question, ...item.variants]) {
    const key = normalizeGeneral(phrase);
    exact.set(key, exact.has(key) && exact.get(key) !== id ? null : id);
    const terms = words(key);
    if (terms.size >= 2) patterns.push({ id, terms });
    for (const word of terms) seen.add(word);
  }
  for (const word of seen) frequencies.set(word, (frequencies.get(word) ?? 0) + 1);
}

export function exactTopic(normalized: string) {
  return exact.get(normalized) ?? undefined;
}

function weight(term: string) {
  return Math.log(1 + ids.length / (frequencies.get(term) ?? 1));
}

// Último recurso para paráfrases. Exigir mais de uma pista, vantagem clara
// e polaridade compatível. Nunca resolver um incidente só por semelhança.
export function similarTopic(normalized: string) {
  const input = words(normalized);
  if (input.size < 2 || input.size > 18) return;
  const inputWeight = [...input].reduce((n, word) => n + weight(word), 0);
  const scores = new Map<Topic, number>();
  for (const { id, terms } of patterns) {
    if (terms.has("nao") !== input.has("nao")) continue;
    let common = 0, total = 0, matched = 0;
    for (const term of terms) {
      const value = weight(term);
      total += value;
      if (input.has(term)) {
        common += value;
        if (term !== "nao") matched++;
      }
    }
    if (matched < 2) continue;
    const score = 2 * common / (total + inputWeight);
    if (score > (scores.get(id) ?? 0)) scores.set(id, score);
  }
  const [first, next] = [...scores.entries()].sort((a, b) => b[1] - a[1]);
  if (!first || first[1] < 0.69 || first[1] - (next?.[1] ?? 0) < 0.08) return;
  if (["risco", "exposicao", "residente_envio", "hospital_errado", "confirmou_falta", "profissional_errado"].includes(first[0])) return;
  return first[0];
}
