"use client";

import { useEffect, useState } from "react";
import { LockKeyhole } from "lucide-react";
import type { GeneralContext } from "@/lib/support-chat/general/matcher";
import { normalizeGeneral, requestedAction } from "@/lib/support-chat/general/language";

// Somente perguntas diretas. A unidade isolada, a rede da impressora e as
// mensagens de sincronização continuam no atendimento comum.
export function asksForNetwork(text: string, context?: GeneralContext) {
  if (text.length > 160 || context?.last === "exposicao" || context?.exposure) return false;
  const t = requestedAction(normalizeGeneral(text));
  if ((context?.pending === "sincronizacao" || context?.pending === "aviso") && t === "wifi") return false;
  return /^(?:(?:qual(?: e)?|como (?:acesso|conecto|entrar|conectar)|preciso|quero|me passa) )?(?:(?:a |da |o |do |no |na |ao )?(?:senha|acesso|nome) )?(?:(?:da|do|de|o|a|ao|na|no) )?(?:rede wifi|wifi|rede do hgvc)(?: (?:do |no )?(?:hospital |hospital do )?hgvc)?$/.test(t);
}

type Result = { reply: string } | { error: string };

// O conteúdo é efêmero e pertence somente ao cartão montado, nunca à conversa.
function NetworkAnswer() {
  const [result, setResult] = useState<Result>();
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = window.setTimeout(() => controller.abort(), 10000);
    async function read() {
      try {
        const response = await fetch("/api/support-chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic: "anest_wifi_hgvc" }),
          cache: "no-store",
          credentials: "same-origin",
          redirect: "error",
          signal: controller.signal,
        });
        if (!active) return;
        if (response.status === 401) {
          setResult({ error: "Entre novamente no Dashboard para consultar a orientação." });
          return;
        }
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (typeof data?.reply !== "string" || !data.reply.trim()) throw new Error();
        if (active) setResult({ reply: data.reply });
      } catch {
        if (active) setResult({ error: "Não foi possível consultar a orientação. Confira a conexão ou procure a equipe da unidade." });
      } finally {
        window.clearTimeout(timer);
      }
    }
    void read();
    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return (
    <p className="whitespace-pre-line text-sm leading-6 text-zinc-700 [overflow-wrap:anywhere]" role="status">
      {!result ? "Consultando a orientação…" : "reply" in result ? result.reply : result.error}
    </p>
  );
}

export function NetworkGuidance() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    function hide() {
      if (document.hidden) setVisible(false);
    }
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, []);

  return (
    <article className="space-y-3 rounded-2xl border border-[#e4e6dc] bg-white p-4 shadow-xs">
      <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#273820]">
        <LockKeyhole size={17} aria-hidden />Wi-Fi institucional
      </h3>
      {visible ? <NetworkAnswer /> : (
        <p className="text-sm leading-6 text-zinc-700">
          Se estiver no HGVC, consulte a orientação da unidade em uma tela privada. Em outra unidade, confirme a rede com a equipe local.
        </p>
      )}
      <button type="button" aria-expanded={visible} onClick={() => setVisible(!visible)}
        className="min-h-11 w-full rounded-xl bg-[#162014] px-3 py-2 text-sm font-semibold text-white hover:bg-[#30422a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94701e]">
        {visible ? "Ocultar orientação" : "Consultar orientação do HGVC"}
      </button>
    </article>
  );
}
