"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import styles from "./institucional.module.css";

const whatsappUrl = "https://wa.me/5571992288755";
const email = "anestplus@outlook.com";
const examples = "/screens/institucional";

const navigation = [
  { href: "#vantagens", label: "Vantagens" },
  { href: "#producao", label: "Produção" },
  { href: "#seguranca", label: "Segurança" },
  { href: "#implantacao", label: "Implantação" },
  { href: "#contato", label: "Contato" },
];

function Capture({
  src, label, width, height, kind = "web", eager = false,
  sizes = kind === "phone" ? "235px" : kind === "paper" ? "(max-width: 760px) 86vw, 410px" : "(max-width: 760px) 93vw, 1030px",
}: {
  src: string;
  label: string;
  width: number;
  height: number;
  kind?: "web" | "phone" | "paper";
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <a className={styles.capture} data-kind={kind} href={src}
      target="_blank" rel="noopener noreferrer" aria-label={`Ampliar: ${label}`}>
      <figure>
        <Image src={src} alt="" width={width} height={height} sizes={sizes} loading={eager ? "eager" : "lazy"} />
        <figcaption>{label}<ArrowUpRight size={15} aria-hidden="true" /></figcaption>
      </figure>
    </a>
  );
}

export default function Institucional() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#conteudo">Ir para o conteúdo</a>
      <header className={styles.header} onKeyDown={event => {
        if (event.key !== "Escape" || !menuOpen) return;
        setMenuOpen(false);
        menuToggle.current?.focus();
      }}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href="/" aria-label="Anest+ início">
            <Image src="/brand/anest-symbol.png" alt="" width={44} height={44} />
            <span>ANEST<span>+</span></span>
          </Link>
          <button ref={menuToggle} className={styles.menuButton} type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-controls="menu-institucional" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
          <nav id="menu-institucional" aria-label="Navegação institucional" className={styles.nav} data-open={menuOpen}>
            {navigation.map(({ href, label }) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <Link href="/" className={styles.individualLink}>Uso individual</Link>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Anest+ Pro para grupos e serviços de anestesiologia</p>
              <h1 id="hero-title">Da ficha anestésica ao fechamento da produção do serviço.</h1>
              <p>O anestesiologista registra e assina a ficha no Anest+ Pro. Com os módulos habilitados e os acessos autorizados, a coordenação confere os documentos recebidos e a equipe responsável apura os valores e fecha a competência.</p>
              <div className={styles.actions}>
                <a className={styles.goldButton} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Agendar demonstração <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className={styles.textLink} href="#contratacao">Como funciona a contratação <ArrowDown size={16} aria-hidden="true" /></a>
                <a className={styles.textLink} href="#producao">Ver como funciona a produção <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className={styles.heroMedia}>
              <Capture src={`${examples}/outubro-producao-v2.jpg`} label="Painel de produção após a retificação · outubro de 2026 · dados fictícios"
                width={1265} height={712} eager />
            </div>
          </div>
        </section>

        <section className={styles.proof} aria-label="Histórico do Anest+">
          <div className={styles.wrap}>
            <p><strong>Mais de 15 mil</strong> registros anestésicos na trajetória do Anest+.</p>
            <p>O total reúne o uso individual e institucional ao longo da trajetória do produto.</p>
          </div>
        </section>

        <section className={styles.section} id="vantagens" aria-labelledby="registro-title">
          <div className={`${styles.wrap} ${styles.clinicalGrid}`}>
            <div>
              <h2 id="registro-title">Um padrão de registro para toda a equipe.</h2>
              <p className={styles.lead}>O anestesiologista usa o mesmo Anest+ Pro. O vínculo com o hospital habilita o fluxo institucional para a conta profissional, conforme os módulos e as permissões do serviço.</p>
              <dl className={styles.rows}>
                <div><dt>Identidade do hospital e presets</dt><dd>Use uma estrutura comum de ficha, com a identidade visual da unidade. Organize técnicas, medicações e textos-base como ponto de partida, com espaço para os detalhes de cada caso.</dd></div>
                <div><dt>Registro durante o procedimento</dt><dd>Documente monitorização, sinais vitais, fármacos e evolução durante a anestesia. Os dados estruturados facilitam a leitura na saída de sala e a conferência posterior.</dd></div>
                <div><dt>Assinatura e envio institucional</dt><dd>O anestesiologista revisa e assina a ficha com assinatura eletrônica avançada. Com o envio institucional habilitado, o profissional acompanha a confirmação de recebimento no app e a ficha fica disponível para a equipe autorizada do hospital.</dd></div>
              </dl>
            </div>
            <div className={styles.phoneStage}>
              <Capture kind="phone" src="/screens/produto-descricao.jpg" label="Registro da anestesia no Anest+ Pro · dados fictícios"
                width={1206} height={2458} />
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sheet}`} aria-labelledby="ficha-assinada-title">
          <div className={`${styles.wrap} ${styles.sheetGrid}`}>
            <div className={styles.sheetCopy}>
              <h2 id="ficha-assinada-title">A ficha anestésica assinada, pronta para conferência.</h2>
              <p className={styles.lead}>O PDF reúne o cabeçalho com a identidade do hospital, a monitorização, os fármacos, o gráfico de sinais vitais e a descrição da anestesia em uma ficha organizada para leitura e revisão.</p>
              <p>No Anest+ Pro, o anestesiologista assina a ficha com assinatura eletrônica avançada. A equipe pode conferir a autoria e a integridade do PDF original pelo validador do Anest+.</p>
              <Link href="/validar" className={styles.textLink}>Acessar o validador de fichas <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className={styles.sheetImage}>
              <Capture kind="paper" src="/screens/app-pdf-final.jpg" label="Ficha anestésica assinada · captura com dados fictícios"
                width={1206} height={1694} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 49vw, 540px" />
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.linen}`} aria-labelledby="coordenacao-title">
          <div className={styles.wrap}>
            <div className={styles.gesture}>
              <h2 id="coordenacao-title">Conferência das fichas recebidas.</h2>
              <div>
                <p className={styles.lead}>A coordenação autorizada consulta as fichas do hospital, filtra por data e localiza documentos por paciente ou prontuário.</p>
                <p>Os PDFs disponíveis podem ser baixados para conferência, impressão ou encaminhamento ao prontuário, conforme a rotina do serviço. A equipe parte de um registro legível e estruturado para revisar os dados do atendimento.</p>
              </div>
            </div>
            <div className={styles.screenDetail}>
              <Capture src={`${examples}/coordenacao-fichas.jpg`} label="Coordenação hospitalar · consulta de fichas de 5 de outubro · dados fictícios"
                width={1340} height={759} />
            </div>
          </div>
        </section>

        <section className={styles.section} id="producao" aria-labelledby="producao-title">
          <div className={styles.wrap}>
            <div className={styles.gesture}>
              <h2 id="producao-title">Da produção conferida à competência fechada.</h2>
              <div>
                <p className={styles.lead}>A equipe autorizada confere as fichas, os valores apurados e as pendências com os critérios de remuneração do serviço.</p>
                <p>Cada lançamento pode ser conferido com a regra aplicada e sua vigência. Procedimento, plano, técnica, duração e turno podem compor as regras, conforme a configuração do hospital. A equipe pode copiar os dados para planilhas e reduzir a digitação manual na conferência.</p>
              </div>
            </div>

            <div className={styles.timeline}>
              <article>
                <div>
                  <p className={styles.stage}>Conferência</p>
                  <h3>Resolva as pendências antes de fechar.</h3>
                  <p>Revise itens sem valor, confira o enquadramento financeiro e registre a justificativa das exclusões. Os totais da prévia acompanham as decisões da equipe.</p>
                </div>
                <div>
                  <p>No exemplo fictício de outubro, uma ficha apareceu na prévia sem plano aplicável. A equipe conferiu a pendência e registrou a justificativa para excluir a ficha do fechamento.</p>
                  <details className={styles.evidence}>
                    <summary>Ver a prévia com a ficha pendente <ChevronDown size={19} aria-hidden="true" /></summary>
                    <Capture src={`${examples}/outubro-previa.jpg`} label="Prévia da produção · outubro de 2026 · dados fictícios"
                      width={1340} height={1235} />
                  </details>
                </div>
              </article>
              <article>
                <div>
                  <p className={styles.stage}>Fechamento</p>
                  <h3>Formalize o fechamento do mês.</h3>
                  <p>Depois do fim do mês, a equipe confirma os itens e valores conferidos. O fechamento guarda as decisões, as regras aplicadas e os totais para consulta posterior.</p>
                </div>
                <details className={styles.evidence}>
                  <summary>Consultar o fechamento original no histórico <ChevronDown size={19} aria-hidden="true" /></summary>
                  <Capture src={`${examples}/outubro-historico-v1.jpg`} label="Fechamento original no histórico de outubro · dados fictícios"
                    width={1340} height={1453} />
                </details>
              </article>
              <article>
                <div>
                  <p className={styles.stage}>Retificação</p>
                  <h3>Registre a mudança e consulte o histórico.</h3>
                  <p>Uma ficha recebida depois do fechamento pode ser analisada em uma retificação. A justificativa fica registrada, a nova versão pode ser comparada à anterior e a ficha clínica assinada é preservada.</p>
                </div>
                <div className={styles.example}>
                  <p className={styles.eyebrow}>Exemplo com dados fictícios · outubro de 2026</p>
                  <h4>Uma ficha chegou depois do fechamento.</h4>
                  <p>A equipe incluiu a ficha de R$ 800,00 e registrou a justificativa da retificação. O fechamento anterior permanece disponível para consulta no histórico.</p>
                  <dl className={styles.versionTotals}>
                    <div><dt>Fechamento original</dt><dd>R$ 500,00</dd></div>
                    <div><dt>Após a retificação</dt><dd>R$ 1.300,00</dd></div>
                  </dl>
                  <details className={styles.evidence}>
                    <summary>Ver a retificação no painel <ChevronDown size={19} aria-hidden="true" /></summary>
                    <Capture src={`${examples}/outubro-retificacao.jpg`} label="Retificação de outubro e comparação com o fechamento original · dados fictícios"
                      width={1340} height={1621} />
                  </details>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.linen}`} aria-labelledby="demonstrativos-title">
          <div className={`${styles.wrap} ${styles.reportGrid}`}>
            <div>
              <h2 id="demonstrativos-title">Demonstrativos para conferir e arquivar.</h2>
              <p className={styles.lead}>A equipe autorizada pode exportar os demonstrativos em PDF ou Excel para conferir e arquivar a produção do serviço. Cada arquivo indica se os valores ainda estão em conferência ou já foram fechados.</p>
              <dl className={styles.rows}>
                <div><dt>Sintético</dt><dd>Para acompanhar o mês em um resumo com o total apurado e as quantidades de fichas com valor, excluídas e pendentes.</dd></div>
                <div><dt>Analítico</dt><dd>Para conferir lançamento por lançamento, com os procedimentos, as regras aplicadas, os valores e os motivos dos ajustes.</dd></div>
              </dl>
            </div>
            <div className={styles.document}>
              <Capture kind="paper" src={`${examples}/outubro-v2-analitico.png`}
                label="Demonstrativo analítico após a retificação · dados fictícios" width={813} height={1150} />
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.dark}`} id="seguranca" aria-labelledby="seguranca-title">
          <div className={`${styles.wrap} ${styles.gesture}`}>
            <div>
              <h2 id="seguranca-title">Acesso autorizado e decisões rastreáveis.</h2>
              <p className={styles.lead}>Cada equipe atua no hospital ao qual está vinculada, de acordo com o perfil e os módulos habilitados. A ficha assinada e os registros de fechamento cumprem papéis distintos na conferência.</p>
              <Link href="/validar" className={styles.textLink}>Conhecer o validador <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <dl className={styles.rows}>
              <div><dt>Assinatura e validação da ficha</dt><dd>A equipe pode conferir a autoria e a integridade da ficha assinada no navegador, pelo validador do Anest+.</dd></div>
              <div><dt>PDFs do fluxo institucional</dt><dd>O PDF recebido fica disponível para consulta operacional por até 30 dias por ciclo de envio. O serviço deve encaminhar os documentos ao prontuário e providenciar sua guarda definitiva.</dd></div>
              <div><dt>Registros financeiros</dt><dd>A produção e as versões da competência ficam disponíveis por até seis meses após o encerramento do mês original. Retificações preservam o histórico nesse período. Arquive os demonstrativos definitivos antes do vencimento.</dd></div>
            </dl>
          </div>
        </section>

        <section className={styles.section} id="implantacao" aria-labelledby="implantacao-title">
          <div className={styles.wrap}>
            <div className={styles.gesture}>
              <h2 id="implantacao-title">Implantação alinhada à rotina do serviço.</h2>
              <p className={styles.lead}>A implantação parte da rotina da sala e do trabalho da coordenação e do faturamento. O fluxo é conferido com a equipe antes de entrar no dia a dia.</p>
            </div>
            <ol className={styles.implementation}>
              <li><h3>Organizar a unidade</h3><p>Mapear o registro e a conferência, cadastrar o hospital, configurar a identidade das fichas e preparar os presets.</p></li>
              <li><h3>Vincular a equipe e os módulos</h3><p>Definir quem registra e envia fichas, quem acompanha a coordenação e quem confere regras, valores e competências.</p></li>
              <li><h3>Validar o fluxo inicial</h3><p>Testar registro, assinatura, envio e recebimento. Nos serviços com o módulo financeiro, conferir os critérios de remuneração e fazer a primeira validação de fechamento com a equipe responsável.</p></li>
            </ol>
          </div>
        </section>

        <section className={`${styles.section} ${styles.contact}`} id="contato" aria-labelledby="contato-title">
          <div className={`${styles.wrap} ${styles.gesture}`}>
            <h2 id="contato-title">Veja o fluxo com a realidade do seu serviço.</h2>
            <div>
              <p className={styles.lead}>A demonstração percorre a ficha no Anest+ Pro, a conferência no hospital e a gestão da competência pela equipe responsável.</p>
              <section className={styles.contractDetails} aria-labelledby="contratacao">
                <h3 id="contratacao" tabIndex={-1}>Como funciona a contratação</h3>
                <p>O grupo médico ou hospital contrata o Anest+. Os profissionais usam o mesmo Anest+ Pro, com acesso institucional habilitado pelo vínculo à unidade e pelos módulos contratados. A assinatura individual da App Store cobre o uso pessoal. O acesso institucional depende da contratação pelo grupo ou hospital.</p>
                <p>A implantação começa pela definição da unidade e dos responsáveis. Depois, a equipe valida os vínculos e testa o envio e o recebimento da primeira ficha. Se o contrato incluir Produção, a equipe responsável confere a regra de remuneração e valida o primeiro fechamento.</p>
                <p>Cabe ao serviço encaminhar as fichas ao prontuário dentro do prazo de consulta de até 30 dias por ciclo de envio e arquivar os demonstrativos definitivos antes do fim da retenção financeira, de até seis meses após o encerramento do mês original da competência.</p>
              </section>
              <div className={styles.actions}>
                <a className={styles.darkButton} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Agendar demonstração <ArrowRight size={17} aria-hidden="true" /></a>
                <a className={styles.textLink} href={`mailto:${email}`}>Enviar e-mail <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p>© {new Date().getFullYear()} Anest+. Todos os direitos reservados.</p>
          <nav aria-label="Rodapé"><Link href="/">Uso individual</Link><Link href="/termos">Termos de Uso</Link><Link href="/privacidade">Política de Privacidade</Link></nav>
        </div>
      </footer>
    </div>
  );
}
