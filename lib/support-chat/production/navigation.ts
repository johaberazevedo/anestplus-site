import { getProductionMenu, isTopic, type ProductionChoice } from "./catalog";
import { productionTopics } from "./knowledge";
import { normalizeProduction } from "./language";
import { chooseProductionReply, getProductionReply, type ProductionTurn } from "./matcher";

// Uma entrada nula permite voltar do menu sem reaplicar o contexto do tema anterior.
// Apenas as respostas locais entram no histórico. O rascunho fica no campo de texto.
export type ChatHistory = readonly (ProductionTurn | null)[];
export type ChatAction =
  | { type: "back" | "home" | "reset" }
  | { type: "select"; intent: string }
  | { type: "ask"; text: string };

const menu = getProductionMenu();
const maxSteps = 30;

export function choicesFor(turn?: ProductionTurn | null): readonly ProductionChoice[] {
  return turn?.suggestions ?? menu;
}

export function titleFor(turn: ProductionTurn): string | undefined {
  if (turn.intent === "anest_production_access") return;
  if (turn.context.pending) return "Vamos esclarecer sua dúvida";
  if (isTopic(turn.intent)) return productionTopics[turn.intent].label;
  return "Suporte de Produção";
}

export function navigate(history: ChatHistory, action: ChatAction): ChatHistory {
  const current = history.at(-1);
  // O encaminhamento reservado só aparece na resposta imediata, nunca no histórico.
  const prior = current?.intent === "anest_production_access" ? [] : history.slice(1 - maxSteps);
  let next: ProductionTurn | undefined;
  switch (action.type) {
    case "reset":
      return [];
    case "back":
      return history.slice(0, -1);
    case "home":
      if (!current) return history;
      return prior.length ? [...prior, null] : [];
    case "select":
      if (!choicesFor(current).some(option => option.intent === action.intent)) return history;
      next = chooseProductionReply(action.intent, current?.context);
      break;
    case "ask": {
      const text = action.text.trim();
      if (!text) return history;
      const command = normalizeProduction(text);
      if (command === "voltar") return navigate(history, { type: "back" });
      if (/^(?:menu|menu inicial|inicio|voltar ao inicio)$/.test(command)) {
        return navigate(history, { type: "home" });
      }
      next = getProductionReply(text, current?.context);
      break;
    }
  }
  if (!next) return history;
  if (next.reset) return [];
  if (next.intent === "anest_production_access" || next.intent === "anest_production_acesso_inesperado") {
    return [next];
  }
  return [...prior, next];
}
