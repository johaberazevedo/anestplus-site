"use client";

import { Fragment, useState } from "react";
import { Foto, Icone } from "./Foto";
import { useCompacto } from "./Midia";

const etapas = [
  ['receber', 'Avaliação pré-anestésica', 'No ambulatório, o anestesiologista registra a avaliação, revisa os escores e gera o termo de consentimento. A equipe autorizada consulta as avaliações enviadas à unidade. O paciente também pode levar a avaliação impressa.'],
  ['assinatura', 'Registro e assinatura da anestesia', 'O anestesiologista revisa e assina a ficha no aplicativo, confirma o envio ao hospital e acompanha a sincronização.'],
  ['agenda', 'Recebimento pela coordenação', 'A equipe autorizada localiza as fichas enviadas ao hospital e pode conferir cada atendimento sem depender da circulação do papel.'],
  ['producao', 'Conferência da produção', 'Um plano ainda sem cadastro aparece como pendência. A equipe confere o atendimento e revisa os valores antes de fechar o mês.']
] as const;

function posicionar(botao: HTMLButtonElement) {
  if (!window.matchMedia("(max-width:800px)").matches) return;
  requestAnimationFrame(() => {
    const y = botao.getBoundingClientRect().top;
    if (y < 6 || y > window.innerHeight * 0.38)
      botao.scrollIntoView({ block: "start", behavior: "instant" });
  });
}

function Exemplo({ etapa }: { etapa: number }) {
  const [id, titulo] = etapas[etapa];
  const avaliacao = id === "receber";
  const envio = id === "assinatura";
  return (
    <div className="view" key={id}>
      {avaliacao || id === "agenda" ? (
        <div className={avaliacao ? "stage ambulatorio" : "stage"}>
          <button className="art org" data-open={id} aria-label={"Ampliar " + titulo}>
            <Foto nome={avaliacao ? "receber" : "painel"} className="tablet" alt={avaliacao ? "Avaliações pré-anestésicas na coordenação" : "Fichas na coordenação"} />
            <Foto nome={avaliacao ? "preaparelho" : "telefone"} className="mobile" alt={avaliacao ? "Pré-anestésica no aplicativo" : "Resumo do caso no aplicativo"} />
          </button>
        </div>
      ) : (
        <div className="still" id="picture">
          <button className={envio ? "synced" : "desktop"} data-open={envio ? "recibo" : id}
            aria-label={"Ampliar " + titulo}>
            {envio && <Foto nome="recibo" className="recibo-app" alt="Ficha institucional e confirmação do envio" />}
            <Foto nome={id} className={envio ? "recibo-lupa" : "table-only"} alt={titulo + " com dados fictícios"} />
          </button>
        </div>
      )}
      <div className="below"><span id="example-note">{envio ? "Sincronização simulada" : "Dados fictícios"}</span></div>
    </div>
  );
}

export function Fluxo() {
  const [ativo, selecionar] = useState(0);
  const compacto = useCompacto();
  return (
    <section id="fluxo" className="org product" aria-labelledby="capitulo">
      <div className="bound show">
        <div className="chapter">
          <p className="kicker"><span className="org">O percurso da ficha</span></p>
          <h2 id="capitulo"><span className="org">Da avaliação à conferência da produção médica.</span></h2>
          <p className="passos">Veja como o anestesiologista, a coordenação e a equipe de faturamento acompanham cada etapa, conforme seus acessos.</p>
          <div id="scenes" className="scenes">
            {etapas.map(([id, titulo, descricao], i) => (
              <Fragment key={id}>
                <article data-key={id}>
                  <button aria-expanded={ativo === i} aria-controls={"show-" + id}
                    onClick={e => { selecionar(i); posicionar(e.currentTarget); }}>
                    <span>0{i + 1}</span>{titulo}<Icone nome="arrow" />
                  </button>
                  <div id={"show-" + id} hidden={ativo !== i}><p>{descricao}</p>
                  </div>
                </article>
                {compacto && ativo === i && <Exemplo etapa={ativo} />}
              </Fragment>
            ))}
          </div>
        </div>
        {!compacto && <Exemplo etapa={ativo} />}
      </div>
    </section>
  );
}

const paineis = [
  [
    "consulta-producao",
    "Critérios de remuneração",
    "Confira a regra e a vigência aplicadas a cada caso. Procedimento, plano, técnica, duração e turno podem compor o cálculo.",
    "Prévia do mês"
  ],
  [
    "producao",
    "Conferência de pendências",
    "Identifique atendimentos sem valor definido, como um plano ainda sem cadastro. Revise a pendência ou justifique a exclusão.",
    "Pendências em revisão"
  ],
  [
    "historico",
    "Fechamento e retificações",
    "Após o fim do mês, confirme os itens e valores. Se uma ficha chegar depois, registre a justificativa da retificação e compare as versões.",
    "Versão 2 após retificação"
  ]
] as const;

function Painel({ indice }: { indice: number }) {
  const [id, , , legenda] = paineis[indice];
  return (
    <div className="painel" data-state={id}>
      <button data-open={id} className="painel-imagem" aria-label={"Ampliar " + legenda}>
        <Foto key={id} nome={id} alt={legenda + " com valores fictícios"} />
      </button>
      <div className="legenda-papel"><small aria-live="polite">{legenda} · Valores fictícios</small></div>
    </div>
  );
}

export function Producao() {
  const [ativo, selecionar] = useState(0);
  const compacto = useCompacto();
  return (
    <section id="fechar" className="org producao">
      <div className="bound">
        <div className="painel-head">
          <div>
            <p className="kicker">Produção do serviço</p>
            <h2>O que ainda falta conferir antes de fechar o mês?</h2>
          </div>
          <p className="bodycopy">Confira a produção de cada anestesiologista, identifique atendimentos pendentes e acompanhe os valores calculados conforme as regras do serviço.</p>
        </div>
        <div className="competencia">
          <div className="opcoes" role="group" aria-label="Exemplos de produção">
            {paineis.map(([id, titulo, descricao], i) => (
              <Fragment key={id}>
                <button data-fin={id} aria-pressed={ativo === i}
                  onClick={e => { selecionar(i); posicionar(e.currentTarget); }}>
                  <b>{titulo}</b><span>{descricao}</span>
                </button>
                {compacto && ativo === i && <Painel indice={ativo} />}
              </Fragment>
            ))}
          </div>
          {!compacto && <Painel indice={ativo} />}
        </div>
        <div className="retifica">
          <h3>Uma ficha chegou depois do fechamento. E agora?</h3>
          <div><p>A equipe pode revisar a produção, registrar a justificativa da retificação e comparar as versões do fechamento. A ficha anestésica assinada permanece intacta.</p>
            <button data-open="historico" className="plain">Ver um exemplo no histórico <Icone nome="arrow" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
