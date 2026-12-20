"use client";

import {
  createContext, useContext, useEffect, useRef, useState, useSyncExternalStore,
  type MouseEvent, type ReactNode,
} from "react";
import { Foto, Icone, midias, type Imagem } from "./Foto";

const compacto = "(max-width:800px)";
function observarLargura(atualizar: () => void) {
  const media = window.matchMedia(compacto);
  media.addEventListener("change", atualizar);
  return () => media.removeEventListener("change", atualizar);
}
export function useCompacto() {
  return useSyncExternalStore(observarLargura, () => window.matchMedia(compacto).matches, () => false);
}

type Filme = "sala" | "ajuste" | "construcao" | "completo";
const EmDetalhe = createContext(false);

// Só carrega o vídeo ao entrar em cena. Preserva a pausa manual durante a rolagem.
export function useVideo(filme: Filme) {
  const video = useRef<HTMLVideoElement>(null);
  const [pausado, setPausado] = useState(true);
  const [manual, definir] = useState<boolean | null>(null);
  const [visivel, mostrar] = useState(false);
  const [automatico, permitir] = useState(false);
  const emDetalhe = useContext(EmDetalhe);

  useEffect(() => {
    const alvo = video.current;
    if (!alvo) return;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rede = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const preferencia = () => permitir(!reduzir.matches && !rede?.saveData);
    const limite = filme === "sala" ? 0 : 0.28;
    let naTela = false;
    const atualizar = () => mostrar(naTela && !document.hidden);
    const observar = new IntersectionObserver(([entrada]) => {
      naTela = entrada.isIntersecting && entrada.intersectionRatio >= limite;
      atualizar();
    }, { threshold: limite });
    const estado = () => setPausado(alvo.paused);
    observar.observe(alvo);
    preferencia();
    reduzir.addEventListener("change", preferencia);
    document.addEventListener("visibilitychange", atualizar);
    alvo.addEventListener("play", estado);
    alvo.addEventListener("pause", estado);
    alvo.addEventListener("error", estado);
    return () => {
      observar.disconnect();
      reduzir.removeEventListener("change", preferencia);
      document.removeEventListener("visibilitychange", atualizar);
      alvo.removeEventListener("play", estado);
      alvo.removeEventListener("pause", estado);
      alvo.removeEventListener("error", estado);
      alvo.pause();
    };
  }, [filme]);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const caminho = midias + filme + ".mp4";
    if (!visivel || emDetalhe || !(manual ?? automatico)) {
      el.pause();
      return;
    }
    if (el.getAttribute("src") !== caminho) el.src = caminho;
    el.muted = true;
    if (el.paused) void el.play().catch(() => setPausado(el.paused));
  }, [visivel, emDetalhe, filme, manual, automatico]);

  function iniciar() {
    const el = video.current;
    if (el?.readyState) el.currentTime = 0;
    definir(true);
  }
  function alternar() {
    const el = video.current;
    if (!el) return;
    definir(el.paused);
    if (!el.paused) el.pause();
    else {
      if (!el.getAttribute("src")) el.src = midias + filme + ".mp4";
      el.muted = true;
      void el.play().catch(() => setPausado(true));
    }
  }
  return { video, pausado, iniciar, alternar };
}

const Sala = createContext<ReturnType<typeof useVideo> | null>(null);
export function VideoSala() {
  const sala = useContext(Sala);
  return (
    <div className="theatre" aria-hidden="true">
      <video ref={sala?.video} id="sala" muted loop playsInline preload="none"
        poster={midias + "centro.webp"} tabIndex={-1} />
    </div>
  );
}
export function ControleSala() {
  const sala = useContext(Sala);
  const texto = (sala?.pausado ? "Reproduzir" : "Pausar") + " vídeo de fundo";
  return (
    <button id="motion" title={texto} aria-label={texto} onClick={sala?.alternar}>
      <Icone nome={sala?.pausado ? "play" : "pause"} />
    </button>
  );
}
function Fundo({ children }: { children: ReactNode }) {
  const sala = useVideo("sala");
  return <Sala.Provider value={sala}>{children}</Sala.Provider>;
}

type Destaque = { tipo: "foto"; nome: Imagem; alt: string } | { tipo: "video"; nome: Filme };
const legendas: Partial<Record<Imagem, string>> = {
  ficha: "Exemplo fictício sem assinatura", prepdf: "Exemplo fictício sem assinatura",
  termo: "Exemplo fictício sem assinatura", recibo: "Sincronização simulada",
  sintetico: "Versão 1 · Valores fictícios", analitico: "Versão 1 · Valores fictícios",
  historico: "Versão 2 · Valores fictícios", financeiro: "Valores fictícios",
  "consulta-producao": "Valores fictícios", producao: "Valores fictícios",
};
const filmes = {
  completo: "Conheça o Anest+ Pro", ajuste: "Ajuste do gráfico de sinais vitais",
  construcao: "Preenchimento da linha do tempo", sala: "Centro cirúrgico",
};

function Detalhe({ item }: { item: Destaque }) {
  const [ampliado, ampliar] = useState(false);
  const quadro = useRef<HTMLDivElement>(null);

  function zoom(e: MouseEvent) {
    const alvo = e.target;
    let x = 0.5, y = 0.5;
    if (alvo instanceof HTMLImageElement) {
      const caixa = alvo.getBoundingClientRect();
      x = (e.clientX - caixa.x) / caixa.width;
      y = (e.clientY - caixa.y) / caixa.height;
    }
    ampliar(!ampliado);
    requestAnimationFrame(() => {
      const el = quadro.current;
      if (el) el.scrollTo(ampliado ? 0 : x * el.scrollWidth - el.clientWidth / 2,
        ampliado ? 0 : y * el.scrollHeight - el.clientHeight / 2);
    });
  }

  if (item.tipo === "video") {
    return <>
      <div className="canvas">
        <video src={midias + item.nome + ".mp4"} autoPlay controls playsInline
          muted={item.nome !== "completo"} controlsList="nodownload" aria-label={filmes[item.nome]} />
      </div>
      <div id="vtools"><span>{filmes[item.nome]}</span></div>
    </>;
  }

  const tamanho = item.nome === "producao" ? "table-only" : retratos.has(item.nome) ? "tall" : "";
  return <>
    <div className={ampliado ? "canvas zoomed" : "canvas"} ref={quadro}
      onClick={e => { if (e.target instanceof HTMLImageElement) zoom(e); }}>
      <Foto nome={item.nome} alt={item.alt} className={tamanho} eager />
    </div>
    <div id="vtools">
      <button onClick={zoom}>{ampliado ? "Ajustar à tela" : "Ampliar"}</button>
      <span>{legendas[item.nome] ?? "Dados fictícios"}</span>
    </div>
  </>;
}

const retratos = new Set([
  "unidade-a", "unidade-b", "ficha", "avaliacao", "padrao", "prepdf", "termo", "revisar",
  "historia", "inicio", "doses", "calendario", "financeiro", "monitor", "recibo",
  "novo", "seriada", "sintetico", "analitico",
]);

// Destinos dos links compartilhados antes da mudança da vitrine.
const atalhos: Record<string, Record<string, string>> = {
  individual: { "como-funciona": "pre", demonstracao: "visao", faq: "duvidas" },
  grupos: {
    vantagens: "ficha", producao: "fechar", seguranca: "controle", implantacao: "implantar",
    "ficha-assinada-title": "ficha", "registro-title": "ficha", "coordenacao-title": "fluxo",
    "producao-title": "fechar", "demonstrativos-title": "relatorios", "seguranca-title": "controle",
    "implantacao-title": "implantar", "contato-title": "contato", "hero-title": "topo"
  },
};

export function Galeria({ children, className, publico }: {
  children: ReactNode; className: string; publico: "individual" | "grupos";
}) {
  const visor = useRef<HTMLDialogElement>(null);
  const [item, exibir] = useState<Destaque | null>(null);

  useEffect(() => {
    function seguirAtalho() {
      const hash = window.location.hash.slice(1);
      if (hash === "contratacao" && publico === "grupos") {
        const faq = document.getElementById(hash);
        if (faq instanceof HTMLDetailsElement) faq.open = true;
      }
      const destino = atalhos[publico][hash];
      if (destino) document.getElementById(destino)?.scrollIntoView({ behavior: "instant" });
    }
    seguirAtalho();
    window.addEventListener("hashchange", seguirAtalho);
    return () => window.removeEventListener("hashchange", seguirAtalho);
  }, [publico]);

  useEffect(() => {
    if (!item) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = anterior; };
  }, [item]);

  function abrir(e: MouseEvent<HTMLDivElement>) {
    if (!(e.target instanceof Element)) return;
    const botao = e.target.closest<HTMLButtonElement>("button[data-open],button[data-film]");
    if (!botao) return;
    const { open, film } = botao.dataset;
    const alt = botao.getAttribute("aria-label") || botao.textContent || "Demonstração do Anest+";
    if (open) exibir({ tipo: "foto", nome: open as Imagem, alt });
    else if (film) exibir({ tipo: "video", nome: film as Filme });
    visor.current?.showModal();
  }

  return (
    <div className={className} data-mode={publico} onClick={abrir}>
      <EmDetalhe.Provider value={!!item}><Fundo>{children}</Fundo></EmDetalhe.Provider>
      <dialog id="viewer" ref={visor} aria-label="Detalhe do produto" onClose={() => exibir(null)}
        onClick={e => {
          if (e.target === e.currentTarget || (e.target as Element).classList.contains("canvas")) e.currentTarget.close();
        }}>
        <button className="close" aria-label="Fechar" onClick={() => visor.current?.close()}><Icone nome="close" /></button>
        {item && <Detalhe item={item} />}
      </dialog>
    </div>
  );
}
