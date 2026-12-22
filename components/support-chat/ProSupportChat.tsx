"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { SupportMascot } from "./SupportMascot";
import {
  ArrowLeft, CalendarDays, ChevronDown, ChevronRight, CircleUserRound, DatabaseBackup,
  FilePenLine, Headphones, Hospital, House, Lightbulb, Minus, RotateCcw, Search,
  Send, ShieldCheck, X, type LucideIcon,
} from "lucide-react";
import { menu, type ProTurn } from "@/lib/support-chat/pro/matcher";
import { navigate, type Action, type History } from "@/lib/support-chat/pro/navigation";

const shortcuts: Record<string, LucideIcon> = {
  menu_account: CircleUserRound,
  menu_search: Search,
  menu_hospital: Hospital,
  menu_case: FilePenLine,
  menu_backup: DatabaseBackup,
  menu_shifts: CalendarDays,
  suporte: Headphones,
};

const focusStyle = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94701e]";
const toolStyle = "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#46553f] transition enabled:hover:bg-[#eff2eb] disabled:text-zinc-400 " + focusStyle;
const headerButton = "grid size-10 shrink-0 place-items-center rounded-xl text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#e2cf83]";

function Choices({ turn, onChoose }: {
  turn?: ProTurn | null;
  onChoose: (id: string) => void;
}) {
  const options = turn?.choices ?? menu();
  if (!options.length) return null;
  const grid = !turn || turn.id === "welcome" || turn.id === "thanks";
  if (grid) {
    return (
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Assuntos da Conta Anest+">
        {options.map(({ id, label }) => {
          const Icon = shortcuts[id] ?? Headphones;
          const wide = id === "suporte" && options.length % 2 === 1;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChoose(id)}
              className={"flex min-h-[54px] min-w-0 items-center gap-2 rounded-2xl border border-[#e2e5da] px-2.5 py-2 text-left text-[13px] leading-[1.25] font-semibold text-[#253420] shadow-xs transition hover:border-[#b9963b]/70 hover:bg-[#fdfbf3] active:bg-[#f4f3e9] max-[375px]:gap-1 max-[375px]:px-1.5 max-[375px]:text-xs sm:px-3 " + focusStyle + (wide ? " col-span-2 justify-center bg-[#f4f6ee]" : " bg-white max-[375px]:flex-col max-[375px]:justify-center max-[375px]:text-center")}
            >
              <Icon size={18} strokeWidth={1.8} aria-hidden className="shrink-0 text-[#61714e]" />
              <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
            </button>
          );
        })}
      </div>
    );
  }
  const question = turn.context.pending || !turn.context.last;
  const heading = question ? "Escolha uma opção" : "Assuntos relacionados";
  return (
    <div role="group" aria-label={heading}>
      <p className="mb-2 text-xs font-semibold text-[#57644f]">{heading}</p>
      <div className="grid gap-1.5">
        {options.map(({ id, label }, index) => (
          <button
            type="button"
            key={id}
            onClick={() => onChoose(id)}
            className={"flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[#e0e5d9] bg-white px-3 py-2 text-left text-[13px] leading-5 font-semibold text-[#36482e] transition hover:border-[#b9963b]/65 hover:bg-[#fdfbf3] " + focusStyle}
          >
            <span><span className="mr-2 font-medium text-[#68765f]">{index + 1}.</span>{label}</span><ChevronRight size={16} className="shrink-0 text-[#957327]" aria-hidden />
          </button>
        ))}
      </div>
    </div>
  );
}

// Só links editoriais, sem interpolar dados do visitante ou da conversa.
const destinations: Record<string, string> = {
  "https://anestplus.com/pro/dashboard": "/pro/dashboard",
  "https://anestplus.com/pro/login": "/pro/login",
  "https://anestplus.com/pro/cadastro": "/pro/cadastro",
  "https://anestplus.com/pro/esqueci-senha": "/pro/esqueci-senha",
  "https://anestplus.com/#residencia": "/#residencia",
  "https://anestplus.com/validar": "/validar",
  "https://wa.me/5571992288755": "https://wa.me/5571992288755",
  "mailto:anestplus@outlook.com": "mailto:anestplus@outlook.com",
};

function Text({ children }: { children: string }) {
  return children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\x60[^\x60]+\x60)/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("\x60")) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    if (!Object.hasOwn(destinations, link[2])) return link[1];
    return (
      <a key={i} href={destinations[link[2]]} target="_blank" rel="noopener noreferrer"
        className={"rounded-sm font-bold text-[#465d37] underline underline-offset-2 " + focusStyle}>
        {link[1]}
      </a>
    );
  });
}

function Answer({ turn }: { turn: ProTurn }) {
  return (
    <article className="rounded-2xl border border-[#e4e6dc] bg-white px-4 pt-3.5 shadow-xs [overflow-wrap:anywhere]">
      <h3 className="mb-1.5 text-[15px] leading-5 font-bold text-[#273820]">{turn.title}</h3>
      <p className="pb-3.5 text-sm leading-[1.55] text-zinc-700"><Text>{turn.reply}</Text></p>
      {turn.detail && (
        <details className="group border-t border-[#ecece3]">
          <summary className={"flex min-h-11 cursor-pointer items-center gap-2 rounded-lg text-[13px] font-bold text-[#526243] " + focusStyle}>
            Mais detalhes<ChevronDown size={15} className="ml-auto group-open:rotate-180" aria-hidden />
          </summary>
          <p className="pb-3 text-sm leading-relaxed text-zinc-700">{turn.detail}</p>
        </details>
      )}
      {turn.example && (
        <details className="group border-t border-[#ecece3]">
          <summary className={"flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg text-[13px] font-bold text-[#526243] hover:text-[#162014] [&::-webkit-details-marker]:hidden " + focusStyle}>
            <Lightbulb size={16} aria-hidden />Ver exemplo
            <ChevronDown size={15} className="ml-auto transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="pb-3 text-sm leading-relaxed text-zinc-700"><Text>{turn.example}</Text></p>
        </details>
      )}
    </article>
  );
}

export function ProGuidance({ turn, onChoose }: {
  turn?: ProTurn | null;
  onChoose: (id: string) => void;
}) {
  return (
    <>
      <div aria-live="polite" aria-atomic="true">
        {turn ? <Answer key={turn.id} turn={turn} /> : (
          <div className="px-1">
            <h3 className="text-lg font-bold tracking-tight text-[#162014]">Como posso ajudar?</h3>
            <p className="mt-1 text-sm leading-5 text-zinc-600">Escolha um assunto ou digite sua dúvida sobre o app ou a Conta Anest+.</p>
          </div>
        )}
      </div>
      <Choices turn={turn} onChoose={onChoose} />
    </>
  );
}

export default function ProSupportChat() {
  const id = useId();
  const launcher = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const panel = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<History>([]);
  const [canSend, setCanSend] = useState(false);
  const [failed, setFailed] = useState(false);
  const turn = history.at(-1);
  const hasSteps = history.length > 0;
  const previous = history.slice(0, -1).filter((step): step is ProTurn => !!step);

  function clearDraft() {
    if (input.current) input.current.value = "";
    setCanSend(false);
  }

  function move(action: Action) {
    clearDraft();
    setFailed(false);
    try {
      setHistory(navigate(history, action));
    } catch {
      // Falhas de eventos não passam pelo limite de erros de renderização.
      // Encerrar somente o estado do chat, sem registrar a pergunta ou o erro.
      setHistory([]);
      setFailed(true);
    }
  }

  function dismiss(end: boolean) {
    clearDraft();
    setFailed(false);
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
      setFailed(false);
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
      panel.current?.toggleAttribute("data-compact", viewport.height < 460);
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
  }, [open, history, failed]);

  return (
    <>
      <button
        type="button"
        ref={launcher}
        aria-label={history.length ? "Retomar assistente da Conta Anest+" : "Abrir assistente da Conta Anest+"}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(true)}
        className={"fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 size-14 overflow-hidden rounded-full border border-[#b9963b]/25 bg-white shadow-2xl shadow-zinc-950/20 ring-4 ring-[#162014]/8 transition motion-safe:hover:scale-[1.03] hover:ring-[#b9963b]/18 sm:right-5 " + focusStyle + (open ? " invisible" : "")}
      >
        <SupportMascot open={open} />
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
            height: "min(654px, calc(var(--chat-height, 100dvh) - max(.5rem, env(safe-area-inset-bottom)) - max(.5rem, env(safe-area-inset-top))))",
          }}
          className="group/panel fixed right-2 z-40 flex w-[calc(100%-1rem)] max-w-[412px] flex-col overflow-hidden rounded-[26px] border border-[#b9963b]/20 bg-[#fafaf7] shadow-2xl shadow-zinc-950/20 sm:right-5"
        >
          <header className="flex shrink-0 items-center gap-2.5 max-[365px]:gap-1.5 border-t border-[#d9c57d]/50 bg-[#162014] px-3 py-3 text-white sm:pl-4 group-data-[compact]/panel:py-1">
            <div className="size-10 shrink-0 overflow-hidden rounded-[14px] bg-white">
              <Image src="/brand/anest-symbol.png" alt="" width={40} height={40} className="size-10 object-cover" />
            </div>
            <h2 id={id + "-title"} className="mr-auto leading-5">
              <span className="block text-[15px] font-extrabold tracking-tight">Suporte Anest+</span>
              <span className="block text-xs max-[365px]:text-[11px] font-medium text-[#e2cf83]">Conta Anest+ · Pro</span>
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
            {failed && (
              <p role="alert" className="rounded-xl bg-amber-50 p-3 text-sm text-amber-950">
                Não consegui abrir essa orientação. Escolha outro assunto ou reinicie o atendimento.
              </p>
            )}
            <ProGuidance turn={turn} onChoose={id => move({ type: "select", id })} />
            {previous.length > 0 && (
              <details key={history.length + (turn?.id ?? "inicio")} className="group">
                <summary className={"flex min-h-10 cursor-pointer list-none items-center justify-center gap-1.5 rounded-xl text-xs font-semibold text-[#57644f] [&::-webkit-details-marker]:hidden " + focusStyle}>
                  Orientações anteriores ({previous.length})
                  <ChevronDown size={14} className="transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <ol className="space-y-3">
                  {previous.map((item, index) => (
                    <li className="border-l-2 border-[#d7cca8] pl-3 text-[13px] leading-5 text-zinc-600" key={index}>
                      {item.title && <strong className="block text-[#36482e]">{item.title}</strong>}
                      <Text>{item.reply}</Text>
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </div>

          <footer className="shrink-0 border-t border-[#e5e7de] bg-white px-3 pb-3 sm:px-4 group-data-[compact]/panel:pb-1">
            {hasSteps && (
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
            <form onSubmit={submit} autoComplete="off" className={"flex items-center gap-2 " + (!hasSteps ? "pt-3 group-data-[compact]/panel:pt-1" : "")}>
              <input
                ref={input}
                type="text"
                autoComplete="off"
                spellCheck={false}
                autoCorrect="off"
                maxLength={700}
                enterKeyHint="send"
                aria-label="Digite sua dúvida sobre o Anest+"
                aria-describedby={id + "-privacy"}
                placeholder="Digite sua dúvida..."
                onChange={event => setCanSend(!!event.currentTarget.value.trim())}
                className="h-12 group-data-[compact]/panel:h-10 min-w-0 flex-1 rounded-2xl border border-zinc-300 bg-white px-3.5 text-base text-zinc-900 outline-none placeholder:text-zinc-500 focus:border-[#b9963b] focus:ring-2 focus:ring-[#b9963b]/15 sm:text-sm"
              />
              <button
                type="submit"
                aria-label="Enviar pergunta"
                disabled={!canSend}
                className={"grid size-12 group-data-[compact]/panel:size-10 shrink-0 place-items-center rounded-2xl bg-[#162014] text-white transition enabled:hover:bg-[#30422a] disabled:bg-[#e6eae2] disabled:text-[#697362] " + focusStyle}
              >
                <Send size={19} aria-hidden />
              </button>
            </form>
            <p id={id + "-privacy"} className="mt-2 flex group-data-[compact]/panel:mt-1 group-data-[compact]/panel:text-[10px] items-center justify-center gap-1.5 text-center text-[11px] leading-4 font-medium text-zinc-600">
              <ShieldCheck size={14} aria-hidden className="shrink-0 text-[#60734f]" />
              Não envie dados de pacientes, arquivos ou senhas.
            </p>
          </footer>
        </section>
      )}
    </>
  );
}
