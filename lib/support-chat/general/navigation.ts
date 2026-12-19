import { normalizeGeneral } from "./language";
import { chooseGeneralReply, getGeneralMenu, getGeneralReply, type GeneralTurn } from "./matcher";
import { incidents } from "./protection";

export type ChatHistory = readonly (GeneralTurn | null)[];
export type ChatAction =
  | { type: "back" | "home" | "reset" }
  | { type: "ask"; text: string }
  | { type: "select"; intent: string };

export function choicesFor(turn?: GeneralTurn | null) {
  return turn?.suggestions ?? getGeneralMenu();
}

function immediate(turn?: GeneralTurn | null) {
  return turn?.intent === "anest_dashboard_login_producao" ||
    (!!turn?.context.last && incidents.has(turn.context.last));
}

// Nunca armazena a pergunta, nem reexecuta a mensagem ao voltar.
// Minimizar conserva esta pilha no componente. Encerrar descarta a pilha.
export function navigate(history: ChatHistory, action: ChatAction): ChatHistory {
  const current = history.at(-1);
  const previous = current?.context;
  const prior = immediate(current) ? [] : history.slice(-29);
  let next: GeneralTurn | undefined;
  switch (action.type) {
    case "reset": return [];
    case "back": return history.slice(0, -1);
    case "home":
      if (!current) return history;
      if (previous?.resident) return [...prior, getGeneralReply("menu", previous)];
      return prior.length ? [...prior, null] : [];
    case "select":
      if (!choicesFor(current).some(item => item.intent === action.intent)) return history;
      next = chooseGeneralReply(action.intent, previous);
      break;
    case "ask": {
      const text = action.text.trim();
      if (!text) return history;
      const command = text.length <= 1200 ? normalizeGeneral(text) : "";
      if (command === "voltar") return navigate(history, { type: "back" });
      if (/^(?:menu|menu inicial|inicio|voltar ao inicio)$/.test(command)) return navigate(history, { type: "home" });
      next = getGeneralReply(text, previous);
      break;
    }
  }
  if (!next) return history;
  if (next.reset) return [];
  if (immediate(next) || (next.context.resident && !previous?.resident)) return [next];
  return [...prior, next];
}
