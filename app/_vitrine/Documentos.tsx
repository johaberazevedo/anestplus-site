"use client";

import { useState } from "react";
import { Destino } from "./Destino";
import { Foto, Icone } from "./Foto";

const folhas = [
  ["prepdf", "Avaliação"], ["termo", "Termo"], ["ficha", "Ficha"]
] as const;

export function Documentos({ institucional = false }: { institucional?: boolean }) {
  const [papel, selecionar] = useState<(typeof folhas)[number][0]>("ficha");
  const titulo = folhas.find(([id]) => id === papel)?.[1];
  return (
    <section id="ficha" className="prontuario">
      <div className="bound espelho">
        <div className="conteudo-papel">
          {!institucional && (
            <div className="editorial ind">
              <p className="kicker">Revisão e assinatura</p>
              <h2>Terminou a anestesia?<br />Sua ficha já ganhou forma.</h2>
              <p className="bodycopy">Ao término da anestesia, confira o gráfico, os medicamentos e a evolução que você registrou ao longo do caso. Faça os ajustes finais e assine sua ficha diretamente no aplicativo.</p>
              <button className="plain" data-open="revisar">Ver a revisão no app <Icone nome="arrow" /></button>
            </div>
          )}
          {institucional && (
            <div className="editorial org">
              <p className="kicker">Ficha anestésica institucional</p>
              <h2>Uma equipe.<br />Um padrão de registro.</h2>
              <p className="bodycopy">Cada anestesiologista mantém sua autonomia profissional. A instituição recebe fichas organizadas, com sua identidade visual e uma estrutura comum de informações.</p>
              <p className="bodycopy">O médico pode partir de um protocolo, ajustar a descrição e registrar os detalhes de cada caso. A equipe encontra os sinais vitais, os fármacos e a evolução na mesma ficha.</p>
              <button className="plain" data-open="padrao">Ver protocolo <Icone nome="arrow" /></button>
              <p className="credito">Idealizado e desenvolvido por <strong>Johaber Azevedo</strong>, médico anestesiologista, a partir dos desafios do registro na prática hospitalar.</p>
            </div>
          )}
          <div className="assinatura">
            <div>
              <Icone nome="pen" /><h3>Assinatura eletrônica avançada</h3>
              {institucional ? (
                <p className="org">O anestesiologista confirma a identidade no aparelho e assina a ficha no próprio aplicativo antes de enviá-la ao hospital.</p>
              ) : (
                <p className="ind">Assine sua ficha diretamente no iPhone ou iPad, confirmando sua identidade com Face ID, Touch ID ou o código do aparelho.</p>
              )}
            </div>
            <div>
              <Icone nome="doc" /><h3>Validação do documento</h3>
              <p>A autoria e a integridade do PDF original assinado podem ser conferidas pelo validador do Anest+.</p>
              <Destino className="plain" para="validar">Validar uma ficha <Icone nome="up" /></Destino>
            </div>
          </div>
          {!institucional && (
            <div className="folds ind">
              <details>
                <summary>Passagem do caso por QR Code<Icone nome="plus" /></summary>
                <p>Se um colega assumir a anestesia, compartilhe os dados de continuidade do caso pelo QR Code de passagem. A opção Caso completo transfere uma cópia da ficha. As assinaturas não acompanham o QR Code.</p>
              </details>
            </div>
          )}
        </div>
        <div className="folhas">
          <div className="seletor" role="group" aria-label="Documentos do caso de exemplo">
            {folhas.map(([id, texto]) => (
              <button key={id} data-paper={id} aria-pressed={papel === id} onClick={() => selecionar(id)}>{texto}</button>
            ))}
          </div>
          <button className="folha" data-open={papel} aria-label={"Ampliar " + titulo}>
            <Foto key={papel} nome={papel} alt={titulo + " com dados fictícios, sem assinatura"} />
          </button>
          <div className="legenda-papel"><small>Documentos fictícios · Sem assinatura</small></div>
        </div>
      </div>
    </section>
  );
}
