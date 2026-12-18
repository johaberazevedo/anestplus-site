// Os identificadores e as relações seguem o Manual Funcional da Produção.
// Só há temas navegáveis aqui. A resposta reservada fica fora do catálogo público.
const content = {
  // 1. Finalidade e áreas do Anest+
  anest_production: {
    label: "Conhecer a Produção",
    question: "Para que serve o painel de Produção?",
    variants: [
      "Como funciona a produção?",
      "O que consigo conferir aqui?",
      "Produção anestésica, por onde começo?",
    ],
    answer: "A Produção reúne os casos de um hospital por dia de procedimento. Você pode conferir versões, turno, duração e classificação, baixar os PDFs disponíveis e copiar os lançamentos para o Excel.",
    detail: "Escolha o hospital e a data, selecione a lista e clique em “Buscar produção”. A classificação ajuda a conferir os lançamentos. A aprovação do faturamento cabe à equipe.",
    related: [
      "anest_production_busca",
      "anest_production_areas",
      "anest_production_termos",
      "anest_production_limites",
    ],
  },

  anest_production_areas: {
    label: "Qual painel usar?",
    question: "Estou na tela certa? Por que aparece um campo de CRM?",
    variants: [
      "Está pedindo CRM para pesquisar",
      "Onde fica a produção anestésica?",
      "Fichas sincronizadas ou Produção?",
    ],
    answer: "Se a busca pede CRM, você está em “Fichas sincronizadas”, o dashboard que os anestesiologistas usam. Para conferir a unidade inteira, procure “Produção anestésica”.",
    detail: "Na Produção, a busca usa hospital e data. A Conta Pro individual e o faturamento institucional têm fluxos próprios. Ver um arquivo em outra área não confirma que ele chegou aqui.",
    related: [
      "anest_production_equipe",
      "anest_production_diferenca_dashboard",
      "anest_production_fluxo_pro",
    ],
  },

  anest_production_termos: {
    label: "Ficha, envio e caso único",
    question: "Qual é a diferença entre ficha, envio, versão e caso único?",
    variants: [
      "Cada ficha é um caso?",
      "Como diferenciar envio de versão?",
      "Um reenvio conta de novo?",
    ],
    answer: "A ficha é o registro preparado no aplicativo. Cada transmissão recebida pelo serviço é um envio. Os envios agrupados formam um caso único, com uma linha principal e, às vezes, versões anteriores.",
    detail: "Cada envio disponível no grupo é uma versão. Compare os documentos antes de concluir quantos procedimentos ocorreram.",
    example: "Três envios do mesmo grupo aparecem como um caso único e duas versões extras.",
    related: [
      "anest_production_agrupamento",
      "anest_production_indicadores",
      "anest_production_versao_principal",
    ],
  },

  anest_production_limites: {
    label: "O que dá para alterar?",
    question: "Consigo editar a ficha ou fechar a produção por aqui?",
    variants: [
      "Dá pra editar a ficha aqui?",
      "Onde fecho o mês?",
      "A produção calcula o pagamento?",
    ],
    answer: "Aqui você pode consultar, baixar e copiar. O painel não edita a ficha, não altera a classificação manualmente e não calcula pagamentos nem fecha o mês.",
    detail: "Para corrigir a origem, procure o anestesiologista responsável. A equipe orienta o fechamento e somente a responsável pelas planilhas pode retirar envios da Produção.",
    related: [
      "anest_production_revisao_corrigir",
      "anest_production_retirar_efeito",
      "anest_production_contato",
    ],
  },

  // 2. Equipe e responsabilidades
  anest_production_equipe: {
    label: "Quem usa cada área?",
    question: "Quem usa a Produção e quem usa o dashboard do Anest+?",
    variants: [
      "Sou auditora, qual painel uso?",
      "Onde o médico consulta as próprias fichas?",
      "Qual tela a secretaria deve usar?",
    ],
    answer: "As auditoras da empresa de pagamento e a secretária do faturamento hospitalar usam “Produção anestésica”. Os anestesiologistas consultam as próprias fichas em “Fichas sincronizadas”, no dashboard do Anest+.",
    detail: "Para corrigir uma ficha na origem, procure o anestesiologista. Para ajustar o Excel ou retirar um envio, procure a responsável pelas planilhas.",
    related: [
      "anest_production_areas",
      "anest_production_responsavel",
      "anest_production_computador",
    ],
  },

  anest_production_responsavel: {
    label: "Quem pode retirar?",
    question: "Quem pode retirar uma ficha e corrigir o Excel?",
    variants: [
      "Quem faz a planilha da produção?",
      "Toda a equipe pode retirar envios?",
      "Sou da auditoria, posso remover um caso?",
    ],
    answer: "Só a responsável pelas planilhas do Excel pode retirar envios da Produção. Se você identificou uma divergência, confira as versões e encaminhe o caso a ela pelo canal interno.",
    detail: "Se o lançamento já estiver no Excel, a mesma responsável deve conferir a linha e fazer o ajuste manual necessário.",
    related: [
      "anest_production_retirar_efeito",
      "anest_production_retirar_autorizacao",
      "anest_production_planilha_reconciliar",
    ],
  },

  anest_production_computador: {
    label: "Proteger a tela e os arquivos",
    question: "Como proteger os dados durante a conferência?",
    variants: [
      "Vou sair da mesa, como deixo a tela?",
      "Posso guardar o Excel no computador?",
      "Como conferir em um aparelho compartilhado?",
    ],
    answer: "Use apenas ambientes autorizados pela instituição para abrir ou guardar fichas e planilhas. Bloqueie a tela sempre que se afastar.",
    detail: "Antes de colar, confira o arquivo e a aba de destino. Ao pedir ajuda, descreva a ação e o problema sem reproduzir os dados que aparecem na tela.",
    related: [
      "anest_production_copias",
      "anest_production_acesso_inesperado",
      "anest_production_relato",
    ],
  },

  // 3. Origem das fichas e envio pelo aplicativo
  anest_production_envio: {
    label: "Como a ficha chega aqui?",
    question: "Como a ficha chega à Produção?",
    variants: [
      "De onde vêm as fichas?",
      "Como mandar a ficha do app pra produção?",
      "O que acontece ao exportar a ficha?",
    ],
    answer: "Na exportação institucional, o anestesiologista usa “Salvar e exportar” ou “Exportar PDF”. Peça que confira a mensagem “Ficha sincronizada com sucesso”. Depois clique de novo em “Buscar produção”.",
    detail: "O aplicativo tenta enviar o PDF e os dados da ficha. Antes de exportar, o profissional confere unidade, perfil, registro, data e procedimento no resumo. A tela de compartilhamento pode encobrir o aviso. Se faltar a confirmação, confira a lista antes de repetir o envio.",
    related: [
      "anest_production_pdf_local",
      "anest_production_falha_envio",
      "anest_production_origem_perfil",
      "anest_production_transferencia",
    ],
  },

  anest_production_pdf_local: {
    label: "PDF salvo e sincronização",
    question: "Consegui imprimir ou compartilhar o PDF. Isso confirma o envio?",
    variants: [
      "Imprimir significa que a ficha subiu?",
      "O PDF saiu, sincronizou?",
      "Compartilhei a ficha e ela não chegou",
    ],
    answer: "O PDF pode ter sido salvo, impresso ou compartilhado mesmo que o envio ao hospital tenha falhado. Peça ao profissional que confira a mensagem “Ficha sincronizada com sucesso”.",
    detail: "Repita a busca no hospital e na data do procedimento antes de pedir outra exportação. Se a ficha já chegou, confira se entrou como nova versão.",
    related: [
      "anest_production_ficha_ausente",
      "anest_production_falha_envio",
      "anest_production_fluxo_pro",
    ],
  },

  anest_production_falha_envio: {
    label: "Falha ao sincronizar",
    question: "O aplicativo exibiu “PDF exportado, mas não sincronizado”. O que conferir?",
    variants: [
      "Exportou mas não sincronizou",
      "Erro de envio no aplicativo",
      "A ficha não subiu, reenvio?",
    ],
    answer: "Confira o motivo do aviso no aplicativo. Se a conexão caiu ou o servidor demorou, repita a busca na Produção antes de pedir outro envio. A confirmação pode ter se perdido.",
    detail: "Se faltar nome, CRM, hospital ou outro campo, peça ao profissional que confira o perfil, a unidade e a ficha. Sem internet, use uma conexão autorizada. Se a ficha continuar ausente após a correção, o profissional pode exportá-la de novo. Confira se surgiu outra versão.",
    example: "Uma impressora pode funcionar mesmo quando a conexão não permite enviar a ficha ao serviço.",
    related: [
      "anest_production_exportacao_bloqueada",
      "anest_production_origem_perfil",
      "anest_production_ficha_ausente",
    ],
  },

  anest_production_origem_perfil: {
    label: "Hospital e profissional do envio",
    question: "De onde vêm o hospital, o CRM e o nome do anestesista?",
    variants: [
      "Qual perfil vai na exportação?",
      "O anestesista saiu errado",
      "De onde vem o CRM do médico?",
    ],
    answer: "O aplicativo usa o hospital selecionado e o nome e CRM do perfil ativo no momento da exportação. O registro, o paciente, a técnica e os horários vêm da ficha.",
    detail: "Se o aparelho for compartilhado, peça ao profissional que confira o perfil usado naquele envio. Trocar o perfil depois não corrige a linha antiga. Esclareça a divergência antes de copiar ou retirar.",
    related: [
      "anest_production_registro_crm",
      "anest_production_revisao_corrigir",
      "anest_production_transferencia",
    ],
  },

  anest_production_exportacao_bloqueada: {
    label: "Exportação bloqueada",
    question: "O aplicativo impediu a exportação antes de gerar o PDF. Onde verificar?",
    variants: [
      "O app barrou a exportação",
      "Não consigo gerar a ficha por causa da localização",
      "Campo obrigatório impediu exportar",
    ],
    answer: "Peça ao profissional que confira o aviso no aplicativo. Se indicar localização, verifique a permissão e a unidade reconhecida. Se indicar um campo obrigatório, corrija o dado na ficha de origem.",
    detail: "A pesquisa na Produção não libera uma exportação bloqueada. Se o aviso persistir após a conferência interna, descreva o problema ao suporte sem dados da ficha.",
    related: [
      "anest_production_envio",
      "anest_production_falha_envio",
      "anest_production_contato",
    ],
  },

  anest_production_transferencia: {
    label: "QR e envio do residente",
    question: "A ficha foi transferida por QR ou apareceu uma confirmação de residente. Ela já foi enviada?",
    variants: [
      "Transferi o caso por QR",
      "O residente precisa confirmar o envio?",
      "Passar pro outro iPad já sincroniza?",
    ],
    answer: "Transferir o caso por QR muda o aparelho que recebe a ficha. A sincronização com o serviço precisa de confirmação separada. O aviso “Confirmar envio da ficha” ainda pede uma decisão do residente.",
    detail: "Se for necessária revisão ou assinatura do anestesiologista responsável, siga a rotina da equipe antes de exportar. Confira a mensagem de sucesso e faça outra busca.",
    related: [
      "anest_production_pdf_local",
      "anest_production_origem_perfil",
      "anest_production_ficha_ausente",
    ],
  },

  anest_production_fluxo_pro: {
    label: "Conta Pro e envio institucional",
    question: "Por que uma ficha da Conta Pro não apareceu na Produção?",
    variants: [
      "A ficha está só na conta pessoal",
      "A produção recebe da Conta Pro?",
      "Enviei para o Pro e sumiu aqui",
    ],
    answer: "A conta individual e o hospital recebem envios por caminhos diferentes. Um PDF visível na Conta Pro, por si só, não confirma o envio institucional.",
    detail: "Peça ao médico que verifique o fluxo usado, a unidade selecionada e a confirmação de sincronização institucional. Consulte novamente a data do procedimento.",
    related: [
      "anest_production_areas",
      "anest_production_envio",
      "anest_production_ficha_ausente",
    ],
  },

  // 4. Consulta por hospital e data
  anest_production_busca: {
    label: "Buscar produção",
    question: "Como busco a produção do dia?",
    variants: [
      "Como consultar a produção de hoje?",
      "Quero ver os casos de ontem",
      "Como puxar a produção do dia?",
      "Busque a produção do dia",
    ],
    answer: "Escolha HGVC ou Afrânio em “Hospital”, informe a data do procedimento, selecione o tipo de produção e clique em “Buscar produção”. Espere “Buscando...” terminar.",
    detail: "A tela abre com HGVC, a data do dispositivo e Produção geral. “Busque a produção do dia” significa que ainda falta executar a primeira consulta. No HGVC, confira também a lista CHD.",
    related: [
      "anest_production_filtros_pendentes",
      "anest_production_filtros_disponiveis",
      "anest_production_empty",
      "anest_production_geral_chd",
    ],
  },

  anest_production_filtros_pendentes: {
    label: "Mudei o filtro e nada mudou",
    question: "Troquei de hospital ou de data e as linhas continuam iguais. O que aconteceu?",
    variants: [
      "Troquei o hospital, mas a tabela não mudou",
      "Mudei o dia e os casos são os mesmos",
      "O cabeçalho mudou antes das linhas",
    ],
    answer: "Clique em “Buscar produção” novamente. O cabeçalho acompanha o hospital e a data escolhidos, mas a tabela pode continuar mostrando a consulta anterior. Aguarde o novo resultado antes de copiar, baixar ou retirar.",
    detail: "Se mudou a seleção durante uma busca, espere o fim e consulte de novo. Se vir dados fora da sua autorização, interrompa a consulta, proteja a tela e avise o responsável interno imediatamente.",
    related: [
      "anest_production_atualizar",
      "anest_production_planilha_reconciliar",
      "anest_production_acesso_inesperado",
    ],
  },

  anest_production_filtros_disponiveis: {
    label: "Filtros disponíveis",
    question: "Posso buscar por mês, período, paciente, registro ou CRM?",
    variants: [
      "Posso pesquisar por período?",
      "Tem busca por nome ou prontuário?",
      "Onde filtrar por CRM?",
    ],
    answer: "A Produção consulta um hospital e um dia por vez. Você pode alternar o tipo de produção na lista consultada. Não há busca mensal, por intervalo, nome, registro, anestesista ou CRM nessa tela.",
    detail: "Para conferir um período, pesquise cada dia e controle as listas já copiadas. Para consultar por CRM, o anestesiologista usa “Fichas sincronizadas”.",
    related: [
      "anest_production_areas",
      "anest_production_data_busca",
      "anest_production_copy",
    ],
  },

  anest_production_empty: {
    label: "Lista vazia",
    question: "Não apareceu nada. Como descubro o motivo?",
    variants: [
      "A produção inteira veio vazia",
      "Nenhuma produção CHD encontrada",
      "Nenhuma produção geral encontrada",
      "Erro ao listar produção",
      "Erro interno ao listar produção",
      "Não foi possível atualizar a produção",
      "Erro inesperado ao buscar",
    ],
    answer: "Confira o hospital e a data do procedimento. Clique em “Buscar produção” e aguarde o fim da busca. No HGVC, confira Geral e CHD. No Afrânio, use Geral.",
    detail: "Se aparecer “Erro ao listar produção” ou “Não foi possível atualizar a produção”, a consulta falhou. Confira a conexão e repita a busca. Se ela terminar sem casos, confirme os envios da unidade e o prazo dos documentos.",
    example: "“Busque a produção do dia” indica que falta fazer a consulta. “Buscando...” indica que ela está em andamento.",
    related: [
      "anest_production_filtros_pendentes",
      "anest_production_ficha_ausente",
      "anest_production_prazo",
    ],
  },

  anest_production_ficha_ausente: {
    label: "Falta uma ficha",
    question: "Só uma ficha está faltando. Onde procuro?",
    variants: [
      "As outras fichas vieram, uma sumiu",
      "Cadê uma ficha que o médico enviou?",
      "Só um caso não aparece",
    ],
    answer: "Confira o hospital do envio e a data do procedimento. Repita a busca e, no HGVC, veja as duas listas. Abra as versões de uma linha correspondente. A ficha pode estar agrupada.",
    detail: "Pergunte à responsável se houve retirada. Peça ao anestesiologista que confira a sincronização e o dashboard “Fichas sincronizadas”. Verifique o prazo de disponibilidade. Se a causa continuar incerta, peça ajuda interna antes de reenviar ou retirar.",
    related: [
      "anest_production_chd_ausente",
      "anest_production_versions",
      "anest_production_diferenca_dashboard",
      "anest_production_pdf_local",
    ],
  },

  anest_production_atualizar: {
    label: "Atualizar os resultados",
    question: "A ficha foi enviada agora. A lista se atualiza sozinha?",
    variants: [
      "Aparece sozinho depois que envia?",
      "Como vejo uma ficha recém-enviada?",
      "Como recarrego a produção?",
    ],
    answer: "Clique em “Buscar produção” para ver os novos envios. Alternar entre Geral e CHD filtra somente o resultado já carregado.",
    detail: "Após uma retirada confirmada, o painel repete a última consulta. Se o hospital ou a data tiverem mudado, confirme os filtros e faça uma nova busca.",
    related: [
      "anest_production_filtros_pendentes",
      "anest_production_chd_mudanca",
      "anest_production_retirar_remanescente",
    ],
  },

  // 5. Produção geral e Produção CHD
  anest_production_chd: {
    label: "O que é CHD?",
    question: "O que é o CHD e por que sua produção é separada?",
    variants: [
      "O que significa a sigla CHD?",
      "Por que separar o CHD?",
      "Onde encontro a produção da endoscopia do HGVC?",
    ],
    answer: "CHD é o Centro de Hemorragia Digestiva, setor do Hospital Geral de Vitória da Conquista (HGVC) que realiza endoscopias e outros procedimentos. A equipe separa essa produção porque os valores de pagamento e repasse são diferentes.",
    detail: "Mantenha HGVC selecionado e escolha “Produção CHD”. Use outra aba na mesma planilha do HGVC. As regras de técnica, duração e letra A ou B são as mesmas da produção geral.",
    related: [
      "anest_production_geral_chd",
      "anest_production_chd_identificacao",
      "anest_production_chd_afranio",
      "anest_production_planilha_chd",
    ],
  },

  anest_production_chd_afranio: {
    label: "CHD no Afrânio",
    question: "Por que vejo a opção CHD quando seleciono Afrânio?",
    variants: [
      "O Afrânio tem CHD?",
      "Apareceu CHD no Afrânio",
      "Qual lista usar no Hospital Afrânio Peixoto?",
    ],
    answer: "No Afrânio Peixoto, use “Produção geral”. O filtro CHD aparece nas duas unidades, mas o setor pertence somente ao HGVC.",
    detail: "Se houver uma linha em CHD no Afrânio, confirme o hospital e a data e clique novamente em “Buscar produção”. Se persistir, confira o texto em “Bruto” e esclareça com a responsável antes de lançar no Excel.",
    related: [
      "anest_production_filtros_pendentes",
      "anest_production_chd_identificacao",
      "anest_production_responsavel",
    ],
  },

  anest_production_geral_chd: {
    label: "Geral ou CHD?",
    question: "Produção geral inclui somente anestesias gerais?",
    variants: [
      "Só anestesia geral entra na geral?",
      "Qual lista inclui sedação?",
      "Como são divididas as listas do HGVC?",
    ],
    answer: "“Produção geral” reúne os casos sem a sigla CHD no texto da anestesia da versão principal. Pode incluir sedação, bloqueio, raqui e outras técnicas. “Produção CHD” reúne os casos com a sigla.",
    detail: "A lista indica onde conferir o caso. A técnica é classificada separadamente a partir do texto da anestesia.",
    example: "“Geral + CHD” aparece na lista CHD. Uma raquianestesia sem a sigla aparece na lista geral.",
    related: [
      "anest_production_chd",
      "anest_production_chd_identificacao",
      "anest_production_chd_ausente",
      "anest_production_chd_mudanca",
    ],
  },

  anest_production_chd_identificacao: {
    label: "Como o filtro identifica CHD?",
    question: "Como o painel identifica CHD?",
    variants: [
      "Como reconhece a sigla do CHD?",
      "Endoscopia sempre entra no CHD?",
      "Escrever chd em minúsculas funciona?",
    ],
    answer: "O filtro procura as letras CHD juntas no texto da anestesia da versão principal. Confira “Bruto”. Maiúsculas e minúsculas têm o mesmo efeito. A palavra “endoscopia” sozinha não ativa o filtro.",
    detail: "Se o texto trouxer só CHD, o caso entra nessa lista, mas o tipo fica em REVISAR por falta de técnica reconhecida.",
    example: "“Sedação chd” entra em CHD. “C H D” com espaços entre as letras fica em Geral.",
    related: [
      "anest_production_bruto",
      "anest_production_classificacao",
      "anest_production_review",
    ],
  },

  anest_production_chd_ausente: {
    label: "Era CHD e ficou em Geral",
    question: "Por que a ficha apareceu em Geral quando eu esperava CHD?",
    variants: [
      "Faltou um caso na lista CHD",
      "Minha endoscopia apareceu na geral",
      "O PDF diz CHD mas a lista não",
    ],
    answer: "Confira “Bruto” na versão principal. A sigla precisa estar junta no texto da anestesia desse envio. Ela pode aparecer apenas numa versão antiga ou em outra parte do PDF.",
    detail: "Compare o documento e os horários dos envios. Se a identificação estiver incorreta, peça conferência ao anestesiologista antes de alterar o lançamento.",
    related: [
      "anest_production_chd_identificacao",
      "anest_production_chd_mudanca",
      "anest_production_download_anterior",
    ],
  },

  anest_production_chd_mudanca: {
    label: "Caso que mudou de lista",
    question: "O mesmo caso pode mudar de lista depois de um reenvio ou retirada?",
    variants: [
      "O caso passou de geral para CHD",
      "Depois da retirada o CHD mudou",
      "O mesmo caso entra nas duas listas?",
    ],
    answer: "No HGVC, primeiro o painel agrupa os envios. Depois usa a versão principal para escolher a lista. Um reenvio ou a retirada da principal pode mudar o caso de lista.",
    detail: "Um grupo fica em uma lista por vez. Se houver linhas parecidas nas duas, compare os dados de identificação. Se já houve colagem, a responsável deve conferir as duas abas do Excel.",
    example: "Se o envio mais recente tem CHD e o anterior não, retirar o mais recente pode devolver o caso à lista geral.",
    related: [
      "anest_production_versao_principal",
      "anest_production_retirar_remanescente",
      "anest_production_planilha_reconciliar",
    ],
  },

  // 6. Tabela e indicadores
  anest_production_indicadores: {
    label: "Entender os contadores",
    question: "O que significam Casos únicos, Versões extras e Revisar?",
    variants: [
      "O que são casos únicos?",
      "Como conta as versões extras?",
      "Revisar conta campos ou casos?",
    ],
    answer: "Os indicadores se referem à lista selecionada. “Casos únicos” conta grupos, um por linha. “Versões extras” conta os envios além do principal. “Revisar” conta cada caso com pendência uma só vez.",
    detail: "A cópia leva uma linha por caso único. Um caso com várias pendências soma apenas um ao contador de revisão.",
    example: "Um grupo com três envios e outro com um dão dois casos únicos, duas versões extras e duas linhas para o Excel.",
    related: [
      "anest_production_colunas",
      "anest_production_agrupamento",
      "anest_production_review",
      "anest_production_planilha_escopo",
    ],
  },

  anest_production_colunas: {
    label: "Ler a tabela",
    question: "Como leio as colunas da tabela?",
    variants: [
      "Quais são as colunas do painel?",
      "A tabela está cortada no celular",
      "Não acho a coluna Ficha",
    ],
    answer: "Na tabela, confira data, turno, registro, paciente, anestesista, tipo de produção, duração, início e fim. Na coluna “Ficha” ficam o download principal e o menu de ações. Em tela estreita, deslize a tabela para a direita.",
    detail: "O CRM e o botão de versões ficam sob o paciente. O texto original da anestesia aparece em “Bruto”, quando disponível. As colunas da tela e as do Excel são diferentes.",
    related: [
      "anest_production_registro_crm",
      "anest_production_bruto",
      "anest_production_ordem",
      "anest_production_download",
    ],
  },

  anest_production_registro_crm: {
    label: "Registro ou CRM?",
    question: "O número abaixo do paciente é o registro?",
    variants: [
      "O que é o CRM abaixo do nome?",
      "Como diferenciar o registro do paciente e o CRM?",
      "Onde está o número do paciente?",
    ],
    answer: "O CRM abaixo do paciente identifica o profissional informado no envio. O número do paciente fica na coluna “Registro”.",
    detail: "Em caso de divergência, compare o documento e o envio nas telas autorizadas. Não digite os números aqui.",
    related: [
      "anest_production_origem_perfil",
      "anest_production_diferenca_dashboard",
    ],
  },

  anest_production_bruto: {
    label: "O que é “Bruto”?",
    question: "O que significa “Bruto” na coluna “Tipo produção”?",
    variants: [
      "O que significa bruto?",
      "Onde vejo a técnica original?",
      "O tipo calculado difere do bruto",
    ],
    answer: "“Bruto” é o texto da anestesia recebido na versão principal. O destaque acima dele mostra a classificação calculada para a produção.",
    detail: "Se houver várias técnicas, a prioridade entre elas pode explicar a diferença. Confira a duração e o documento original antes de concluir que houve erro.",
    example: "Com “Raqui + geral” e 3h45, a classificação é Anestesia Geral B.",
    related: [
      "anest_production_tecnicas_combinadas",
      "anest_production_review",
    ],
  },

  anest_production_ordem: {
    label: "Ordem das linhas",
    question: "Por que a ordem das linhas mudou?",
    variants: [
      "A ficha mudou de posição",
      "A lista segue a ordem das cirurgias?",
      "Por que o reenvio subiu na tabela?",
    ],
    answer: "A lista vai do envio principal mais recente ao mais antigo. Uma nova exportação pode levar uma ficha para o topo mesmo que a cirurgia tenha sido cedo.",
    detail: "Para atualizar o Excel, confira a identificação do caso na tela autorizada. A posição da linha pode ter mudado.",
    related: [
      "anest_production_versao_principal",
      "anest_production_planilha_reconciliar",
    ],
  },

  // 7. Casos únicos, reenvios e versões
  anest_production_agrupamento: {
    label: "Quando os envios se agrupam?",
    question: "Quando dois envios são considerados o mesmo caso?",
    variants: [
      "Como o painel junta as fichas?",
      "Mudar o CRM separa o caso?",
      "O nome com outro acento cria outra linha?",
    ],
    answer: "O painel agrupa quando coincidem hospital, data do procedimento, registro e nome do paciente. CRM, horários, técnica e descrição da cirurgia não separam o grupo.",
    detail: "O sistema ignora espaços no início e no fim do registro e do nome. No nome, ignora também a diferença entre maiúsculas e minúsculas. Acentos e espaços internos podem separar grupos. No registro, maiúsculas e minúsculas fazem diferença.",
    related: [
      "anest_production_versao_principal",
      "anest_production_duplicidade",
      "anest_production_dois_procedimentos",
    ],
  },

  anest_production_versao_principal: {
    label: "Qual versão vale?",
    question: "Qual versão aparece na tabela e vai para a planilha?",
    variants: [
      "Como escolhe o envio principal?",
      "O que define a versão que vai pro Excel?",
      "Vale a última cirurgia ou o último envio?",
    ],
    answer: "Vale o envio mais recente ainda disponível na Produção, mesmo que o procedimento tenha ocorrido mais cedo. É ele que define a linha, o PDF principal e os dados copiados para o Excel.",
    detail: "O painel usa os horários, a duração, o tipo e os alertas dessa versão. Não soma durações nem escolhe automaticamente a ficha mais completa. Confira as anteriores se houver divergência.",
    related: [
      "anest_production_versions",
      "anest_production_chd_mudanca",
      "anest_production_planilha_escopo",
    ],
  },

  anest_production_versions: {
    label: "Ver versões anteriores",
    question: "Como abro e comparo versões anteriores?",
    variants: [
      "Onde abro o histórico da ficha?",
      "O que são versões extras?",
      "Como comparar os reenvios?",
      "Versões extras",
    ],
    answer: "Na coluna “Paciente”, clique no número de versões. O total inclui a principal. As extras são os outros envios do grupo. Compare data e hora de envio e técnica. Para abrir o PDF desejado, use “Baixar versão”.",
    detail: "“Ocultar versões” recolhe a lista. Abrir o histórico não altera a principal. Sem esse botão, há apenas uma versão disponível naquele grupo na consulta atual.",
    example: "Se o botão mostrar “3 versões”, há uma principal e duas anteriores.",
    related: [
      "anest_production_download_anterior",
      "anest_production_versao_principal",
      "anest_production_retirar_anterior",
    ],
  },

  anest_production_duplicidade: {
    label: "Duas linhas parecidas",
    question: "Apareceram duas linhas muito parecidas. Isso é uma duplicidade?",
    variants: [
      "Parece que a ficha duplicou em duas linhas",
      "Tenho duas linhas para o mesmo paciente",
      "O nome foi corrigido e apareceu outra linha",
    ],
    answer: "Preserve as duas linhas até esclarecer a diferença. Compare hospital, data, registro, nome, horários e PDFs nas telas autorizadas. Pode haver dois procedimentos ou uma diferença na identificação.",
    detail: "Uma correção de grafia ou de registro pode formar um novo grupo. Se ainda houver dúvida, encaminhe à responsável pelas planilhas antes de qualquer retirada.",
    related: [
      "anest_production_agrupamento",
      "anest_production_dois_procedimentos",
      "anest_production_revisao_corrigir",
    ],
  },

  anest_production_dois_procedimentos: {
    label: "Dois procedimentos em uma linha",
    question: "Foram dois procedimentos do mesmo paciente no mesmo dia. Por que só há uma linha?",
    variants: [
      "Duas cirurgias no mesmo dia viraram um caso",
      "Os horários são diferentes e juntou tudo",
      "Soma o tempo dos dois procedimentos?",
    ],
    answer: "Com hospital, data, registro e nome iguais, os envios podem ficar na mesma linha mesmo com horários diferentes. A duração vem da versão principal. Os intervalos não são somados.",
    detail: "Abra as versões e compare os PDFs. Se forem dois procedimentos legítimos, preserve os envios e peça à responsável pelas planilhas que confira como lançar.",
    example: "Um envio registra 08h às 10h e o último registra 14h às 17h. A linha mostra 3h, um caso único e uma versão extra.",
    related: [
      "anest_production_download_anterior",
      "anest_production_contato",
    ],
  },

  anest_production_diferenca_dashboard: {
    label: "Comparar com o dashboard",
    question: "O dashboard mostra mais ou menos fichas. Como comparar?",
    variants: [
      "O médico vê mais fichas que eu",
      "O total do dashboard não bate",
      "Por que as contagens dos painéis diferem?",
    ],
    answer: "Compare o mesmo hospital e dia. O dashboard “Fichas sincronizadas” filtra por CRM e pode mostrar envios retirados da Produção. Aqui a lista reúne os profissionais da unidade e separa Geral de CHD.",
    detail: "Confira se está comparando arquivos, versões ou casos únicos. Envios do mesmo grupo com profissionais diferentes podem aparecer juntos na Produção e separados na consulta de cada CRM.",
    related: [
      "anest_production_fluxo_pro",
      "anest_production_agrupamento",
      "anest_production_retirar_efeito",
    ],
  },

  // 8. Data, turno e duração
  anest_production_data_busca: {
    label: "Qual data consultar?",
    question: "Devo pesquisar a data do procedimento ou a data de envio?",
    variants: [
      "Procuro pelo dia que exportou?",
      "A ficha de ontem só subiu hoje",
      "Vale o dia da cirurgia ou do envio?",
    ],
    answer: "Busque pela data do procedimento registrada no envio. A data de exportação ajuda a distinguir as versões e a ordem da lista.",
    detail: "Se não localizar o caso, confirme a data na origem e o hospital escolhido na exportação. Depois repita a consulta.",
    example: "Se o procedimento foi no dia 12 e o profissional enviou no dia 13, procure primeiro no dia 12.",
    related: [
      "anest_production_data_exibida",
      "anest_production_virada_dia",
      "anest_production_prazo",
    ],
  },

  anest_production_data_exibida: {
    label: "Data da linha e do Excel",
    question: "Por que a data da linha pode diferir da data pesquisada?",
    variants: [
      "Por que o dia mostrado não bate com a busca?",
      "De onde vem a data colada no Excel?",
      "Qual a data quando falta o início?",
    ],
    answer: "A busca usa a data do procedimento. A linha e o Excel usam a data de início da anestesia no horário da Bahia. Quando falta o início, usam a data do procedimento.",
    detail: "Perto da meia-noite, o fuso do aparelho pode influenciar a diferença. Confira a data e a hora completas na origem antes de mudar o lançamento de dia.",
    related: [
      "anest_production_virada_dia",
      "anest_production_duracao",
      "anest_production_revisao_corrigir",
    ],
  },

  anest_production_turno: {
    label: "Turnos SD e SN",
    question: "O que significam SD e SN? Quando muda o turno?",
    variants: [
      "Que horas muda de SD para SN?",
      "O turno depende do início ou do fim?",
      "O que significa turno SN?",
    ],
    answer: "Vale o início da anestesia no horário da Bahia. Das 07h00 até antes das 19h00, o turno é SD, diurno. Das 19h00 até antes das 07h00, é SN, noturno.",
    detail: "Sem início, o turno fica em REVISAR. O horário de término não muda o turno de uma anestesia já iniciada.",
    example: "06h59 é SN. Às 07h já é SD. Começar às 18h59 e terminar às 20h mantém SD. Começar às 19h dá SN.",
    related: [
      "anest_production_virada_dia",
      "anest_production_duracao",
      "anest_production_revisao_parcial",
    ],
  },

  anest_production_virada_dia: {
    label: "Depois da meia-noite",
    question: "A anestesia atravessou a meia-noite. Como o painel calcula?",
    variants: [
      "Como conta quando vira o dia?",
      "Começou à noite e terminou de madrugada",
      "A duração cruza a meia-noite",
    ],
    answer: "A duração considera as datas completas de início e fim. A linha e o turno seguem o início da anestesia, mesmo que termine no dia seguinte.",
    detail: "Se o horário final for anterior ao inicial na mesma data, o intervalo é inválido. O painel não acrescenta um dia automaticamente. Confira as datas na ficha.",
    example: "Das 23h às 02h do dia seguinte são 3h, com turno SN no dia do início.",
    related: [
      "anest_production_data_busca",
      "anest_production_turno",
      "anest_production_duracao",
    ],
  },

  anest_production_duracao: {
    label: "Duração e arredondamento",
    question: "O que significa o traço em Duração? Como são tratados os segundos?",
    variants: [
      "A duração aparece com um traço",
      "Como contam os segundos?",
      "Início igual ao fim fica sem duração?",
    ],
    answer: "O painel subtrai o início do fim e arredonda para o minuto mais próximo. O traço “—” indica duração indisponível. Confira se faltou um horário ou se o fim ficou igual ou anterior ao início.",
    detail: "Verifique também as datas, principalmente se passou da meia-noite. Perto de um limite, o arredondamento pode alterar a letra.",
    example: "4h00min29s resultam em 240 minutos. Com 4h00min30s, o resultado é 241 minutos.",
    related: [
      "anest_production_virada_dia",
      "anest_production_portes",
      "anest_production_revisao_parcial",
    ],
  },

  // 9. Classificação da produção
  anest_production_classificacao: {
    label: "Classificação A e B",
    question: "Como o painel escolhe a técnica e a letra A ou B?",
    variants: [
      "Como saber se é A ou B?",
      "Como se calcula o tipo de produção?",
      "O que define a letra da anestesia?",
    ],
    answer: "A letra depende da técnica e da duração da versão principal. Geral, bloqueio regional, peridural e raquianestesia recebem B até 4h e A acima de 4h. Sedação recebe A até 2h e B acima de 2h.",
    detail: "Compare “Bruto”, “Duração” e “Tipo produção” com a ficha. Se houver mais de uma técnica, confira qual tem prioridade. Se faltar uma técnica reconhecida ou a duração válida, confira o aviso REVISAR.",
    example: "Com 1h, um bloqueio regional recebe B e uma sedação isolada recebe A.",
    related: [
      "anest_production_portes",
      "anest_production_tecnicas_combinadas",
      "anest_production_limite_geral",
      "anest_production_limite_sedacao",
    ],
  },

  anest_production_portes: {
    label: "Portes por duração",
    question: "O que são os portes I, II, III e IV?",
    variants: [
      "Como ficam os portes por tempo?",
      "Quando passa para porte IV?",
      "Quais são os limites de cada porte?",
    ],
    answer: "Depois do arredondamento, o porte I vai até 120 minutos. O II vai de 121 a 240, o III de 241 a 360 e o IV começa em 361 minutos.",
    detail: "A tela apresenta a técnica com a letra quando a classificação é possível. Uma mudança de porte pode manter a mesma letra.",
    example: "Com 6h são 360 minutos, porte III. Com 6h01, porte IV. Nessa passagem, a letra permanece a mesma.",
    related: [
      "anest_production_duracao",
      "anest_production_fatores_classificacao",
      "anest_production_classificacao",
    ],
  },

  anest_production_tecnicas_combinadas: {
    label: "Técnicas combinadas",
    question: "E quando há mais de uma técnica na mesma ficha?",
    variants: [
      "Qual técnica tem prioridade?",
      "Raqui e geral juntas, qual conta?",
      "Como classifica sedação com bloqueio?",
    ],
    answer: "O painel procura primeiro geral, depois bloqueio regional, peridural, raquianestesia e por último sedação. Vale a primeira técnica reconhecida nessa prioridade, independentemente da ordem em “Bruto”.",
    detail: "“Plexo” e “regional” também indicam bloqueio. “Raqui” e “subaracno” indicam raquianestesia. Siglas, negações ou grafia diferente podem confundir o resultado. Confira o documento original.",
    example: "“Raqui + geral” entra como geral. “Sedação + bloqueio” por 1h30 resulta em Bloqueio Regional B.",
    related: [
      "anest_production_bruto",
      "anest_production_limite_geral",
      "anest_production_limite_sedacao",
    ],
  },

  anest_production_limite_geral: {
    label: "Limite de 4 horas",
    question: "Uma geral de quatro horas é A ou B? E uma raqui com geral?",
    variants: [
      "Geral de quatro horas fica com que letra?",
      "Raqui de 4h01 é A?",
      "Bloqueio regional com 240 minutos",
    ],
    answer: "Com 4h exatas, a anestesia geral é B. A partir de 4h01, é A. A mesma regra vale para bloqueio regional, peridural e raquianestesia.",
    detail: "Use a duração calculada em minutos. Se constar “Raqui + geral”, a geral tem prioridade.",
    example: "“Raqui + geral” por 3h45 resulta em Anestesia Geral B. Com 4h30, resulta em Anestesia Geral A.",
    related: [
      "anest_production_limite_sedacao",
      "anest_production_duracao",
      "anest_production_tecnicas_combinadas",
    ],
  },

  anest_production_limite_sedacao: {
    label: "Limite da sedação",
    question: "Por que uma sedação curta recebe A?",
    variants: [
      "Duas horas de sedação é A?",
      "Sedação com mais de 2h",
      "Quando a sedação muda de letra?",
    ],
    answer: "Até 2h exatas, o resultado é Sedação A. A partir de 2h01, é Sedação B. A regra vale também para o CHD.",
    detail: "Confira se há outra técnica em “Bruto”. Se houver bloqueio, por exemplo, ele tem prioridade sobre a sedação e segue o limite de 4h.",
    example: "“Sedação CHD” por 120 minutos dá Sedação A. Com 121 minutos, dá Sedação B.",
    related: [
      "anest_production_limite_geral",
      "anest_production_chd_identificacao",
      "anest_production_tecnicas_combinadas",
    ],
  },

  anest_production_fatores_classificacao: {
    label: "A letra muda por hospital?",
    question: "CHD, turno ou hospital mudam a letra da classificação?",
    variants: [
      "A regra de A e B vale no CHD?",
      "À noite muda a classificação?",
      "Os dois hospitais usam a mesma regra?",
    ],
    answer: "O HGVC, inclusive o CHD, e o Afrânio seguem a mesma regra para A e B. Valem a técnica reconhecida e a duração calculada. O turno não muda a letra.",
    detail: "O CHD tem lançamentos separados por diferenças nos valores de pagamento e repasse. Isso não altera a classificação.",
    example: "Uma sedação isolada com 2h recebe A nas três listas, tanto em SD quanto em SN.",
    related: [
      "anest_production_geral_chd",
      "anest_production_turno",
      "anest_production_classificacao",
    ],
  },

  // 10. Indicador REVISAR e conferência de pendências
  anest_production_review: {
    label: "Entender REVISAR",
    question: "O que significa REVISAR?",
    variants: [
      "O que é revisar?",
      "Por que ficou marcado para revisão?",
      "O que conferir na linha com alerta?",
    ],
    answer: "REVISAR pede conferência da versão principal. No turno, confira o início. No anestesista, confira o nome do profissional. No tipo de produção, compare “Bruto” com a ficha.",
    detail: "Se o tipo mostra só REVISAR, nenhuma técnica foi reconhecida. Se mostra REVISAR seguido da técnica, confira início, fim e datas para validar a duração. O alerta sozinho não justifica retirar o envio.",
    example: "“REVISAR - Anestesia Geral” indica que o painel reconheceu a técnica, mas não conseguiu calcular uma duração válida.",
    related: [
      "anest_production_revisao_parcial",
      "anest_production_revisao_escopo",
      "anest_production_revisao_corrigir",
      "anest_production_revisao_copia",
    ],
  },

  anest_production_revisao_parcial: {
    label: "Turno válido e tipo pendente",
    question: "A ficha pode ter um turno válido e ainda precisar de revisão?",
    variants: [
      "Aparece SD e revisar ao mesmo tempo",
      "O turno saiu mas o tipo não",
      "Falta o fim e mesmo assim tem turno",
    ],
    answer: "O horário inicial basta para definir SD ou SN. Por exemplo, às 08h na Bahia o turno é SD. Para calcular a duração e a letra, o painel precisa também de um término válido.",
    detail: "Confira início, fim e as respectivas datas no documento. Uma linha pode ainda ter outra pendência, como o nome do anestesista ausente.",
    example: "Com início às 08h e sem término, a linha pode mostrar SD e “REVISAR - Raquianestesia”.",
    related: [
      "anest_production_duracao",
      "anest_production_revisao_corrigir",
      "anest_production_revisao_copia",
    ],
  },

  anest_production_revisao_escopo: {
    label: "O que o contador verifica?",
    question: "O contador está zerado. Posso considerar todos os dados corretos?",
    variants: [
      "Zero em revisar significa tudo certo?",
      "Posso confiar em todas as linhas sem alerta?",
      "O painel confere todos os erros?",
    ],
    answer: "Mesmo com zero em “Revisar”, mantenha a conferência habitual. O indicador verifica o início, o nome do anestesista e o tipo de produção da versão principal. Não detecta, por exemplo, uma unidade escolhida por engano nem garante aprovação do faturamento.",
    detail: "Confira também hospital, identificação, autoria, técnica e versões. Dois procedimentos legítimos podem ter sido agrupados mesmo sem alerta.",
    related: [
      "anest_production_duplicidade",
      "anest_production_dois_procedimentos",
      "anest_production_revisao_corrigir",
    ],
  },

  anest_production_revisao_corrigir: {
    label: "Corrigir uma pendência",
    question: "Como corrijo um item marcado? Devo retirar o envio?",
    variants: [
      "Tem que retirar quando pede revisão?",
      "Quero acertar um item em revisar",
      "A classificação não confere com a ficha",
    ],
    answer: "REVISAR, por si só, não justifica retirar o envio. Abra o PDF, confira o campo indicado e compare as versões. Se o erro estiver na origem, procure o anestesiologista responsável.",
    detail: "Se o documento estiver certo e o cálculo divergir, confira a regra com a equipe. Se persistir, peça apoio técnico. Após uma correção e reenvio, refaça a busca. Mudanças no registro ou nome podem criar outro grupo.",
    related: [
      "anest_production_download_anterior",
      "anest_production_atualizar",
      "anest_production_contato",
    ],
  },

  anest_production_revisao_copia: {
    label: "REVISAR na planilha",
    question: "O painel impede copiar uma linha com REVISAR?",
    variants: [
      "Copiar leva as pendências?",
      "O tipo em revisão fica vazio no Excel?",
      "O que fica em branco na cópia?",
    ],
    answer: "A linha continua na cópia. Turno com REVISAR, tipo que começa com REVISAR e nome de anestesista ausente deixam as respectivas células em branco. Os outros campos mantêm a posição.",
    detail: "Confira as sete colunas no Excel e compare com a linha no painel antes de lançar. Não desloque os campos para preencher um espaço vazio.",
    example: "Se faltar apenas o término, o turno pode ser copiado normalmente e o tipo ficar em branco.",
    related: [
      "anest_production_planilha_colunas",
      "anest_production_planilha_formato",
      "anest_production_planilha_reconciliar",
    ],
  },

  // 11. Cópia e correções no Excel
  anest_production_copy: {
    label: "Copiar para o Excel",
    question: "Como copio a produção para o Excel?",
    variants: [
      "Como copiar a produção?",
      "Como passo as linhas para o Excel?",
      "Quero colar a tabela na planilha",
      "Copiar linhas para planilha",
    ],
    answer: "Confirme hospital, data e lista. Se mudou o hospital ou o dia, clique em “Buscar produção”. Depois use “Copiar linhas para planilha”, aguarde “Copiado!” e cole uma vez na primeira célula livre da aba correta.",
    detail: "“Copiado!” confirma que as linhas estão na área de transferência. A colagem no Excel é manual. Confira se entraram sete colunas e se o total de linhas bate com “Casos únicos”. Revise os campos vazios.",
    related: [
      "anest_production_planilha_chd",
      "anest_production_planilha_colunas",
      "anest_production_planilha_escopo",
      "anest_production_planilha_falha",
    ],
  },

  anest_production_planilha_chd: {
    label: "Aba do CHD no Excel",
    question: "Preciso de outro arquivo de Excel para a produção do CHD?",
    variants: [
      "CHD precisa de outro arquivo?",
      "Como separo o CHD no Excel?",
      "Em que aba vai o setor de endoscopia?",
    ],
    answer: "Use uma aba própria para o CHD na mesma planilha do HGVC. Copie a Produção geral e a Produção CHD separadamente, cada uma para a aba correspondente.",
    detail: "A responsável pelas planilhas cria e seleciona as abas no Excel. No Afrânio, use a Produção geral e o destino reservado à unidade.",
    example: "Com 12 casos na lista geral e 3 no CHD, confira 12 linhas na aba geral e 3 na aba CHD.",
    related: [
      "anest_production_chd",
      "anest_production_chd_afranio",
      "anest_production_planilha_escopo",
      "anest_production_planilha_reconciliar",
    ],
  },

  anest_production_planilha_colunas: {
    label: "Sete colunas e empresa",
    question: "Em que ordem as colunas são copiadas?",
    variants: [
      "Qual é a sequência das colunas no Excel?",
      "Que empresa aparece na planilha?",
      "A cópia inclui o cabeçalho?",
    ],
    answer: "A cópia vem sem cabeçalho. As sete colunas, na ordem, são data, turno, registro, paciente, empresa, anestesista e tipo de produção. O painel preenche a coluna Empresa com o valor fixo ATENDE SAÚDE no HGVC, no CHD e no Afrânio.",
    detail: "A data vem em ano-mês-dia. Paciente e anestesista vêm em maiúsculas. A empresa entra na cópia mesmo sem coluna visível na tela. CRM, horários, duração, texto bruto e links ficam de fora.",
    example: "Se começar em A, o registro fica em C, a empresa em E e o tipo em G.",
    related: [
      "anest_production_revisao_copia",
      "anest_production_planilha_formato",
      "anest_production_planilha_escopo",
    ],
  },

  anest_production_planilha_escopo: {
    label: "Quais linhas são copiadas?",
    question: "A cópia da Produção geral inclui os casos CHD e as versões abertas?",
    variants: [
      "As versões abertas vão pro Excel?",
      "Copiar geral inclui CHD?",
      "Posso escolher uma linha só para copiar?",
      "Há três casos únicos e cinco versões extras. Quantas linhas vão para o Excel?",
    ],
    answer: "A cópia leva uma linha por caso único da lista selecionada, na ordem da tabela. As versões anteriores ficam de fora, mesmo abertas. Essa tela não oferece seleção individual para a cópia.",
    detail: "No HGVC, alterne o tipo para copiar a outra lista. Mude também de aba no Excel antes de colar.",
    example: "Três casos únicos com cinco versões extras geram três linhas na planilha.",
    related: [
      "anest_production_geral_chd",
      "anest_production_indicadores",
      "anest_production_planilha_reconciliar",
    ],
  },

  anest_production_planilha_falha: {
    label: "Erro ou botão de cópia ausente",
    question: "O botão não apareceu ou deu erro ao copiar. O que faço?",
    variants: [
      "Não consigo copiar para o Excel",
      "Sumiu o botão de copiar linhas",
      "Não foi possível copiar as linhas",
    ],
    answer: "O botão aparece junto dos indicadores quando há casos na lista atual. Se a lista estiver vazia, confira os filtros. Se a cópia falhar, verifique a permissão da área de transferência no navegador e tente novamente.",
    detail: "Aguarde “Copiado!” antes de colar para evitar conteúdo antigo. Persistindo o erro, informe o navegador e o aviso após a conferência interna, sem enviar a tabela.",
    related: [
      "anest_production_filtros_pendentes",
      "anest_production_empty",
      "anest_production_relato",
    ],
  },

  anest_production_planilha_formato: {
    label: "Corrigir a colagem",
    question: "Tudo caiu em uma coluna, o registro perdeu zeros ou a data mudou. Como conferir?",
    variants: [
      "Caiu tudo em uma célula",
      "O Excel tirou os zeros do registro",
      "A data mudou depois de colar",
    ],
    answer: "Se tudo caiu em uma célula, saia da edição e cole de novo em uma área livre. Para dividir as colunas, use tabulação como separador e preserve os campos vazios.",
    detail: "Se o registro tiver zeros à esquerda, formate a coluna de destino como texto antes de colar. Confira também a data na tela original para detectar conversões automáticas do Excel.",
    related: [
      "anest_production_planilha_colunas",
      "anest_production_revisao_copia",
      "anest_production_planilha_reconciliar",
    ],
  },

  anest_production_planilha_reconciliar: {
    label: "Atualizar uma linha no Excel",
    question: "Já colei a produção e depois houve uma correção. A planilha acompanha a mudança?",
    variants: [
      "O Excel acompanha o reenvio?",
      "A ficha mudou depois de colar",
      "Como corrigir sem duplicar o dia?",
    ],
    answer: "O Excel conserva o que foi colado. A responsável precisa refazer a busca e atualizar manualmente o lançamento correspondente. Evite colar todo o dia de novo, pois isso pode duplicar os casos.",
    detail: "Localize o caso por unidade, data, registro e nome, mesmo que a posição tenha mudado. Confira também a identificação antiga se houve correção. Se o caso mudou de lista, ajuste as duas abas para manter uma única linha válida.",
    example: "Se uma geral mudou de 4h para 4h01 após a correção, confira a nova principal e atualize a linha de Anestesia Geral B para A.",
    related: [
      "anest_production_atualizar",
      "anest_production_retirar_remanescente",
      "anest_production_planilha_chd",
      "anest_production_planilha_retirada",
    ],
  },

  anest_production_planilha_retirada: {
    label: "Excel depois da retirada",
    question: "Retiramos o envio no painel. O que faço com a linha já colada?",
    variants: [
      "Remover aqui apaga a linha colada?",
      "Já tinha lançado a ficha retirada",
      "Retiramos uma versão que não estava no Excel",
    ],
    answer: "A retirada não atualiza o Excel. A responsável deve conferir qual versão estava na planilha e remover manualmente o lançamento retirado, se ele tiver sido colado.",
    detail: "Se outra versão válida assumiu a linha, mantenha somente o lançamento correto na aba correspondente. Se saiu uma versão antiga que nunca entrou no Excel, preserve a linha válida. Se a retirada for incerta, consulte novamente antes de editar.",
    related: [
      "anest_production_retirar_remanescente",
      "anest_production_retirar_engano",
      "anest_production_planilha_reconciliar",
    ],
  },

  // 12. Download, versões anteriores e disponibilidade
  anest_production_download: {
    label: "Baixar a ficha principal",
    question: "Como baixo o PDF da linha principal?",
    variants: [
      "Onde clico para baixar a ficha?",
      "Como abrir o PDF atual?",
      "O botão mudou para Gerando",
    ],
    answer: "Na coluna “Ficha”, clique em “Baixar”. Enquanto prepara o documento, o botão mostra “Gerando...”. O navegador tenta abrir o arquivo em outra aba.",
    detail: "Em tela pequena, deslize a tabela para a direita. Confira a nova aba e a pasta de downloads do dispositivo autorizado.",
    related: [
      "anest_production_download_anterior",
      "anest_production_download_falha",
      "anest_production_prazo",
    ],
  },

  anest_production_download_anterior: {
    label: "Baixar uma versão anterior",
    question: "Como baixo uma versão anterior sem alterar a produção?",
    variants: [
      "Como baixar o PDF antigo?",
      "Quero o arquivo do envio anterior",
      "Onde fica Baixar versão?",
    ],
    answer: "Na coluna “Paciente”, abra o número de versões. Confira o horário em “Enviada em” e o “Tipo”. Clique em “Baixar versão” no envio desejado.",
    detail: "Baixar uma versão antiga mantém a principal e a ordem dos envios. A planilha continua como estava. Se não houver botão de versões, confira se existe outro envio disponível nesse grupo.",
    related: [
      "anest_production_versions",
      "anest_production_download_falha",
      "anest_production_copias",
    ],
  },

  anest_production_download_falha: {
    label: "Cliquei e o PDF não abriu",
    question: "Cliquei em Baixar e nada abriu. Como descubro o que houve?",
    variants: [
      "Nada aconteceu quando cliquei em baixar",
      "Não abriu a janela do PDF",
      "O download não funcionou",
      "Erro ao gerar link de download",
      "Erro ao baixar a ficha",
      "Depois de clicar em Baixar, o botão voltou ao normal e nenhuma aba abriu.",
    ],
    answer: "Se houve erro ao gerar o link ou se ele venceu, consulte novamente e use o botão de baixar da versão certa. Se nada abriu, confira a nova aba, a pasta de downloads e se o navegador bloqueou a janela.",
    detail: "Siga as regras da instituição para permissões do navegador. Se a falha persistir, confira com a equipe se ocorre em uma versão ou em todas. Ao pedir ajuda, informe o navegador e o erro sem compartilhar o link ou o PDF.",
    related: [
      "anest_production_prazo",
      "anest_production_download_anterior",
      "anest_production_relato",
    ],
  },

  anest_production_prazo: {
    label: "Prazos do link e do PDF",
    question: "O link venceu. Perdi a ficha?",
    variants: [
      "Meu link expirou",
      "Quantos dias o PDF fica disponível?",
      "Quanto dura o link da ficha?",
    ],
    answer: "O link de download dura 60 segundos. Se vencer, clique de novo em “Baixar” ou “Baixar versão”. O documento fica disponível no serviço por até 30 dias a partir de cada envio.",
    detail: "Gerar um novo link não renova o prazo do documento. Para fichas antigas que já não estejam disponíveis, procure o responsável pela guarda na instituição.",
    related: [
      "anest_production_download",
      "anest_production_download_anterior",
      "anest_production_copias",
    ],
  },

  anest_production_copias: {
    label: "Cópias já baixadas",
    question: "O que acontece com as cópias de um PDF após uma retirada?",
    variants: [
      "O que acontece com o PDF salvo ao retirar?",
      "A cópia baixada continua no computador?",
      "Se remover o envio o arquivo some?",
    ],
    answer: "A retirada da Produção preserva os arquivos já baixados ou encaminhados e as linhas coladas no Excel. Cada cópia precisa ser tratada no local onde foi guardada.",
    detail: "O envio pode continuar disponível no dashboard hospitalar durante o prazo de consulta. Siga a rotina da instituição para guardar ou tratar cópias e peça à responsável que confira o Excel.",
    related: [
      "anest_production_retirar_efeito",
      "anest_production_planilha_reconciliar",
      "anest_production_contato",
    ],
  },

  // 13. Retirada de envios da Produção
  anest_production_retirar_efeito: {
    label: "O que a retirada altera?",
    question: "Quero apagar uma ficha. O que a opção Retirar da produção faz?",
    variants: [
      "Retirar apaga no dashboard?",
      "A ficha sai do aparelho se retirar aqui?",
      "Quero tirar um envio da produção",
    ],
    answer: "A opção “Retirar da produção” remove os envios selecionados do painel de Produção e das próximas cópias. A ficha original, as cópias e o Excel já preenchido permanecem. O documento continua no dashboard hospitalar durante o prazo de consulta.",
    detail: "Só a responsável pelas planilhas pode retirar. Antes de decidir, compare os documentos e os horários. Se os envios representarem procedimentos legítimos, preserve-os e peça conferência.",
    related: [
      "anest_production_retirar",
      "anest_production_duplicidade",
      "anest_production_copias",
    ],
  },

  anest_production_retirar: {
    label: "Retirar da produção",
    question: "Como faço uma retirada autorizada?",
    variants: [
      "Como a responsável retira um envio?",
      "Onde fica o menu de retirada?",
      "Qual o passo a passo para remover da produção?",
    ],
    answer: "Somente a responsável pelas planilhas pode retirar. Confirme hospital e data, faça a busca e compare as versões. Na coluna “Ficha”, abra “…” ao lado de “Baixar” e escolha “Retirar da produção”. O envio mais recente já vem marcado. Confira a seleção e, em dúvida, cancele.",
    detail: "Deixe marcados apenas os envios incorretos. Se a seleção estiver errada, escolha “Cancelar”. Se a seleção estiver certa, use “Confirmar retirada”. Confira a mensagem, as versões restantes e, no HGVC, as duas listas. Ajuste o Excel se o envio já estava lançado.",
    related: [
      "anest_production_retirar_anterior",
      "anest_production_retirar_unico",
      "anest_production_retirar_limite",
      "anest_production_retirar_autorizacao",
    ],
  },

  anest_production_retirar_anterior: {
    label: "Retirar só uma versão antiga",
    question: "Quero retirar só uma versão antiga. Qual opção devo marcar?",
    variants: [
      "Quero preservar a mais recente e tirar a anterior",
      "Qual versão vem marcada na retirada?",
      "Só a versão do meio está errada",
    ],
    answer: "A responsável pelas planilhas deve primeiro desmarcar o envio mais recente, que vem selecionado. Depois, deve marcar somente a versão antiga incorreta. Confira a data e a hora do envio antes de confirmar.",
    detail: "O horário de envio pode diferir do início do procedimento. Se não tiver certeza de qual versão está errada, escolha “Cancelar” e compare os documentos.",
    example: "Com envios às 08h10, 08h35 e 09h00, se apenas o das 08h35 estiver errado, deixe só ele marcado. Preserve os outros dois.",
    related: [
      "anest_production_download_anterior",
      "anest_production_retirar_limite",
      "anest_production_retirar_remanescente",
    ],
  },

  anest_production_retirar_unico: {
    label: "Retirada sem lista de versões",
    question: "Não apareceu a lista de versões para marcar. O que será retirado?",
    variants: [
      "Só tem um envio na janela de retirada",
      "Por que não dá para marcar versões?",
      "A retirada não mostrou nenhuma caixa de seleção",
    ],
    answer: "Quando há um único envio disponível no grupo, a janela não mostra opções de seleção. Se a responsável confirmar, esse único envio sairá da Produção. Em dúvida, cancele.",
    detail: "Confira os dados da janela. Se esperava outras versões, cancele e repita a busca antes de decidir.",
    related: [
      "anest_production_versions",
      "anest_production_retirar_efeito",
      "anest_production_retirar_engano",
    ],
  },

  anest_production_retirar_limite: {
    label: "Limite de retirada",
    question: "Posso retirar todos os envios de uma vez?",
    variants: [
      "Quantos envios posso retirar juntos?",
      "Posso tirar o dia inteiro?",
      "Por que Confirmar retirada está desabilitado?",
    ],
    answer: "A responsável pelas planilhas pode selecionar de 1 a 50 envios do mesmo caso por operação. A retirada não reúne casos diferentes nem o dia inteiro.",
    detail: "Se o botão estiver desabilitado, confira a seleção, o limite e se uma confirmação ainda está em andamento. Quando todos os envios disponíveis do grupo saem, a linha desaparece. Antes de outra operação, confira o que permaneceu.",
    related: [
      "anest_production_retirar_anterior",
      "anest_production_retirar_selecao",
      "anest_production_retirar_remanescente",
    ],
  },

  anest_production_retirar_remanescente: {
    label: "O caso continuou na lista",
    question: "Retirei a última versão e o caso continua aparecendo. Deu errado?",
    variants: [
      "Retirei a principal e ainda aparece",
      "Tirei uma versão e não sumiu",
      "O caso voltou depois da retirada",
    ],
    answer: "Confira as versões antes de qualquer nova retirada. Se restou outro envio, o mais recente entre os disponíveis assume a linha principal. Um novo envio também pode fazer o caso reaparecer.",
    detail: "Compare a quantidade de versões, técnica, profissional e horários. No HGVC, veja se a linha mudou entre Geral e CHD. Se já estava no Excel, peça à responsável que confira a aba e o lançamento.",
    example: "Se havia três envios e saiu apenas o mais recente, podem restar um caso único e uma versão extra.",
    related: [
      "anest_production_chd_mudanca",
      "anest_production_planilha_reconciliar",
      "anest_production_retirar_incerta",
    ],
  },

  anest_production_retirar_autorizacao: {
    label: "Retirada recusada",
    question: "A retirada foi recusada. O que devo fazer?",
    variants: [
      "A retirada não foi autorizada",
      "Muitas tentativas na retirada",
      "O sistema recusou a remoção",
      "Retirada ainda não configurada",
      "Esta Conta Anest não pode autorizar retiradas",
    ],
    answer: "Somente a responsável pelas planilhas pode retirar envios. Se a operação foi recusada, interrompa as tentativas e procure o responsável interno pelo serviço.",
    detail: "Se o aviso indicar muitas tentativas, aguarde a orientação e confira a situação do caso. Se o problema persistir, peça apoio técnico após a conferência interna. Se não souber se a retirada ocorreu, refaça a busca antes de qualquer nova ação.",
    related: [
      "anest_production_responsavel",
      "anest_production_retirar_selecao",
      "anest_production_retirar_incerta",
    ],
  },

  anest_production_retirar_selecao: {
    label: "A seleção mudou",
    question: "O que faço se aparecer “A seleção mudou ou contém envios de outra ficha”?",
    variants: [
      "Seleção de envios inválida",
      "Confira os envios selecionados",
      "A seleção mudou ou contém envios de outra ficha",
      "A seleção mudou ou contém envios de outra ficha. Consulte novamente.",
    ],
    answer: "Cancele a retirada e repita a busca. Abra as versões novamente e confira os horários. Algum envio pode ter saído da lista ou a seleção pode incluir envios de outro caso.",
    detail: "A responsável deve selecionar de 1 a 50 envios do mesmo grupo. Se o aviso continuar, interrompa e peça conferência interna antes de procurar o suporte.",
    related: [
      "anest_production_atualizar",
      "anest_production_retirar_limite",
      "anest_production_retirar_incerta",
    ],
  },

  anest_production_retirar_incerta: {
    label: "Não sei se a retirada ocorreu",
    question: "A tela travou ou deu erro ao confirmar. Devo tentar outra vez?",
    variants: [
      "Travou ao confirmar a retirada",
      "Perdi a conexão quando fui retirar",
      "A retirada ficou sem confirmação",
      "Não foi possível confirmar a retirada",
    ],
    answer: "Antes de tentar outra vez, clique em “Buscar produção” e compare os envios restantes. A retirada pode ter ocorrido mesmo sem a confirmação na tela. No HGVC, confira Geral e CHD.",
    detail: "Se o envio já saiu, preserve a versão que assumiu a linha. Se o resultado continuar incerto, interrompa a operação e peça conferência interna antes de retirar qualquer outro envio ou alterar o Excel.",
    example: "“Envio retirado da produção” e “Envios selecionados retirados da produção” indicam confirmação. Confira também o resultado da busca.",
    related: [
      "anest_production_retirar_remanescente",
      "anest_production_retirar_engano",
      "anest_production_contato",
    ],
  },

  anest_production_retirar_engano: {
    label: "Retirei por engano",
    question: "Retirei o envio errado. Consigo desfazer?",
    variants: [
      "Como desfazer uma retirada errada?",
      "Retirei a ficha errada",
      "Removi o envio certo sem querer",
    ],
    answer: "Se a retirada por engano estiver confirmada, avise a responsável pelas planilhas e peça uma nova exportação ao anestesiologista responsável pela ficha. A tela não oferece “Desfazer”. Preserve os outros envios.",
    detail: "Peça ao profissional que confira hospital, perfil e confirmação de sincronização. Repita a busca na data do procedimento e confira a versão principal e a lista. A responsável deve conferir o Excel e atualizar ou incluir o lançamento uma única vez. Se houver dúvida sobre a retirada, consulte antes de pedir o reenvio.",
    related: [
      "anest_production_envio",
      "anest_production_ficha_ausente",
      "anest_production_planilha_retirada",
    ],
  },

  // 14. Resolução de problemas, privacidade e atendimento
  anest_production_ajuda: {
    label: "Usar o assistente",
    question: "Como peço ajuda no painel?",
    variants: [
      "Como abro o assistente?",
      "Onde encontro ajuda na produção?",
      "O chat pode corrigir minha ficha?",
    ],
    answer: "Para abrir o suporte, clique no símbolo do Anest+ no canto inferior direito. Escolha um assunto ou escreva uma dúvida por vez.",
    detail: "Posso orientar os passos e explicar as regras do painel. Só a equipe autorizada confere os documentos e faz ajustes. Descreva o problema sem nomes, registros ou anexos.",
    example: "Você pode perguntar “Há três casos únicos e cinco versões extras. Quantas linhas vão para o Excel?”",
    related: [
      "anest_production",
      "anest_production_triagem",
      "anest_production_contato",
    ],
  },

  anest_production_triagem: {
    label: "Outras dúvidas",
    question: "Como descrevo uma dúvida para chegar à orientação certa?",
    variants: [
      "Como explico o que aconteceu?",
      "Por onde começo a pedir ajuda?",
      "O que preciso informar aqui?",
    ],
    answer: "Em que etapa surgiu a dúvida? Diga o que tentou fazer e o que apareceu, sem incluir dados da ficha.",
    detail: "Pode ser na busca, na classificação, no Excel ou na retirada. Se algo não apareceu, indique se faltou a lista inteira, um caso, uma versão ou o PDF. Não envie nomes, registros, fotos ou documentos.",
    example: "“Depois de clicar em Baixar, o botão voltou ao normal e nenhuma aba abriu.”",
    related: [
      "anest_production_empty",
      "anest_production_review",
      "anest_production_retirar_efeito",
      "anest_production_ajuda",
    ],
  },

  anest_production_acesso_inesperado: {
    label: "Vi dados que não deveria ver",
    question: "Apareceram dados de outra unidade ou informações que eu não deveria ver. Como agir?",
    variants: [
      "Estou vendo dados sem autorização",
      "Apareceram dados de outro hospital que não posso consultar",
      "Vi informações indevidas na tela",
    ],
    answer: "Interrompa a consulta, proteja a tela e avise imediatamente o responsável interno pelo serviço. Não copie, baixe, retire, fotografe nem encaminhe os dados.",
    detail: "Informe somente a área, o horário aproximado e a ação anterior, sem identificar pessoas. Aguarde a orientação da instituição antes de continuar.",
    related: [
      "anest_production_relato",
      "anest_production_contato",
    ],
  },

  anest_production_relato: {
    label: "Pedir ajuda sem expor dados",
    question: "Que informações posso enviar ao suporte?",
    variants: [
      "Posso enviar um print da tabela?",
      "Que dados posso passar ao suporte?",
      "Posso mandar o arquivo da ficha?",
    ],
    answer: "Descreva a tela, a ação e o resultado sem enviar nomes, registros, CRM, dados clínicos, fotos, capturas da tabela, PDFs, links ou planilhas.",
    detail: "Se houver erro, informe o navegador ou dispositivo, o horário aproximado e o aviso sem identificadores. Diga se ocorreu em uma linha ou na lista inteira. Se viu dados indevidos, interrompa a consulta e avise o responsável interno imediatamente.",
    example: "“Na Produção, o PDF atual abriu. Ao tentar baixar uma versão anterior no mesmo navegador, nenhuma aba abriu.”",
    related: [
      "anest_production_acesso_inesperado",
      "anest_production_contato",
    ],
  },

  anest_production_contato: {
    label: "Falar com uma pessoa",
    question: "Como falo com uma pessoa e quando devo encaminhar o problema?",
    variants: [
      "Quero suporte humano",
      "Preciso falar com alguém",
      "A falha continua, quem pode ajudar?",
    ],
    answer: "Procure primeiro o responsável interno. Para corrigir a origem ou exportar novamente, fale com o anestesiologista. Para uma retirada ou ajuste no Excel, procure a responsável pelas planilhas.",
    detail: "Se um erro técnico persistir após a conferência interna, use a página “Suporte” do Anest+ para enviar e-mail ou chamar no WhatsApp. Descreva o problema sem dados pessoais, capturas ou documentos.",
    related: [
      "anest_production_relato",
      "anest_production_ajuda",
    ],
  },
} as const;

export type ProductionTopicId = keyof typeof content;

export type ProductionTopic = Readonly<{
  label: string;
  question: string;
  variants: readonly [string, string, ...string[]];
  answer: string;
  detail: string;
  example?: string;
  related: readonly ProductionTopicId[];
}>;

// A chave é inferida dos próprios temas. Uma ligação para outro domínio falha na compilação.
export const productionTopics: Readonly<Record<ProductionTopicId, ProductionTopic>> = content;
