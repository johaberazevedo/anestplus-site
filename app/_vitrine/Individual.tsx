"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Destino } from "./Destino";
import { Foto, Icone, midias } from "./Foto";
import { useCompacto, useVideo } from "./Midia";

const secoes = [['visao', 'Visão geral'], ['pre', 'Pré-anestésica'], ['intra', 'Anestesia'], ['protocolos', 'Protocolos'], ['ficha', 'Ficha e PDF'], ['rotina', 'Conta'], ['agenda', 'Agenda'], ['seguranca', 'Segurança'], ['residencia', 'Residentes'], ['duvidas', 'Dúvidas']] as const;

export function Atalhos() {
  const [atual, setAtual] = useState(0);
  const [aberto, abrir] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const secoesDaPagina = secoes.map(([id]) => document.getElementById(id));
    let frame = 0;
    function atualizar() {
      frame = 0;
      const limite = Math.min(240, innerHeight * 0.36);
      let ativa = 0;
      secoesDaPagina.forEach((secao, i) => {
        if (secao && secao.getBoundingClientRect().top <= limite) ativa = i;
      });
      setAtual(ativa);
    }
    function agendar() {
      if (!frame) frame = requestAnimationFrame(atualizar);
    }
    const observador = new ResizeObserver(agendar);
    observador.observe(document.body);
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    agendar();
    return () => {
      cancelAnimationFrame(frame);
      observador.disconnect();
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, []);

  useEffect(() => {
    if (!aberto) return;
    function fechar(e: Event) {
      if (!menu.current?.contains(e.target as Node)) abrir(false);
    }
    document.addEventListener("pointerdown", fechar);
    document.addEventListener("focusin", fechar);
    return () => {
      document.removeEventListener("pointerdown", fechar);
      document.removeEventListener("focusin", fechar);
    };
  }, [aberto]);

  return (
    <nav id="jump" className={aberto ? "ind open" : "ind"} ref={menu}
      aria-label="Seções da vitrine" onKeyDown={e => {
        if (aberto && e.key === "Escape") { abrir(false); botao.current?.focus(); }
      }}>
      <div className="bound">
        <button id="directory" ref={botao} aria-label="Menu de seções" aria-controls="jump-list"
          aria-expanded={aberto} onClick={() => abrir(!aberto)}>
          <span>{secoes[atual][1]}</span><Icone nome="go" />
        </button>
        <div id="jump-list">
          <a className="mobile-top" href="#topo" onClick={() => abrir(false)}>Voltar ao início</a>
          {secoes.map(([id, nome], i) =>
            <a key={id} href={"#" + id} aria-current={i === atual ? "location" : undefined}
              onClick={() => abrir(false)}>{nome}</a>
          )}
        </div>
        <a className="back-to-top" href="#topo" aria-label="Voltar ao início"><Icone nome="arrow" /></a>
        <Destino className="solid" para="teste">Testar 7 dias grátis</Destino>
      </div>
    </nav>
  );
}

const trechos = [
  ["ajuste", "Ajustar o gráfico com o dedo"],
  ["construcao", "Preencher a linha do tempo"],
] as const;

export function Demonstracao() {
  const [trecho, escolher] = useState(0);
  const [filme, titulo] = trechos[trecho];
  const { video, pausado, alternar, iniciar } = useVideo(filme);
  const acao = pausado ? "Reproduzir" : "Pausar";
  const icone = pausado ? "play" : "pause";

  useEffect(() => {
    const atalho = document.getElementById("ver-app");
    const voltar = () => escolher(0);
    atalho?.addEventListener("click", voltar);
    return () => atalho?.removeEventListener("click", voltar);
  }, []);

  function selecionar(i: number) {
    escolher(i);
    iniciar();
    const tela = video.current;
    if (!tela) return;
    const posicao = tela.getBoundingClientRect();
    if (posicao.top < 48 || posicao.bottom > window.innerHeight - 36)
      tela.scrollIntoView({ block: "center" });
  }

  return (
    <section id="visao" className="ind demo-section">
      <div className="bound show">
        <div className="showcase">
          <p className="kicker">O aplicativo em uso</p>
          <h2>Veja o Anest+ em ação.</h2>
          <p className="bodycopy">Acompanhe o preenchimento da ficha e veja como ajustar o gráfico de sinais vitais com o dedo.</p>
          <div className="film-links" role="group" aria-label="Demonstrações do aplicativo">
            {trechos.map(([id, nome], i) => (
              <button key={id} data-clip={id} aria-pressed={i === trecho} aria-controls="piloto"
                onClick={() => selecionar(i)}>
                <span className="disc"><Icone nome="play" /></span>{nome}
              </button>
            ))}
            <button data-film="completo"><span className="disc"><Icone nome="play" /></span>Conhecer o aplicativo completo</button>
          </div>
        </div>
        <div className="vivo">
          <div className="estudio">
            <button data-open="ficha" className="pagina" aria-label="Ver ficha anestésica de exemplo"><Foto nome="ficha" alt="Ficha de demonstração sem assinatura" /></button>
            <div className="aparelho">
              <video id="piloto" ref={video} poster={midias + "quadro.webp"} muted loop
                playsInline preload="none" width={880} height={1912} aria-label={titulo} />
              <button id="toque" className={pausado ? "parado" : ""} onClick={alternar}
                aria-label={acao + " demonstração"} aria-controls="piloto">
                <span><Icone nome={icone} /></span>
              </button>
            </div>
          </div>
          <div className="transporte">
            <button id="controlar" aria-controls="piloto" onClick={alternar}>
              <Icone nome={icone} /><span>{acao}</span>
            </button>
            <button id="cinema" data-film={filme}>Ver em tela maior <Icone nome="up" /></button>
          </div>
          <small className="note">Caso fictício · Ficha sem assinatura</small>
        </div>
      </div>
    </section>
  );
}

// Título, captura completa, recorte, chamada, descrição e eventual vídeo.
const topicos = [
  ['Novo caso', 'novo', 'campoinicio', 'Os dados iniciais da ficha.', 'Identifique o paciente, o hospital e o procedimento. Confira ASA, técnica, alergias e horário de início. Se a avaliação está no aparelho, aproveite os dados já preenchidos.'],
  ['Sinais vitais', 'monitor', 'sinais', 'Construa e ajuste o gráfico com o dedo.', 'Configure o preenchimento inicial da linha do tempo. Ajuste cada sinal vital ou a tendência de uma sequência conforme os valores observados no monitor.', 'Ver o gráfico em funcionamento'],
  ['Monitores e parâmetros', 'seriada', 'gases', 'Monitorização personalizada.', 'Configure a grade para a técnica e o procedimento. Registre os monitores utilizados, a SpO₂, o EtCO₂ e os gases ao longo do caso.'],
  ['Fármacos', 'doses', 'medicacao', 'Dose, via e sequência.', 'Inclua os fármacos administrados, ajuste as doses e reorganize a sequência. A numeração ajuda a relacionar cada item à descrição da anestesia.'],
  ['Fluidos e diurese', 'seriada', 'volume', 'Distribuição automática dos volumes.', 'Informe a solução e o volume administrado por acesso. O Anest+ distribui os valores na grade da ficha para sua conferência. Registre também a diurese.'],
  ['Descrição da anestesia', 'monitor', 'detalhe-texto', 'Descrição personalizada da anestesia.', 'Comece com sua descrição habitual e ajuste a técnica, a evolução e os detalhes de cada caso.'],
  ['Evolução, intercorrências e destino', 'doses', 'fim', 'Evolução e destino do paciente.', 'Registre as intercorrências, as condutas adotadas e as condições ao término da anestesia. Informe o destino do paciente após o procedimento.']
] as const;

export function Intraoperatorio() {
  const [ativo, selecionar] = useState(1);
  const compacto = useCompacto();
  const [nome, tela, detalhe, titulo, texto, link] = topicos[ativo];

  function navegar(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const passos: Record<string, number> = {
      ArrowLeft: -1, ArrowRight: 1, ArrowUp: compacto ? -2 : -1, ArrowDown: compacto ? 2 : 1,
    };
    const passo = passos[e.key];
    if (!passo && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const n = topicos.length;
    const destino = passo ? (i + passo + n) % n : e.key === "Home" ? 0 : n - 1;
    selecionar(destino);
    document.getElementById("topic-" + destino)?.focus({ preventScroll: true });
  }

  return (
    <section id="intra" className="ind deep">
      <div className="bound intra-wrap">
        <div className="part-nav">
          <p className="kicker">Durante a anestesia</p>
          <h2>Sua ficha acompanha a anestesia.</h2>
          <p className="sem-rede">Registre sinais vitais, fármacos, parâmetros e intercorrências durante o procedimento, sem precisar reconstruir todo o caso ao final.</p>
          <p className="offline">Funciona mesmo sem internet na sala.</p>
          <div id="tabs" aria-label="Explorar itens da ficha" role="tablist" aria-orientation={compacto ? "horizontal" : "vertical"}>
            {topicos.map(([rotulo], i) => (
              <button key={rotulo} role="tab" aria-controls="detail" id={"topic-" + i}
                aria-selected={ativo === i} tabIndex={ativo === i ? 0 : -1} onClick={() => selecionar(i)}
                onKeyDown={e => navegar(e, i)}>
                {rotulo}<Icone nome="arrow" />
              </button>
            ))}
          </div>
        </div>
        <div className="part-detail" role="tabpanel" id="detail" aria-labelledby={"topic-" + ativo}>
          <button id="case-shot" className="device-shot" data-open={tela} aria-label={"Ampliar a tela de " + nome}>
            <Foto key={ativo} nome={tela} alt={nome} />
          </button>
          <div key={ativo} id="magnifier" aria-live="polite" aria-atomic="true">
            <button className="excerpt" data-open={detalhe} aria-label={"Ampliar detalhe de " + nome}>
              <Foto nome={detalhe} alt={titulo} />
            </button>
            <h3>{titulo}</h3>
            <p>{texto}</p>
            {link && <button className="plain" data-film="ajuste"><Icone nome="play" />{link}</button>}
          </div>
        </div>
        <div className="intra-foot">
          <details>
            <summary>Preencha dados iniciais com a câmera<Icone nome="plus" /></summary>
            <p>Quando disponível, use a câmera para auxiliar no preenchimento dos dados iniciais. Confira os campos reconhecidos e ajuste o que for necessário antes de salvar.</p>
            <button className="plain" data-open="novo">Ver a tela de novo caso</button>
          </details>
          <span>Capturas do aplicativo · Dados fictícios</span>
        </div>
      </div>
    </section>
  );
}

const relatos = [
  [
    "“O maior ganho foi chegar ao fim do caso com a ficha praticamente pronta pra revisar e assinar.”",
    "Daniel M. — Anestesiologista"
  ],
  [
    "“A leitura final ficou mais clara. Fármacos, horários e descrição aparecem organizados, sem depender da correria do papel.”",
    "Isabela T. — Anestesiologista"
  ],
  [
    "“No plantão, o app ajudou a manter o registro do caso em ordem sem mudar a forma como conduzo a anestesia.”",
    "Iago G. — Anestesiologista"
  ]
];

export function Depoimentos() {
  const [ativo, selecionar] = useState(0);
  const toque = useRef<{ clientX: number; clientY: number } | null>(null);
  function mover(passo: number) {
    selecionar(i => (i + passo + relatos.length) % relatos.length);
  }
  return (
    <section className="ind" id="experiencias" aria-label="Depoimentos de anestesiologistas">
      <div className="bound voices">
        <div className="quotes-title">
          <p className="kicker">Quem usa o Anest+</p>
          <div className="paging">
            <button aria-label="Depoimento anterior" data-turn="-1" onClick={() => mover(-1)}><Icone nome="arrow" /></button>
            <span id="number">{ativo + 1} / {relatos.length}</span>
            <button aria-label="Próximo depoimento" data-turn="1" onClick={() => mover(1)}><Icone nome="arrow" /></button>
          </div>
        </div>
        <div id="quotes" aria-live="polite"
          onTouchStart={e => { toque.current = e.touches.length === 1 ? e.touches[0] : null; }}
          onTouchCancel={() => { toque.current = null; }}
          onTouchEnd={e => {
            if (!toque.current) return;
            const dx = e.changedTouches[0].clientX - toque.current.clientX;
            const dy = e.changedTouches[0].clientY - toque.current.clientY;
            toque.current = null;
            if (Math.abs(dx) > 36 && Math.abs(dx) > 1.6 * Math.abs(dy)) mover(dx < 0 ? 1 : -1);
          }}>
          {relatos.map(([texto, autor], i) => (
            <figure key={autor} data-ativo={ativo === i}>
              <blockquote>{texto}</blockquote>
              <figcaption>{autor}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
