import { normalize } from "./language";
import { ask, menu, select, type ProTurn } from "./matcher";
import { isRestricted } from "./protection";

export type History = readonly (ProTurn | null)[];
export type Action = { type: "home" | "reset" | "back" }
  | { type: "select"; id: string }
  | { type: "ask"; text: string };

// A pilha guarda apenas orientações da base local e categorias de contexto.
export function navigate(history: History, action: Action): History {
  const current = history.at(-1);
  const prior = current && isRestricted(current.id) ? [] : history.slice(-23);
  let next: ProTurn;
  switch (action.type) {
    case "reset": return [];
    case "back": return history.slice(0, -1);
    case "home": return !current ? history : prior.length ? [...prior, null] : [];
    case "select": {
      const option = (current?.choices ?? menu()).find(item => item.id === action.id);
      if (!option) return history;
      next = select(option.id, current?.context);
      break;
    }
    case "ask": {
      const value = action.text.trim();
      if (!value) return history;
      const cmd = value.length < 60 ? normalize(value) : "";
      if (/^(?:voltar|volta|anterior)$/.test(cmd)) return navigate(history, { type: "back" });
      if (/^(?:inicio|inicio do chat|menu|menu inicial|voltar ao inicio)$/.test(cmd)) return navigate(history, { type: "home" });
      if (/^(?:reiniciar|recomecar|limpar conversa|encerrar)$/.test(cmd)) return [];
      if (/^[1-9]$/.test(value)) {
        const option = (current?.choices ?? menu())[Number(value) - 1];
        if (option) return navigate(history, { type: "select", id: option.id });
      }
      next = ask(value, current?.context);
      break;
    }
  }
  return isRestricted(next.id) ? [next] : [...prior, next];
}
