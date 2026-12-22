import { topicIds, topics, type Topic } from "./knowledge";
import { keywords, normalize } from "./language";

const questions = new Map<string, Topic>();
const phrases = new Map<string, Topic>();
const samples: { id: Topic; terms: string[] }[] = [];
const frequency = new Map<string, number>();
for (const id of topicIds) {
  const { question, variants, label } = topics[id];
  questions.set(normalize(question), id);
  for (const phrase of variants) questions.set(normalize(phrase), id);
  const terms = new Set<string>();
  for (const example of [question, label, ...variants]) {
    const text = normalize(example);
    phrases.set(text, id);
    const tokens = keywords(text);
    tokens.forEach(t => terms.add(t));
    if (tokens.length > 1) samples.push({ id, terms: tokens });
  }
  for (const token of terms) frequency.set(token, (frequency.get(token) ?? 0) + 1);
}

export const exactQuestion = (text: string) => questions.get(text);
export const exactPhrase = (text: string) => phrases.get(text);

function weight(term: string) {
  return Math.log(1 + topicIds.length / (frequency.get(term) ?? topicIds.length));
}

// Último recurso após as regras de contexto. Exigir dois indícios e margem
// suficiente sobre o segundo assunto. Não adivinhar ações destrutivas.
export function nearest(text: string, last?: Topic): Topic | undefined {
  const query = keywords(text);
  if (query.length < 2 || query.length > 16) return;
  const scores = new Map<Topic, number>();
  const total = query.reduce((s, t) => s + weight(t), 0);
  for (const { id, terms } of samples) {
    const common = terms.filter(t => query.includes(t));
    if (common.length < 2 || common.length < terms.length / 2) continue;
    const matched = common.reduce((s, t) => s + weight(t), 0);
    const score = 2 * matched / (total + terms.reduce((s, t) => s + weight(t), 0))
      + (last && topics[last].related.includes(id) ? 0.04 : 0);
    if (score > (scores.get(id) ?? 0)) scores.set(id, score);
  }
  const [first, second] = [...scores].sort((a, b) => b[1] - a[1]);
  if (!first || first[1] < 0.7 || first[1] - (second?.[1] ?? 0) < 0.07) return;
  if (/^(?:excluir|remover|apagar|arquivar|limpar|aplicar_backup|chave|renovar_pdf)/.test(first[0])) return;
  return first[0];
}
