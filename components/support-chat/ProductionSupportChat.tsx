"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  ArrowLeft, BookOpen, ChevronDown, ChevronRight, Clock3, FileDown, FileMinus2,
  FileQuestion, History, Hospital, House, Lightbulb, ListChecks, MessagesSquare,
  Minus, RotateCcw, Search, Send, Sheet, ShieldCheck, X, type LucideIcon,
} from "lucide-react";
import type { ProductionChoice } from "@/lib/support-chat/production/catalog";
import type { ProductionTurn } from "@/lib/support-chat/production/matcher";
import {
  choicesFor, navigate, titleFor, type ChatAction, type ChatHistory,
} from "@/lib/support-chat/production/navigation";

const shortcuts: Partial<Record<ProductionChoice["intent"], [LucideIcon, string]>> = {
  anest_production_busca: [Search, "Buscar produção"],
  anest_production_ficha_ausente: [FileQuestion, "Ficha ausente"],
  anest_production_chd: [Hospital, "Produção CHD"],
  anest_production_classificacao: [Clock3, "Classificação e horários"],
  anest_production_versions: [History, "Versões e reenvios"],
  anest_production_review: [ListChecks, "Entender REVISAR"],
  anest_production_copy: [Sheet, "Copiar para o Excel"],
  anest_production_download: [FileDown, "Baixar PDF"],
  anest_production_retirar_efeito: [FileMinus2, "Retirada de envios"],
  anest_production_triagem: [MessagesSquare, "Outras dúvidas"],
};

const focusStyle = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94701e]";
const toolStyle = "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#46553f] transition enabled:hover:bg-[#eff2eb] disabled:text-zinc-400 " + focusStyle;
const headerButton = "grid size-10 shrink-0 place-items-center rounded-xl text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#e2cf83]";

function Choices({ turn, onChoose }: {
  turn?: ProductionTurn | null;
  onChoose: (intent: string) => void;
}) {
  const options = choicesFor(turn);
  if (!options.length) return null;
  const grid = !turn || turn.intent === "fora" || (turn.intent === "social" && !turn.context.last && !turn.context.pending);
  if (grid) {
    return (
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Assuntos da Produção">
        {options.map(({ intent, label }) => {
          const [Icon, title] = shortcuts[intent] ?? [MessagesSquare, label];
          return (
            <button
              key={intent}
              type="button"
              onClick={() => onChoose(intent)}
              className={"flex min-h-[57px] min-w-0 items-center gap-2 rounded-2xl border border-[#e2e5da] bg-white px-2.5 py-2 text-left text-[13px] leading-[1.25] font-semibold text-[#253420] shadow-xs transition hover:border-[#b9963b]/70 hover:bg-[#fdfbf3] active:bg-[#f4f3e9] max-[360px]:gap-1.5 max-[360px]:px-1.5 max-[360px]:text-xs sm:px-3 " + focusStyle}
            >
              <Icon size={18} strokeWidth={1.8} aria-hidden className="shrink-0 text-[#61714e]" />
              <span className="min-w-0 [overflow-wrap:anywhere]">{title}</span>
            </button>
          );
        })}
      </div>
    );
  }
  const heading = turn.context.pending ? "Escolha uma opção" : "Assuntos relacionados";
  return (
    <div role="group" aria-label={heading}>
      <p className="mb-2 text-xs font-semibold text-[#57644f]">{heading}</p>
      <div className="grid gap-1.5">
        {options.map(({ intent, label }) => (
          <button
            type="button"
            key={intent}
            onClick={() => onChoose(intent)}
            className={"flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[#e0e5d9] bg-white px-3 py-2 text-left text-[13px] leading-5 font-semibold text-[#36482e] transition hover:border-[#b9963b]/65 hover:bg-[#fdfbf3] " + focusStyle}
          >
            {label}<ChevronRight size={16} className="shrink-0 text-[#957327]" aria-hidden />
          </button>
        ))}
      </div>
    </div>
  );
}

function More({ example, children }: { example?: boolean; children: string }) {
  const Icon = example ? Lightbulb : BookOpen;
  return (
    <details className="group border-t border-[#ecece3]">
      <summary className={"flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg text-[13px] font-bold text-[#526243] hover:text-[#162014] [&::-webkit-details-marker]:hidden " + focusStyle}>
        <Icon size={16} aria-hidden />
        {example ? "Ver exemplo" : "Mais detalhes"}
        <ChevronDown size={15} className="ml-auto transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <p className="pb-3 text-sm leading-[1.55] text-zinc-700">{children}</p>
    </details>
  );
}

function Answer({ turn }: { turn: ProductionTurn }) {
  const title = titleFor(turn);
  return (
    <article className="rounded-2xl border border-[#e4e6dc] bg-white px-4 pt-3.5 shadow-xs">
      {title && <h3 className="mb-1.5 text-[15px] leading-5 font-bold text-[#273820]">{title}</h3>}
      <p className="pb-3.5 text-sm leading-[1.55] text-zinc-700">{turn.reply}</p>
      {turn.detail && <More>{turn.detail}</More>}
      {turn.example && <More example>{turn.example}</More>}
    </article>
  );
}

export function ProductionGuidance({ turn, onChoose }: {
  turn?: ProductionTurn | null;
  onChoose: (intent: string) => void;
}) {
  return (
    <>
      <div aria-live="polite" aria-atomic="true">
        {turn ? <Answer key={turn.intent + turn.reply} turn={turn} /> : (
          <div className="px-1">
            <h3 className="text-lg font-bold tracking-tight text-[#162014]">Como posso ajudar?</h3>
            <p className="mt-1 text-sm leading-5 text-zinc-600">Escolha um assunto ou digite sua dúvida sobre a Produção.</p>
          </div>
        )}
      </div>
      <Choices turn={turn} onChoose={onChoose} />
    </>
  );
}

export default function ProductionSupportChat() {
  const id = useId();
  const launcher = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const panel = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<ChatHistory>([]);
  const [canSend, setCanSend] = useState(false);
  const turn = history.at(-1);
  const previous = history.slice(0, -1).filter((step): step is ProductionTurn => !!step);

  function clearDraft() {
    if (input.current) input.current.value = "";
    setCanSend(false);
  }

  function move(action: ChatAction) {
    const next = navigate(history, action);
    clearDraft();
    setHistory(next);
  }

  function dismiss(end: boolean) {
    clearDraft();
    if (end) setHistory([]);
    restoreFocus.current = true;
    setOpen(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.current?.value.trim();
    if (text) move({ type: "ask", text });
  }

  useEffect(() => {
    // Uma página recuperada do cache de navegação também começa sem histórico.
    function forget() {
      if (input.current) input.current.value = "";
      setCanSend(false);
      setHistory([]);
      setOpen(false);
    }
    window.addEventListener("pagehide", forget);
    return () => window.removeEventListener("pagehide", forget);
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    if (!viewport) return;
    // A área visível diminui quando o teclado móvel aparece.
    const fit = () => {
      const bottom = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      panel.current?.style.setProperty("--chat-bottom", bottom + "px");
      panel.current?.style.setProperty("--chat-height", viewport.height + "px");
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) {
      if (restoreFocus.current) launcher.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
      return;
    }
    if (!content.current) return;
    content.current.scrollTop = 0;
    content.current.focus({ preventScroll: true });
  }, [open, history]);

  return (
    <>
      <button
        type="button"
        ref={launcher}
        aria-label={history.length ? "Retomar assistente de Produção" : "Abrir assistente de Produção"}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(true)}
        className={"fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-[95] size-14 overflow-hidden rounded-full border border-[#b9963b]/25 bg-white shadow-2xl shadow-zinc-950/20 ring-4 ring-[#162014]/8 transition motion-safe:hover:scale-[1.03] hover:ring-[#b9963b]/18 sm:right-5 " + focusStyle + (open ? " invisible" : "")}
      >
        <Image src="/brand/anestonly-symbol.png" alt="" width={56} height={56} className="size-14 object-cover" />
      </button>
      {open && (
        <section
          ref={panel}
          role="dialog"
          aria-labelledby={id + "-title"}
          id={id}
          onKeyDown={event => {
            if (event.key === "Escape" && !event.nativeEvent.isComposing) {
              event.stopPropagation();
              dismiss(false);
            }
          }}
          style={{
            bottom: "calc(var(--chat-bottom, 0px) + max(.5rem, env(safe-area-inset-bottom)))",
            height: "min(650px, calc(var(--chat-height, 100dvh) - max(.5rem, env(safe-area-inset-bottom)) - max(.5rem, env(safe-area-inset-top))))",
          }}
          className="fixed right-2 z-[95] flex w-[calc(100%-1rem)] max-w-[412px] flex-col overflow-hidden rounded-[26px] border border-[#b9963b]/20 bg-[#fafaf7] shadow-2xl shadow-zinc-950/20 sm:right-5"
        >
          <header className="flex shrink-0 items-center gap-2.5 border-t border-[#d9c57d]/50 bg-[#162014] px-3 py-3 text-white sm:pl-4 [@media(max-height:460px)]:py-1">
            <div className="size-10 shrink-0 overflow-hidden rounded-[14px] bg-white">
              <Image src="/brand/anest-symbol.png" alt="" width={40} height={40} className="size-10 object-cover" />
            </div>
            <h2 id={id + "-title"} className="mr-auto leading-5">
              <span className="block text-[15px] font-extrabold tracking-tight">Suporte Anest+</span>
              <span className="block text-xs font-medium text-[#e2cf83]">Produção</span>
            </h2>
            <div className="flex">
              <button type="button" aria-label="Minimizar assistente" title="Minimizar" onClick={() => dismiss(false)} className={headerButton}>
                <Minus size={18} aria-hidden />
              </button>
              <button type="button" aria-label="Encerrar e limpar conversa" title="Encerrar e limpar conversa" onClick={() => dismiss(true)} className={headerButton}>
                <X size={19} aria-hidden />
              </button>
            </div>
          </header>

          <div
            ref={content}
            tabIndex={-1}
            role="region"
            aria-label="Orientação atual"
            className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-3 py-3 outline-none sm:px-4"
          >
            <ProductionGuidance
              turn={turn}
              onChoose={intent => move({ type: "select", intent })}
            />
            {previous.length > 0 && (
              <details key={history.length} className="group">
                <summary className={"flex min-h-10 cursor-pointer list-none items-center justify-center gap-1.5 rounded-xl text-xs font-semibold text-[#57644f] [&::-webkit-details-marker]:hidden " + focusStyle}>
                  Orientações anteriores ({previous.length})
                  <ChevronDown size={14} className="transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <ol className="space-y-3">
                  {previous.map((item, index) => (
                    <li className="border-l-2 border-[#d7cca8] pl-3 text-[13px] leading-5 text-zinc-600" key={index}>
                      {titleFor(item) && <strong className="block text-[#36482e]">{titleFor(item)}</strong>}
                      {item.reply}
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </div>

          <footer className="shrink-0 border-t border-[#e5e7de] bg-white px-3 pb-3 sm:px-4 [@media(max-height:460px)]:pb-1">
            {history.length > 0 && (
              <nav aria-label="Navegar no suporte" className="flex items-center justify-between gap-1 py-1">
                <button type="button" onClick={() => move({ type: "back" })} className={toolStyle}>
                  <ArrowLeft size={15} aria-hidden />Voltar
                </button>
                <button type="button" onClick={() => move({ type: "home" })} disabled={!turn} className={toolStyle}>
                  <House size={15} aria-hidden />Início
                </button>
                <button type="button" onClick={() => move({ type: "reset" })} className={toolStyle}>
                  <RotateCcw size={14} aria-hidden />Reiniciar
                </button>
              </nav>
            )}
            <form onSubmit={submit} autoComplete="off" className={"flex items-center gap-2 " + (!history.length ? "pt-3" : "")}>
              <input
                ref={input}
                type="text"
                autoComplete="off"
                spellCheck={false}
                autoCorrect="off"
                maxLength={1200}
                enterKeyHint="send"
                aria-label="Digite sua dúvida sobre a Produção"
                aria-describedby={id + "-privacy"}
                placeholder="Digite sua dúvida..."
                onChange={event => setCanSend(!!event.currentTarget.value.trim())}
                className="h-12 min-w-0 flex-1 rounded-2xl border border-zinc-300 bg-white px-3.5 text-base text-zinc-900 outline-none placeholder:text-zinc-500 focus:border-[#b9963b] focus:ring-2 focus:ring-[#b9963b]/15 sm:text-sm"
              />
              <button
                type="submit"
                aria-label="Enviar pergunta"
                disabled={!canSend}
                className={"grid size-12 shrink-0 place-items-center rounded-2xl bg-[#162014] text-white transition enabled:hover:bg-[#30422a] disabled:bg-[#e6eae2] disabled:text-[#697362] " + focusStyle}
              >
                <Send size={19} aria-hidden />
              </button>
            </form>
            <p id={id + "-privacy"} className="mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] leading-4 font-medium text-zinc-600">
              <ShieldCheck size={14} aria-hidden className="shrink-0 text-[#60734f]" />
              Não inclua dados de pacientes.
            </p>
          </footer>
        </section>
      )}
    </>
  );
}
