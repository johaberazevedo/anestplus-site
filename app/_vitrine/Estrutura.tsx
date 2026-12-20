import type { ReactNode } from "react";
import { Destino } from "./Destino";
import { Foto, Icone } from "./Foto";
import { Galeria, VideoSala, ControleSala } from "./Midia";
import { perguntas } from "./perguntas";
import styles from "../vitrine-home.module.css";

export function Estrutura({ institucional = false, className = "", children }: {
  institucional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const publico = institucional ? "grupos" : "individual";
  return (
    <Galeria className={styles.vitrine + " " + className} publico={publico}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}><defs>
        <symbol id="arrow" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7" /></symbol>
        <symbol id="up" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13" /></symbol>
        <symbol id="go" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></symbol>
        <symbol id="plus" viewBox="0 0 24 24"><path d="M2 12h20M12 2v20" /></symbol>
        <symbol id="close" viewBox="0 0 24 24"><path d="M5 5l14 14M5 19 19 5" /></symbol>
        <symbol id="play" viewBox="0 0 24 24"><path d="M7 4.8v14.4l11-7.2z" fill="currentColor" strokeWidth="1.3" /></symbol>
        <symbol id="lock" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="3" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" /></symbol>
        <symbol id="cell" viewBox="0 0 24 24"><rect x="5.5" y="2" width="13" height="20" rx="3" /><path d="M10.5 18.5h3" /></symbol>
        <symbol id="shield" viewBox="0 0 24 24"><path d="M12 2 4 5v6q.3 7 8 11 7.7-4 8-11V5zM8 12l3 3 5-6" /></symbol>
        <symbol id="sync" viewBox="0 0 24 24"><path d="M4 9a8.5 8.5 0 0 1 15-2l1 2m0-5v5h-5m5 6a8.5 8.5 0 0 1-15 2l-1-2m0 5v-5h5" /></symbol>
        <symbol id="pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" strokeWidth="3" /></symbol>
        <symbol id="qr" viewBox="0 0 24 24"><path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM14 14h3v3h-3zM21 14v3M14 21h3m4 0h-.2" /></symbol>
        <symbol id="pen" viewBox="0 0 24 24"><path d="M15 5l4 4M4 20l1-5L17 3a2.8 2.8 0 014 4L9 19zM13 21h8" /></symbol>
        <symbol id="doc" viewBox="0 0 24 24"><path d="M5 2h9l5 5v15H5zM14 2v5h5M8 12h8M8 16h6" /></symbol>
        <symbol id="versions" viewBox="0 0 24 24"><path d="M3 3v6h6M3 9a9 9 0 119 12 9 9 0 01-8-5m8-10v6l4 2" /></symbol>
      </defs></svg>
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <div className="opening" id="topo">
        <VideoSala />
        <header className="bound">
          <a className="word" href="#topo" aria-label="Anest+ início"><Foto nome="simbolo" alt="" eager />ANEST<span>+</span></a>
          <nav aria-label="Escolha o tipo de uso" className="choice">
            <Destino para="individual" aria-current={!institucional ? "page" : undefined}>Uso individual</Destino>
            <Destino para="grupos" aria-current={institucional ? "page" : undefined}>Grupos e hospitais</Destino>
          </nav>
          <nav className="tools" aria-label="Atalhos">
            <a href="#produto">O produto</a>
            <a href="#duvidas">Dúvidas</a>
            <Destino para="conta" className="login">Conta Anest+ <Icone nome="up" /></Destino>
          </nav>
        </header>

        <section id="conteudo" className="hero bound" aria-label="Anest+ Pro">
          <div className="copy">
            <p className="kicker">{institucional ? "Anest+ para grupos e hospitais" : "Anest+ Pro · iPhone e iPad"}</p>
            {institucional ? (
              <h1 className="org">Da ficha anestésica<br /><em>ao fechamento da&nbsp;produção.</em></h1>
            ) : (
              <h1 className="ind">Uma anestesia bem&nbsp;conduzida<br /><em>merece uma ficha à&nbsp;altura.</em></h1>
            )}
            {institucional ? (
              <p className="lede org">Uma plataforma para organizar o registro da anestesia, centralizar o recebimento das fichas e acompanhar a produção médica de cada hospital.</p>
            ) : (
              <p className="lede ind">Da avaliação pré-anestésica ao término da anestesia, construa sua ficha enquanto o caso acontece. Revise e gere o PDF com assinatura eletrônica avançada.</p>
            )}
            <div className="actions">
              <Destino className="gold" para={institucional ? "demo" : "teste"}>{institucional ? "Agendar demonstração" : "Testar 7 dias grátis"}<Icone nome="arrow" /></Destino>
              {institucional ? (
                <a className="text org" href="#fluxo">Conhecer o fluxo <Icone nome="go" /></a>
              ) : (
                <a className="text ind" id="ver-app" href="#visao"><span className="play"><Icone nome="play" /></span>Ver o app em uso</a>
              )}
            </div>
            {!institucional && (
              <p className="fine ind">7 dias grátis com <strong>ANESTFRIEND</strong>. Depois, R$&nbsp;89,90/mês. Cancele pela App Store.</p>
            )}
          </div>
          <ControleSala />
        </section>
      </div>
      <main>
        <section className="proof" aria-label="Uso do Anest+">
          <div className="bound">
            <div className="fact" aria-label="Mais de 15 mil registros anestésicos no Anest+, somando uso individual e institucional">
              <strong>Mais de 15 mil</strong><span><b>registros anestésicos</b><br />realizados com o Anest+</span></div>
            <div className="autoria"><span>Desenvolvido por um <br /><b>médico anestesiologista</b></span></div>
            <div className="hosp"><span>Na rotina dos<br />centros cirúrgicos</span><Foto nome="hgvc" alt="Hospital Geral de Vitória da Conquista" eager /><Foto nome="hap" alt="Hospital Afrânio Peixoto" eager /></div>
          </div>
        </section>
        {institucional && <div id="produto" />}
        {children}
        <section className="questions bound" id="duvidas">
          <div>
            <p className="kicker">Dúvidas frequentes</p>
            <h2>{institucional ? "Antes de começar." : "Antes do seu primeiro caso."}</h2>
            <div className="ajuda"><span>Ficou com alguma dúvida?</span><Destino className="plain" para="whatsapp">Falar pelo WhatsApp <Icone nome="up" /></Destino>
            </div>
          </div>
          <div id="answers">
            {perguntas[publico].map(([titulo, texto], i) => (
              <details key={titulo} id={institucional && i === perguntas.grupos.length - 1 ? "contratacao" : undefined}>
                <summary>{titulo}<Icone nome="plus" /></summary>
                <p>{texto}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="closing" id="contato">
          <div className="bound">
            <div>
              {institucional ? (
                <h2 className="org">Como o Anest+ funcionaria<br /><em>no seu serviço?</em></h2>
              ) : (
                <h2 className="ind">Teste o Anest+<br /><em>em um plantão real.</em></h2>
              )}
              {institucional ? (
                <p className="org">Conheça o Anest+ em uma demonstração conduzida pelo médico anestesiologista que desenvolveu a plataforma, com exemplos adaptados à rotina do seu serviço.</p>
              ) : (
                <p className="ind">Crie sua primeira ficha, experimente seus protocolos e veja como o Anest+ se encaixa na sua maneira de trabalhar.</p>
              )}
              <div className="actions"><Destino className="gold" para={institucional ? "demo" : "teste"}>{institucional ? "Agendar demonstração" : "Testar 7 dias grátis"}<Icone nome="arrow" /></Destino>
                {institucional ? (
                  <Destino className="text org" para="individual">Para uso individual <Icone nome="arrow" /></Destino>
                ) : (
                  <Destino className="text ind" para="loja">Ver na App Store <Icone nome="up" /></Destino>
                )}
              </div>
              {!institucional && (
                <small className="ind">7 dias grátis com ANESTFRIEND. Depois, R$&nbsp;89,90/mês. Cancele pela App Store.</small>
              )}
            </div>

          </div>
        </section>
        {!institucional && (
          <aside className="ind convite">
            <div className="bound">
              <div>
                <h2>A ideia é utilizar o Anest+ com toda a equipe?</h2>
                <p>Conheça os recursos para grupos de anestesiologia e hospitais.</p>
              </div>
              <Destino para="grupos" className="plain">Conhecer o Anest+ institucional <Icone nome="arrow" /></Destino>
            </div>
          </aside>
        )}
      </main>
      <footer>
        <div className="bound limitations"><p>O Anest+ apoia o registro e a avaliação. O julgamento clínico e a vigilância anestésica cabem ao profissional. O serviço é responsável por encaminhar os documentos ao prontuário e pela guarda definitiva.</p>
        </div>
        <div className="bound atalhos">
          <div>
            <a className="word" href="#topo" aria-label="Anest+ início"><Foto nome="simbolo" alt="" eager />ANEST<span>+</span></a>
            <small>© Anest+ · Johaber Medrado Azevedo</small></div>
          <nav aria-label="Produto">
            <strong>Anest+</strong><Destino para="individual">Uso individual</Destino>
            <Destino para="grupos">Grupos e hospitais</Destino>
            <Destino para="conta">Conta Anest+</Destino>
            <Destino para="loja">App Store</Destino>
          </nav>
          <nav aria-label="Atendimento">
            <strong>Atendimento</strong><Destino para="whatsapp">WhatsApp</Destino>
            <Destino para="email">E-mail</Destino>
            <Destino para="instagram">Instagram</Destino>
            <Destino para="suporte">Suporte</Destino>
          </nav>
          <nav aria-label="Informações">
            <strong>Informações</strong><Destino para="validar">Validar ficha</Destino>
            <Destino para="termos">Termos de uso</Destino>
            <Destino para="privacidade">Privacidade</Destino>
          </nav>
        </div>
      </footer>
    </Galeria>
  );
}
