import type { Metadata } from "next";
import { Destino } from "../_vitrine/Destino";
import { Documentos } from "../_vitrine/Documentos";
import { Estrutura } from "../_vitrine/Estrutura";
import { Foto, Icone } from "../_vitrine/Foto";
import { Fluxo, Producao } from "../_vitrine/Institucional";
import styles from "./institucional.module.css";

const url = "https://www.anestplus.com/institucional";
const title = "Anest+ para grupos e hospitais";
const description = "Organize o registro da anestesia, centralize o recebimento das fichas e acompanhe a produção médica de cada hospital.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Anest+", locale: "pt_BR", type: "website" },
};

export default function Institucional() {
  return (
    <Estrutura institucional className={styles.institucional}>
      <Documentos institucional />
      <Fluxo />
      <div className="org bound recebimento">
        <strong>As fichas da equipe em um só lugar.</strong><div>A coordenação pode filtrar as fichas por data, localizar um atendimento por paciente ou prontuário e baixar o PDF para conferência, impressão ou envio ao prontuário.<small className="note">Consulta por até 30 dias por ciclo de envio. A instituição é responsável pela guarda definitiva.</small></div>
      </div>
      <section className="org rede deep" id="hospitais">
        <div className="bound rede-layout">
          <div className="rede-copy">
            <p className="kicker">Gestão multihospitalar</p>
            <h2>Uma equipe.<br />Vários hospitais.</h2>
            <p className="bodycopy">Os profissionais utilizam a mesma conta nos hospitais aos quais estão vinculados. Cada instituição recebe suas próprias fichas, com identidade visual e acessos definidos para a unidade.</p>
            <p className="bodycopy">Com a localização confirmada, o aplicativo identifica a unidade habilitada. O anestesiologista confere o hospital e confirma o envio da ficha.</p>
            <Destino className="plain" para="demo">Agendar demonstração <Icone nome="arrow" /></Destino>
          </div>
          <div className="exemplo-rede">
            <div className="mapa-rede">
              <div className="vinculo">
                <Foto nome="simbolo" alt="" /><span>Uma conta profissional</span></div>
              <svg className="trilhos" viewBox="0 0 400 75" preserveAspectRatio="none" aria-hidden="true"><path d="M200 0V15Q200 35 180 35H24Q4 35 4 55V75 M200 0V15Q200 35 220 35H376Q396 35 396 55V75" /></svg>
              <div className="destinos">
                <button data-open="unidade-a">
                  <span className="instituicao"><svg viewBox="0 0 32 32"><rect x="4" y="10" width="24" height="18" rx="3" /><path d="M11 10V5h10v5M16 14v10m-5-5h10" /></svg>Hospital de Exemplo</span>
                  <span className="recorte"><Foto nome="unidade-a" alt="Novo caso no Hospital de Exemplo" /></span>
                  <Foto nome="hospital-a" className="local-caso" alt="" />
                </button>
                <button data-open="unidade-b">
                  <span className="instituicao"><svg viewBox="0 0 32 32"><path d="M2 21h28M9 21a7 7 0 1 1 14 0M16 5v5M4 9l4 4M28 9l-4 4M6 26h20" /></svg>Hospital Horizonte</span>
                  <span className="recorte"><Foto nome="unidade-b" alt="Novo caso no Hospital Horizonte" /></span>
                  <Foto nome="hospital-b" className="local-caso" alt="" />
                </button>
              </div>
            </div>
            <small className="note">Hospitais fictícios</small>
          </div>
        </div>
      </section>
      <Producao />
      <section className="org soft" id="relatorios">
        <div className="bound split relatorios">
          <div className="mostruario">
            <button data-open="sintetico" aria-label="Ampliar demonstrativo sintético"><Foto nome="sintetico" alt="Demonstrativo sintético de exemplo" /></button>
            <button data-open="analitico" aria-label="Ampliar a primeira página do demonstrativo analítico"><Foto nome="analitico" alt="Primeira página do demonstrativo analítico de exemplo" /></button>
          </div>
          <div>
            <p className="kicker">Relatórios de produção</p>
            <h2>Do resumo do mês ao detalhe de cada atendimento.</h2>
            <p className="bodycopy">Copie os dados para a planilha da equipe ou exporte os demonstrativos em PDF ou Excel para conferência e arquivo.</p>
            <div className="tipos">
              <button data-open="sintetico"><b>Sintético <Icone nome="arrow" /></b>Totais do mês e situação das fichas.</button>
              <button data-open="analitico"><b>Analítico <Icone nome="arrow" /></b>Procedimentos, profissionais, critérios e valores de cada lançamento.</button>
            </div>
            <small className="note">Exemplos fictícios do primeiro fechamento, antes da retificação. O serviço confere a produção e realiza os pagamentos.</small>
          </div>
        </div>
      </section>
      <section id="controle" className="org">
        <div className="bound split secure">
          <div>
            <p className="kicker">Controle institucional</p>
            <h2>Acessos definidos.<br />Alterações rastreáveis.</h2>
            <p className="bodycopy">Cada profissional acessa os recursos da unidade conforme seu vínculo e suas permissões. A equipe pode revisar o histórico financeiro preservando a ficha clínica assinada.</p>
            <Destino className="plain" para="validar">Conhecer o validador <Icone nome="up" /></Destino>
          </div>
          <div className="folds">
            <details open>
              <summary>Assinatura e validação<Icone nome="plus" /></summary>
              <p>No validador do Anest+, a equipe pode conferir a autoria e a integridade do PDF original assinado pelo anestesiologista.</p>
            </details>
            <details>
              <summary>Consulta e guarda das fichas<Icone nome="plus" /></summary>
              <p>Cada PDF recebido fica disponível por até 30 dias por ciclo de envio. Cabe à instituição encaminhar os documentos ao prontuário e cuidar da guarda definitiva.</p>
            </details>
            <details>
              <summary>Histórico de versões<Icone nome="plus" /></summary>
              <p>As decisões e justificativas de uma retificação ficam registradas. Consulte as versões para acompanhar o que mudou.</p>
            </details>
            <small className="note">A produção e suas versões ficam disponíveis por até seis meses após o encerramento do mês original. O serviço deve arquivar os demonstrativos definitivos.</small>
          </div>
        </div>
      </section>
      <section id="implantar" className="org deep">
        <div className="bound split secure">
          <div>
            <p className="kicker">Implantação</p>
            <h2>Uma implantação alinhada à rotina do seu serviço.</h2>
            <p className="bodycopy">Começamos conhecendo a operação da equipe e os responsáveis por cada etapa. Para grupos com várias unidades, a implantação pode começar por um hospital.</p>
            <Destino className="plain" para="demo">Agendar demonstração <Icone nome="arrow" /></Destino>
          </div>
          <div className="folds">
            <details open>
              <summary>01 &nbsp; Configuração da unidade<Icone nome="plus" /></summary>
              <p>O primeiro passo é definir a identidade da ficha, os vínculos, as permissões e como a equipe vai receber os documentos.</p>
            </details>
            <details>
              <summary>02 &nbsp; Orientação e primeiros casos<Icone nome="plus" /></summary>
              <p>A equipe conhece o percurso da avaliação pré-anestésica ao procedimento e confere o envio, a assinatura e o recebimento das primeiras fichas.</p>
            </details>
            <details>
              <summary>03 &nbsp; Validação e expansão gradual<Icone nome="plus" /></summary>
              <p>Os responsáveis conferem os critérios de produção e o primeiro fechamento. A partir dessa experiência, o grupo pode avaliar a próxima unidade.</p>
            </details>
          </div>
        </div>
      </section>
    </Estrutura>
  );
}
