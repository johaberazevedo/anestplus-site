import { Destino } from "./_vitrine/Destino";
import { Documentos } from "./_vitrine/Documentos";
import { Estrutura } from "./_vitrine/Estrutura";
import { Foto, Icone } from "./_vitrine/Foto";
import { Atalhos, Demonstracao, Intraoperatorio, Depoimentos } from "./_vitrine/Individual";

export default function VitrineClient() {
  return (
    <Estrutura>
      <Atalhos />
      <div id="produto" />
      <Demonstracao />
      <section id="pre" className="ind soft">
        <div className="bound split pre">
          <div className="pre-art">
            <button data-open="historia" aria-label="Ver a avaliação no aplicativo"><Foto nome="preaparelho" alt="Avaliação pré-anestésica de exemplo" /></button>
            <button data-open="avaliacao" aria-label="Ampliar escores e alertas"><Foto nome="escores" alt="Escores de risco e alertas do caso fictício" /></button>
          </div>
          <div>
            <p className="kicker">Avaliação pré-anestésica</p>
            <h2>Da consulta ao centro cirúrgico.</h2>
            <p className="bodycopy">Registre a história clínica, o exame físico, a avaliação da via aérea e o planejamento anestésico em uma sequência guiada.</p>
            <p className="bodycopy">Durante o preenchimento, o Anest+ calcula escores como STOP-Bang, Apfel, RCRI e ARISCAT, apresenta pontos de atenção e sugere orientações para o paciente.</p>
            <div className="folds">
              <details>
                <summary>Escores e estratificação de risco<Icone nome="plus" /></summary>
                <p>Consulte também CFS e DASI conforme os dados disponíveis. Confira os resultados junto aos alertas sobre apneia do sono, náuseas e vômitos, risco de aspiração e outros pontos de atenção.</p>
                <button className="plain" data-open="avaliacao">Ver escores no app</button>
              </details>
              <details>
                <summary>Orientações e termo de consentimento<Icone nome="plus" /></summary>
                <p>Revise as sugestões de orientação ao paciente, incluindo pontos de atenção sobre jejum e uso de medicamentos como os agonistas de GLP-1. O Anest+ adapta o termo de consentimento ao paciente e ao planejamento anestésico para sua revisão.</p>
                <button className="plain" data-open="termo">Ver termo de exemplo</button>
              </details>
              <details>
                <summary>Da avaliação à ficha anestésica<Icone nome="plus" /></summary>
                <p>Quando a avaliação está no seu aparelho, aproveite os dados já registrados para iniciar a ficha anestésica. Se outro colega conduzir a anestesia, o paciente pode levar a avaliação impressa.</p>
                <button className="plain" data-open="inicio">Ver criação da ficha</button>
              </details>
            </div>
            <div className="more">
              <button className="plain" data-open="prepdf">Ver avaliação</button>
              <a className="plain" href="#residencia">Pré-anestésica gratuita para residentes <Icone nome="go" /></a></div>
            <small className="note">Os cálculos e alertas apoiam a avaliação clínica do anestesiologista.</small>
          </div>
        </div>
      </section>
      <Intraoperatorio />
      <section id="protocolos" className="ind">
        <div className="bound split presets">
          <div>
            <p className="kicker">Protocolos personalizados</p>
            <h2>Seus protocolos.<br />Seu jeito de trabalhar.</h2>
            <p className="bodycopy">Utilize os protocolos disponíveis no Anest+ ou crie os seus por técnica anestésica ou procedimento. Aproveite a descrição, os fármacos e a grade de monitorização e personalize cada caso.</p>
            <div className="folds">
              <details>
                <summary>O que muda de um paciente para outro?<Icone nome="plus" /></summary>
                <p>Salve seus modelos no aparelho por técnica anestésica ou procedimento. Confira a descrição, ajuste as doses e adapte os parâmetros ao procedimento e ao que de fato aconteceu.</p>
                <button className="plain" data-open="doses">Ver descrição e fármacos</button>
              </details>
              <details>
                <summary>Posso personalizar os hospitais onde atuo?<Icone nome="plus" /></summary>
                <p>Salve os locais onde trabalha e configure o nome e o logotipo que aparecem na ficha. O acesso ao painel de uma instituição depende de vínculo institucional.</p>
              </details>
            </div>
          </div>
          <div className="preset-art">
            <button data-open="padrao" aria-label="Ampliar a seleção de protocolos"><Foto nome="protocolos" alt="Opções do protocolo Geral balanceada" /></button>
            <button className="plain" data-open="padrao">Ver protocolo no app</button>
          </div>
        </div>
        <div className="bound origin" id="problema">
          <h3>Tudo começou com 38 fichas preenchidas à mão.</h3>
          <p>Em um único dia de mutirão, o anestesiologista Johaber Azevedo percebeu quanto do preenchimento se repetia entre os procedimentos. Foi dessa experiência que nasceu o Anest+, com a proposta de tornar a documentação anestésica mais eficiente, preservando os detalhes e as particularidades de cada paciente.</p>
        </div>
      </section>
      <Documentos />
      <Depoimentos />
      <section className="bridge ind" id="rotina">
        <div className="bound">
          <div className="ind">
            <p className="kicker">Conta Anest+</p>
            <h2>Fez a ficha no iPhone?<br />Imprima pelo computador.</h2>
            <p>Escolha quais fichas e avaliações pré-anestésicas sincronizar com a Conta Anest+. Pelo computador, localize o documento por paciente ou prontuário, baixe o PDF e imprima.</p>
            <div className="more">
              <button className="plain" data-open="consulta">Fichas</button>
              <button className="plain" data-open="consultapre">Pré-anestésicas</button>
            </div>
            <Destino className="solid conta-abrir" para="conta">Acessar Conta Anest+ <Icone nome="up" /></Destino>
            <small className="note">A cópia sincronizada fica disponível por até 30 dias. O registro principal permanece no aparelho.</small>
          </div>
          <button className="screen ind" data-open="consulta" aria-label="Ampliar a tela da Conta Anest+ com dados fictícios"><Foto nome="consulta" alt="Busca por paciente e prontuário na Conta Anest+ com dados fictícios" /></button>
        </div>
      </section>
      <section id="agenda" className="ind soft">
        <div className="bound split personal">
          <div>
            <p className="kicker">Agenda e recebimentos pessoais</p>
            <h2>Seus plantões e recebimentos em um só lugar.</h2>
            <p className="bodycopy">Organize sua agenda, configure plantões recorrentes e acompanhe os valores recebidos e pendentes em cada hospital.</p>
            <div className="more">
              <button className="plain" data-open="calendario">Ver calendário</button>
              <button className="plain" data-open="financeiro">Ver pagamentos</button>
            </div>
          </div>
          <div className="dupla-agenda">
            <button data-open="calendario"><Foto nome="calendario" alt="Plantões de dezembro com o dia 29 selecionado" /></button>
            <button data-open="financeiro"><Foto nome="financeiro" alt="Pagamentos recebidos e pendentes no mesmo mês" /></button>
            <small className="note">Agenda e valores fictícios · Dezembro de 2026</small>
          </div>
        </div>
      </section>
      <section className="ind deep" id="seguranca">
        <div className="bound split protecao">
          <div>
            <p className="kicker">Segurança e privacidade</p>
            <h2>Proteção para as informações de cada paciente.</h2>
            <p className="bodycopy">O Anest+ reúne recursos de autenticação, armazenamento local e backup criptografado para ajudar a proteger os dados das suas fichas.</p>
          </div>
          <div className="garantias">
            <div>
              <Icone nome="lock" /><h3>Acesso protegido</h3>
              <p>O aplicativo bloqueia o acesso após um período de inatividade. Para voltar, use Face ID, Touch ID ou o código do aparelho.</p>
            </div>
            <div>
              <Icone nome="cell" /><h3>Armazenamento no dispositivo</h3>
              <p>A ficha permanece no aparelho e pode ser preenchida mesmo sem conexão com a internet.</p>
            </div>
            <div>
              <Icone nome="shield" /><h3>Backup criptografado</h3>
              <p>Crie uma cópia dos dados do app protegida por senha. Guarde o arquivo e a senha em locais seguros e separados. O backup não inclui os PDFs originais.</p>
            </div>
            <div>
              <Icone nome="sync" /><h3>Sincronização e disponibilidade</h3>
              <p>As cópias enviadas à Conta Anest+ ficam disponíveis por até 30 dias. Arquive os PDFs conforme a rotina do serviço.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="ind" id="residencia">
        <div className="bound residency">
          <div>
            <p className="kicker">Residência médica</p>
            <h2>Está fazendo residência em anestesiologia?</h2>
            <p>A avaliação pré-anestésica é gratuita para residentes, mediante validação do vínculo com um programa reconhecido pela SBA ou pelo MEC. Os demais recursos do Pro exigem assinatura ou acesso institucional.</p>
            <details>
              <summary>Como faço a solicitação?<Icone nome="plus" /></summary>
              <p>Crie a Conta Anest+ com o mesmo e-mail da solicitação. Reúna nome, e-mail da conta, CRM, cidade, estado, núcleo de residência e comprovante de vínculo. Após a validação, o módulo fica disponível na conta pelo período autorizado.</p>
            </details>
          </div>
          <Destino className="solid" para="residencia">Solicitar acesso gratuito <Icone nome="up" /></Destino>
        </div>
      </section>
    </Estrutura>
  );
}
