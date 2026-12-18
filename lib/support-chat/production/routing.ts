import { calculateExample, type CalculationResult, type Topic } from "./calculation";

export type Clarification = "ausente" | "duplicado" | "divergencia" | "excluir" | "retirada" | "continua" | "abrir" | "versao" | "geral";
export type ProductionContext = Readonly<{
  last?: Topic;
  pending?: Clarification;
  hospital?: "hgvc" | "afranio";
  technique?: CalculationResult["technique"];
  minutes?: number;
  start?: number;
  interval?: CalculationResult["interval"];
  misses?: 1 | 2;
  afterRemoval?: true;
}>;

export type Route = Topic | "access" | "fora" | CalculationResult | { ask: Clarification };

export function protect(t: string): Topic | "access" | undefined {
  const sensitive = /dados|informac|paciente|ficha|arquivos?|registro|documento|prontuario|lista|tabela|acesso/.test(t);
  const sight = /\b(?:vi|vejo|vendo|ver|recebi|visualiz(?:o|ando)|consigo visualizar|mostrou|mostrando|exibiu|apareceu|apareceram|acesso)\b/.test(t);
  const unauthorized = /nao dever|nao (?:poderia|podia|pode) (?:ver|visualizar|consultar)|sem (?:minha )?(?:permissao|autorizacao)|fora (?:d[aeo] )?(?:minha )?(?:permissao|autorizacao)|nao (?:tenho (?:autorizacao|permissao)|posso (?:ver|consultar)|estou autorizad)/.test(t);
  const wrongUnit = /outr[oa]s? (?:hospita(?:l|is)|unidades?)|hospital errado|unidade errada/.test(t);
  const exposure = /vazamento|vazou|exposicao (?:indevida|de dados)|acesso indevido|dados indevidos|visualizacao indevida|informacoes indevidas|terceiros.*(?:liberad|engano)|liberad.*engano.*terceiros/.test(t);
  if (exposure || (sensitive && sight && (wrongUnit || unauthorized)) ||
      (sensitive && unauthorized && !/retir|exclu|remov|apagar|baixar/.test(t))) return "acesso_inesperado";
  if (/\b(?:senhas?|login|credenciais?|credencial|usuario|logar|recuperar acesso|autenticacao|deslog\w*|sessao expirada|sessao encerrou)\b/.test(t)) return "access";
  const object = /internet|pdf|arquivo|versao|historico|abrir a ficha|download|planilha|excel|botao|retirad|remocao/.test(t);
  if (!object && !/onde (?:eu )?entro.*(?:ver|consultar).*crm/.test(t) && (/\b(?:acessar|entrar|acesso|entro|entrei|acesso ao|acessa|acesso a)\b/.test(t) &&
      !/entrou|entra na|entrar (?:em contato|na lista|no excel)|entrei (?:na|no) (?:producao|painel).*mas/.test(t) ||
      /(?:painel|producao|tela) nao abre|nao (?:abre|consigo abrir) (?:o painel|a producao)|entre novamente na producao/.test(t))) return "access";
  if (/\b(?:pdf|foto|imagem|tabela|planilha|ficha|arquivo|dados|registro|captura|print)\b/.test(t) &&
      /(?:te|lhe|vos) (?:mandar|enviar|mostrar|passar)|(?:enviar|mandar|anexar|colar).*(?:voce|atendimento|pro chat|pra vcs)/.test(t)) return "relato";
  if (/\b(?:pdf|planilha|captura|foto|arquivo|dados|registro|nome|crm|print|ficha)\b/.test(t) && /posso (?:te |lhe )?(?:enviar|mandar|anexar|passar)|enviar pra (?:voce|voces)|segue (?:o |a )?(?:nome|registro|ficha)|querem (?:uma )?(?:captura|foto|print)/.test(t)) return "relato";
  if ((sensitive || /foto|imagem|pdf|planilha|excel|captura|print|link|nome|crm|tela/.test(t)) &&
     /(?:passar|mandar|enviar|compartilhar|colar|anexar|mostrar|precisam|pedido|pediram).*(?:suporte|voces|aqui|whatsapp|chat|print|foto|captura|nomes|dados|link|meu registro)|(?:suporte|voces|chat).*(?:ped\w*|precis\w*|quer\w*|envi(?:ar|em|e)|mand\w*|nome|crm|registro)\b|sem expor o paciente|quais (?:informacoes|dados).*informar/.test(t) &&
      !/como (?:perguntar|explico|descrever)|enviar.*(?:hospital|producao)|passar.*(?:aparelho|qr)/.test(t)) return "relato";
}

const withdrawal = /\b(?:retir\w*|exclu\w*|apag\w*|remov\w*|remocao|tirar|tirei|tirou|tirarem|tira|desfazer)\b/;
const spreadsheet = /\b(?:excel|planilha\w*|col[oe]|colad\w*|colar|colagem|colei|copi\w*|aba[s]?|lancamento[s]?)\b/;
const chd = /\bchd\b|c h d|hemorragia digestiva|endoscopia/;
const version = /\bvers(?:ao|oes)\b|reenvi|reenvio|(?:envio|arquivo) (?:velho|antigo|anterior)|historico/;
const document = /\bpdfs?\b|baix|download|arquivo|janela|link|gerando/;
const earlier = /anterior|antig|velh|penultim|intermediari|primeir[oa] (?:envio|versao)|do meio|de antes|mais nova|desmarc/;
const noResults = /nao (?:me |esta )?(?:aparec|vejo|mostr|trouxe|veio|encontr|ach|abri|carreg)|vazi[oa]|falt\w*|sumiu|ausente|nenhum|em branco|sem resultados?|nao tem nada|nao ha|nao veio|nao consta|cad[e]|so veio/;
const update = /reenv|reenvi|corrigi|correcao|mudou|mudanc|altera|atualiz|ajust|corrij|acert/;
const isSheet = (last?: Topic) => last === "copy" || !!last?.startsWith("planilha_");
const isRemoval = (last?: Topic) => !!last?.startsWith("retirar") || last === "planilha_retirada";
const isCHD = (last?: Topic) => !!last?.includes("chd");

function pendingRoute(t: string, question: Clarification): Route | undefined {
  switch (question) {
    case "ausente":
    case "abrir":
      if (/(?:so |apenas )(?:uma|um)|um[a]? (?:so|apenas)|uma ficha|um caso|um registro|so ela|especific/.test(t)) return "ficha_ausente";
      if (/lista|toda|inteira|tudo|todos|nenhuma/.test(t)) return "empty";
      if (/pdf|arquivo|baixar/.test(t)) return "download_falha";
      if (/versao|envio anterior/.test(t)) return "versions";
      break;
    case "duplicado":
      if (/duas (?:linhas|iguais)|2 linhas|linhas diferentes/.test(t)) return "duplicidade";
      if (/versoes|uma linha|varios envios/.test(t)) return "versions";
      break;
    case "divergencia":
      if (/coluna|celula|format|colar/.test(t)) return "planilha_formato";
      if (/bruto/.test(t)) return "bruto";
      if (/tipo|calcul|letra/.test(t)) return "revisao_corrigir";
      break;
    case "excluir":
      if (/producao|dashboard|original|aparelho/.test(t)) return "retirar_efeito";
      break;
    case "retirada":
      if (/engano|errad|sem querer|desfazer/.test(t) && !/incert|nao sei|nao tenho certeza/.test(t)) return "retirar_engano";
      if (/recus|autoriz|negad/.test(t)) return "retirar_autorizacao";
      if (/selecao|selecionad/.test(t)) return "retirar_selecao";
      if (/incert|nao sei|confirmacao|travou/.test(t)) return "retirar_incerta";
      break;
    case "continua":
      if (/excel|planilha|colad/.test(t)) return "planilha_retirada";
      if (/outra versao|outra ficha|mesmo envio/.test(t)) return "retirar_remanescente";
      break;
    case "versao":
      if (/ver|comparar|abrir/.test(t)) return "versions";
      if (/baix/.test(t)) return "download_anterior";
  }
}

function removal(t: string, last?: Topic): Route | undefined {
  const ongoing = isRemoval(last);
  const removed = withdrawal.test(t);
  if (/selecao (?:de envios |de fichas )?(?:mudou|invalida)|envios selecionados|envios de outra ficha|marcava a retirada/.test(t)) return "retirar_selecao";
  if (!removed && !ongoing && !/confirmar retirada|ao confirmar|na confirmacao|envios a retirar|para marcar|ao remover|ao confirmar|nao (?:vi|apareceu).*confirmacao|operacao (?:nao autorizada|recusada)/.test(t)) return;
  if (/recus|nao (?:foi )?autorizad|nao (?:tenho|tem|tive) (?:a )?(?:autorizacao|permissao)|negad[ao]|muitas tentativas|nao (?:me )?deixaram|nao configurad|nao pode autorizar/.test(t)) return "retirar_autorizacao";
  if (/nao (?:foi )?confirmad[oa]|nao (?:consegui|deu para) confirmar|(?:erro|falha) (?:na hora de|quando|ao) (?:exclu|remov|apag|tir|retir)|(?:nao deu certo|falhou|deu erro).*(?:de novo|novamente|repet|tentar|excel|planilha)|(?:rede|internet|conexao) (?:caiu|falhou)|nao (?:sei|tenho certeza) se/.test(t)) return "retirar_incerta";
  if (/travou|congelou|incert|nao (?:vi|veio|recebi|apareceu|sei|confirmou)|sem (?:a )?confirmacao|(?:caiu|perdi).*(?:conexao|rede|internet)|nao foi possivel confirmar|clicar (?:de novo|novamente)|erro (?:ao|depois de|depois|quando|na) (?:retirar|confirmar|confirmacao)|tentar (?:de novo|outra vez)/.test(t)
    && !/lista de vers|(?:para|pra) marcar|caixas|lista (?:para|pra)/.test(t)) return "retirar_incerta";
  if (/engano|sem querer|desfazer|recuperar|errei.*retir|(?:retirei|exclui|tirei|removi).*\b(?:cert[ao]|corret[ao]|valid[ao])\b|(?:retirei|removi|tirei|exclui|confirmei|apaguei|retirada|retiraram).*(?:errad|indevid|versao certa|envio certo|por acidente)|remocao.*voltar/.test(t) &&
      !/quero (?:retirar|remover|tirar)|como (?:retirar|remover|tirar)|qual (?:versao|envio).*errad|comprovadamente/.test(t)) return "retirar_engano";
  if (spreadsheet.test(t) && /excel|planilha|colei|colad|linha que ja|lancamento/.test(t) &&
      !/quem|sou|responsavel|crio|faz a planilha|posso retirar/.test(t)) return "planilha_retirada";
  if (/^(?:a )?(?:retirada|remocao) (?:falhou|deu erro|nao deu certo)$|^retirei a ultima$/.test(t)) return {ask:"retirada"};
  if (/continu|permane|restou|sobrou|outra versao assumiu|nao sumiu|ainda (?:aparece|consta|esta)|duracao mudou|voltou|reapareceu/.test(t)) return "retirar_remanescente";
  if (/duplicad|duplicidade/.test(t) && !/versao antiga/.test(t)) return "duplicidade";
  if (/limite|quantos|desabilitad|inativ|cinquenta|\b5[01]\b|tod[oa]s?\b|inteir|de uma vez|junt[oa]s?\b|diferentes|desmarquei tudo/.test(t)) return "retirar_limite";
  if (/sem (?:lista|opco)|um (?:unico )?envio|unic[oa] (?:versao|envio)|uma versao so|lista.*marcar|caixa|nao apareceu.*lista|janela so|para marcar|lista de versoes/.test(t) &&
      /unic|sem |nao |uma versao so|janela so|apenas um|so (?:tem )?um/.test(t)) return "retirar_unico";
  if (earlier.test(t) || /ja vem.*marcad|preservar a|marco so|marcar so|qual.*marc|so a antiga|marca so/.test(t)) return "retirar_anterior";
  if (/dashboard|apaga|aparelho|ipad|fichas sincronizadas|some (?:tambem|do)|efeito|o que muda|o que acontece|deixa de ver|painel dele/.test(t)) return "retirar_efeito";
  if (/^(?:quero |como |preciso |e possivel )?(?:apagar|excluir|remover|tirar)(?: a ficha| uma ficha)?$/.test(t)) return { ask: "excluir" };
  if (removed || /botao|caminho|menu|passo/.test(t)) return "retirar";
}

function excel(t: string, last?: Topic): Topic | undefined {
  if (/zeros?|delimitador|separador|tabulac|uma (?:unica )?(?:coluna|celula)|mesma (?:coluna|celula)|data (?:mudou|troc)|trocou a data|formatacao|coluna so/.test(t)) return "planilha_formato";
  if (/area de transferencia|permissao|navegador|botao.*(?:nao|sumiu|falt)|(?:erro|falh|nao).*copi|copi.*(?:deu erro|falhou|nao funcionou)/.test(t)) return "planilha_falha";
  if (/revis|branc|vazi|sem (?:fim|nome|tipo)|falta (?:o )?nome|pendenc/.test(t)) return "revisao_copia";
  if (/separador|empresa|atende saude|cabecalho|crm|sete|quantas colunas|quais (?:as )?colunas|ordem|sequencia|quinta|primeira coluna|que campos/.test(t) && !/mudou|corrig|zeros?/.test(t)) return "planilha_colunas";
  if (/quantas linhas|extras|(?:versoes|versao).*entram|abrir as vers|selecionar|escolher|so (?:uma|duas|algumas)|inclui|junto|leva tambem/.test(t)) return "planilha_escopo";
  if (update.test(t) || /depois (?:que|de)|ja (?:tinha |estava )?(?:colei|colado|lanc)|duplicar|acompanh|outra vez|dia todo de novo|automatico|passou de|na outra aba/.test(t) || last === "chd_mudanca") return "planilha_reconciliar";
  if (chd.test(t) || /abas?|mesma planilha|outro arquivo|setor/.test(t) || isCHD(last)) return "planilha_chd";
  if (/colunas?|dados.*copi/.test(t)) return "planilha_colunas";
  return "copy";
}

export function route(t: string, ctx: ProductionContext): Route | undefined {
  const last = ctx.last;
  const remove = withdrawal.test(t);
  const sheet = spreadsheet.test(t);
  const ch = chd.test(t);
  const doc = document.test(t);
  const ver = version.test(t);
  const review = /revis|alerta|pendenc|contador.*zer/.test(t);
  const empty = noResults.test(t);
  const group = /agrup|junta|mesmo (?:caso|registro)|separa.*(?:grupo|envio)|distint|diferenca.*nome/.test(t);
  const incident = /deu erro|erro ao|falha|travou|nao funciona|bloquead|nao abriu/.test(t);
  const change = /mudei|troquei|selecionei|alterei|troca|mudar de|trocar|mudou a data|cabecalho/.test(t);

  // Pedidos fora do escopo e ocorrências urgentes interrompem qualquer triagem.
  if (/qual a indicacao|dose|posologia|prescrev|contraindic|conduta clinica|qual anestesia (?:devo|usar)|jantar|futebol|assinatura|app store|plano (?:pro|individual)|nao consigo imprimir|como imprimo/.test(t)) return "fora";
  if (/contato|falar com|cham[ao] (?:uma |um )?(?:pessoa|suporte|alguem)|suporte humano|ajuda humana|atendente|atendimento humano|whatsapp|com quem|quem procuro|erro.*continua|erro tecnico.*persist/.test(t) &&
      !/retir|remoc|quem (?:pode|tem)|nova exportacao/.test(t)) return "contato";
  if (/^(?:nao consigo acessar|nao abre) (?:o |a )?(?:arquivo|pdf|documento)/.test(t)) return "download_falha";
  if (/^(?:nao apareceu|nao aparece|nao veio|sumiu|esta faltando|nao achei|nao encontrei|faltou|cade)(?: me ajuda| por favor)?$/.test(t)) {
    if (last?.startsWith("download")) return "download_falha";
    if (last === "falha_envio") return "falha_envio";
    return {ask:"ausente"};
  }
  if (/^(?:ta |esta |parece )?(?:duplicad[oa]|duplicou|em duplicidade)$/.test(t)) return {ask:"duplicado"};
  if (/^(?:saiu errado|o valor ta diferente|esta errad[ao]|ficou errado)$/.test(t)) return {ask:"divergencia"};
  if (/^(?:continua aparecendo|ainda aparece|nao saiu)$/.test(t)) return isRemoval(last) ? "retirar_remanescente" : {ask:"continua"};
  if (/^(?:nao consigo abrir|nao abre)$/.test(t)) return {ask:"abrir"};
  if (/^(?:a |o )?anterior$/.test(t)) return {ask:"versao"};
  // Uma recusa ou um resultado indefinido impedem orientar alterações na planilha.
  const withdrawalRoute = removal(t,last);
  if (withdrawalRoute === "retirar_autorizacao" || withdrawalRoute === "retirar_selecao") return withdrawalRoute;
  if (last === "retirar_incerta" && (sheet || remove || /de novo|repetir|outra vez/.test(t)) &&
      !/\b(?:conferi|refiz|verifiquei|reenviou|constatei)\b|acabei de (?:ver|conferir|consultar)|ja saiu|outra versao assumiu|(?:foi |esta )?confirmad[ao]|(?:por engano|sem querer)/.test(t)) return "retirar_incerta";
  if (sheet && /nao (?:retirei|removi|apaguei|exclui)|so (?:na planilha|no excel).*err/.test(t)) return "planilha_reconciliar";
  if (remove && (withdrawalRoute === "retirar_incerta" || withdrawalRoute === "retirar_engano")) return withdrawalRoute;
  if (isRemoval(last) && /sem querer|por engano|confirmad.*errad|desfazer/.test(t) && !/nao sei|incert/.test(t)) return "retirar_engano";
  if (ctx.pending && !/chd|hospital|classific|turno|sedacao/.test(t) &&
      (!remove || ctx.pending === "continua" || ctx.pending === "excluir")) {
    const resolved = pendingRoute(t,ctx.pending);
    if (resolved) return resolved;
  }
  // Responsabilidades e origem da ficha.
  if (/\b(?:voce|assistente|chat|robo)\b/.test(t) &&
      /(?:pode|consegue|faz|altera|abra|mude|edite|retire|execute|por mim)/.test(t) &&
      /abrir|abra|alter|editar|retir|tirar|mude|baixar|corrigir|execut|por mim/.test(t)) return "ajuda";
  if (/mesa compartilhada|sair da mesa|deixar (?:a )?tela|bloquear (?:a )?tela/.test(t)) return "computador";
  if (/pdf|arquivo|documento/.test(t) && /baixei|salv[oa]|salvei|baixad/.test(t) &&
      /sum|some|desaparec|apag|permane|expir|venc|continu|retir/.test(t)) return "copias";
  if (remove && /(?:sou|como) (?:uma )?auditora|qualquer (?:um|uma) da equipe/.test(t)) return "responsavel";
  if (/(?:guardar|prote[gj]|seguranca|computador|tela aberta|sair da sala|afastar|tela desbloqueada)/.test(t) && !remove) return "computador";
  if (/quem.*(?:pode|autoriz|permissao|responsavel|monta|cria|faz).*(?:planilha|tirar|remov|exclu)|qualquer (?:pessoa|auditora)|quem monta|nao sou a responsavel|sou.*(?:auditora|secretaria).*exclu|(?:auditora|secretaria).*pode.*(?:remov|retir|tirar)/.test(t)) return "responsavel";
  if (!/conta|anest pro/.test(t) && /auditor|secretaria|quem usa|sou.*anestes|quem.*dashboard|dashboard do medico|qual tela|em que tela|faturamento.*(?:usar|trabalh)|empresa.*usa/.test(t) && !remove) return "equipe";
  if (/editar|edit[oa] |fechamento|fechar (?:a producao|o mes)|altero a classificacao|manualmente.*(?:letra|tipo)|(?:letra|tipo).*manual|quanto.*(?:pag|receb|reais|custa)|valor.*(?:reais|pagamento|anestes|sedacao|procedimento|repasse|receb|pago)|preco|remuneracao/.test(t)) return "limites";
  if (/qr\b|residente|transferi.*(?:aparelho|ficha)|codigo qr/.test(t)) return "transferencia";
  if (/conta (?:pro|individual|pessoal|particular)|pro anest pro|anest pro|pdf pessoal|area pessoal/.test(t)) return "fluxo_pro";
  if (/localizacao|unidade nao.*reconhec|(?:nao|nem).*(?:gerar|deixou).*pdf|antes de (?:gerar|exportar)|(?:bloque|imped).*export/.test(t)) return "exportacao_bloqueada";
  if (/qual (?:unidade|hospital)|destino/.test(t) && /saiu|enviad|envio.*(?:selecion|escolh)|foi mandad/.test(t)) return "origem_perfil";
  if (/perfil|de onde (?:vem|sai).*anestesista|crm.*outro|(?:nome|crm).*profissional.*errado|qual hospital e medico|nome.*(?:errad|origem)/.test(t) && !review) return "origem_perfil";
  if (/nao sincroniz|(?:falh|erro).*sincroniz|sem (?:internet|conexao)|servidor demorou|tempo esgotado|configurar.*crm|erro.*(?:enviar|envio)|rede da impressora|nao subiu/.test(t) && !remove) return "falha_envio";
  if (last === "falha_envio" && /rede|hospital|nao apareceu.*confirmacao|internet/.test(t) && !remove) return "falha_envio";
  if (/pdf/.test(t) && /celular|no app|no aplicativo|aparelho/.test(t) && /abriu|gerou|abri|gerad|prova/.test(t) && !remove) return "pdf_local";
  if (/impri|impresso|papel|compartilh|pdf salvo|arquivo (?:abriu|salvo)|pdf (?:foi )?gerado/.test(t) && !remove && !/download|baix/.test(t)) return "pdf_local";
  if (/confirm\w* (?:o |do )?envio|se (?:a ficha |ela )?(?:subiu|foi enviada|chegou)|se (?:a ficha )?sincronizou/.test(t) && !remove && !/nao (?:vi|recebi)/.test(t)) return "envio";
  if (/(?:app|aplicativo).*(?:mandar|enviar|exportar).*(?:hospital|producao)|(?:como|onde) (?:mando|envio|exporto).*(?:hospital|producao)/.test(t)) return "envio";
  if (/chega.*envio|ficha.*(?:chega|vem parar)|o que alimenta|ao exportar|quem.*(?:manda|envia)|(?:manda|envia).*do app|como.*export.*hospital|envio institucional/.test(t) && !empty) return "envio";
  // Filtros e busca no dia do procedimento.
  if (/(?:dashboard|fichas sincronizadas)/.test(t) && (empty || /procurei|nao (?:vi|esta|vem)|diverg/.test(t)) && !remove) return "diferenca_dashboard";
  if (/regra|letra|classificacao/.test(t) && /hospital|unidade|turno|chd|repasse/.test(t) && /mesm|muda|igual|interfere/.test(t)) return "fatores_classificacao";
  if (change && /(?:hospital|dia|data|unidade)/.test(t) && /linhas|tabela|copi|carrega/.test(t) && !/excel|col[ao]|format/.test(t)) return "filtros_pendentes";
  if (/quinzena|filtr\w*.*(?:anestesista|profissional)/.test(t) && !/retirar|apagar|remover|excluir/.test(t)) return "filtros_disponiveis";
  if (/(?:qual|onde|quero|posso).*(?:ver|consultar).*crm/.test(t) && !/total|registro|compar/.test(t)) return "areas";
  if (/nenhum (?:caso|procedimento|envio)|nenhuma ficha/.test(t) && !remove && !ch) return "empty";
  if (/(?:uma|alguma) das fichas|(?:ficha|caso).*ficou de fora|as outras (?:eu )?(?:achei|vieram)/.test(t)) return "ficha_ausente";
  if (/(?:altern|troca|muda).*(?:lista|geral|chd)/.test(t) && /(?:novo envio|reenvi|atualiza|ja traz)/.test(t)) return "atualizar";
  if (/(?:operou|procedimento|cirurgia|operad[oa]).*(?:enviou|enviad|mandou|exportou)/.test(t) && /dia|busc|procur|quando/.test(t)) return "data_busca";
  if (ctx.hospital && /\b(?:busca|buscar|consulta|consultar)\b/.test(t) && /como (?:faco|faz|buscar|consultar)|por la|nesse hospital/.test(t) && !empty && !change) return "busca";
  if (/data.*(?:tabela|exibid|linha|mostrad|excel)|data.*(?:difer|diverg)|data.*faltar o inicio|qual fuso|outro dia perto/.test(t) && !/troca|trocou|col[ao]|ao colar|iguais/.test(t)) return "data_exibida";
  if (/qual dia.*(?:envi|export|procedimento)|dia (?:do |da )?(?:envio|procedimento|cirurgia)|data (?:do |de )?(?:envio|exportacao|procedimento)|(?:ontem.*hoje|hoje.*ontem)|qual (?:a )?data|que data|(?:export|envi|mand).*(?:qual dia|que dia|dois dias depois)|(?:hoje|ontem|madrugada).*onde procuro/.test(t) && !change && !sheet) return "data_busca";
  if (/zero.*esquerda|zeros.*registro/.test(t)) return "planilha_formato";
  if (/^(?:e )?(?:estou |estamos |to )?(?:n[oa] |o |a )?(?:afranio(?: peixoto)?|hgvc)$/.test(t)) {
    if (isCHD(last)) return t.includes("afranio") ? "chd_afranio" : "chd";
    if (last === "limite_sedacao" || last === "limite_geral") return {topic:"fatores_classificacao", technique:ctx.technique,minutes:ctx.minutes};
    return "busca";
  }
  if (/filtro de tipo|mandarem outr|enviarem outr/.test(t)) return "atualizar";
  if ((change && /hospital|data|dia|unidade|titulo|filtro/.test(t) || /titulo.*(?:tabela|linha)|cabecalho.*(?:mudou|tabela)/.test(t)) && !/classific|versao|turno/.test(t)) return "filtros_pendentes";
  if (/lista.*(?:sozinha|atualiz)|atualiza sozinho|atualiz.*(?:lista|envio|nova export)|alternar|troquei (?:o )?filtro de tipo|tabela aberta|busca aberta|consulta aberta|novos envios|fichas novas/.test(t) && !sheet && !remove) return "atualizar";
  if (/mes (?:todo|inteiro)|semana|periodo|varios dias|intervalo|dias? \d+ (?:a|ate) \d+|dias.*(?:de uma vez|consulta)|(?:busc|filtr|pux|pesquis).*(?:por |pelo )(?:crm|registro|paciente|nome|prontuario|mes)|puxar por crm/.test(t)) return "filtros_disponiveis";
  if (/pede.*crm|pedindo.*crm|tem crm|crm.*(?:busca|tela|pesquisa)|fichas sincronizadas.*(?:producao|tela)|dashboard ou|conselho do medico/.test(t) && !/mais|menos|compar|total/.test(t)) return "areas";
  if (/dashboard|fichas sincronizadas|(?:contagem|total) do medico|comparar.*crm/.test(t) && !remove && !/esta.*apenas uma/.test(t)) return "diferenca_dashboard";

  // A pendência prevalece sobre o verbo “retirar” ou “copiar”.
  if (/corrig|corrij|errad|resolver|devo retirar|significa que devo|entao retiro|exige excluir/.test(t) &&
      (review || last === "review" || /tipo.*errad|documento certo.*calcul|corrig.*classificacao|classificacao.*errad/.test(t))) return "revisao_corrigir";
  if (review || (last === "review" || last?.startsWith("revis")) && /copi|colar|branco|zerado|sem fim/.test(t)) {
    if (sheet || /copi|impede/.test(t)) return "revisao_copia";
    if (/zer|tudo certo|garant|pular|aprova|nenhum aviso|sem (?:aviso|alerta)|hospital incorreto/.test(t)) return "revisao_escopo";
    if (/\bsd\b|\bsn\b|turno valido|tem turno|sem fim|sem termino/.test(t)) return "revisao_parcial";
    if (!/quant|conta.*(?:caso|campo|tres)/.test(t)) return "review";
  }
  if (!sheet && /sem (?:o )?nome|nome.*(?:falt|ausente|vazi)|falt.*nome.*(?:profissional|medico|anestesista)/.test(t)) return "review";
  if (/alerta pega|contador.*(?:zer|garant)|sem (?:alerta|aviso).*confer/.test(t)) return "revisao_escopo";
  if (/\bturno\b.*(?:falta|sem).*duracao|sem (?:fim|termino).*s[nd]|inicio.*sem termino/.test(t)) return "revisao_parcial";
  if (/descrev|explic.*(?:problema|aconteceu)|detalhes.*duvida|como perguntar|como.*pedir ajuda/.test(t)) return "triagem";
  if (/abro.*chat|simbolo|assistente|como.*ajuda|onde.*ajuda/.test(t)) return "ajuda";
  if (/regras?|letra|duracao|classifica/.test(t) && /chd|afranio|hospital|repasse|noturno|turno|\bsn\b/.test(t) && /muda|igual|mesm|mexe|repasse|regra/.test(t)) return "fatores_classificacao";

  if (last === "review" && /(?:sd|sn).*sem (?:fim|termino)/.test(t)) return "revisao_parcial";
  // Agrupamento e separação da lista antes de escolher a ação sobre uma versão.
  if (/area de transferencia|clipboard/.test(t)) return "planilha_falha";
  if (/(?:outro|novo) arquivo|arquivo (?:a parte|separado)/.test(t) &&
      (ch || /setor|aba|hgvc/.test(t))) return "planilha_chd";
  if (/(?:sem|nao (?:tiver|tem|consta)).*sigla/.test(t) && !ch) return "geral_chd";
  if (/classificacao/.test(t) && /quais|que (?:dados|informacoes)|como.*calcul|de onde/.test(t)) return "classificacao";
  if (/arquivo|lancamento/.test(t) && /linha|ordem/.test(t) && update.test(t)) return "planilha_reconciliar";
  if (ver && /errad|incorret/.test(t) && /preservar|desmarcar|deixar.*marcad/.test(t)) return "retirar_anterior";
  if (/(?:prioridade|prevalece|qual vale|qual (?:vem|entra) primeiro)/.test(t) && /tecnica|geral|sedacao|bloqueio|raqui|peridural/.test(t) && !ch) return calculateExample(t,last,ctx) ?? "tecnicas_combinadas";
  if (/brut[oa]|texto original/.test(t) && !ch && !review) return "bruto";
  if (remove && /arquivo|pdf|documento/.test(t) && /baixei|baixad|salvo|copia|encaminh|local|meu arquivo/.test(t)) return "copias";
  if ((ch && !sheet && (/afranio|peixoto/.test(t) || (ctx.hospital === "afranio" && !/hgvc/.test(t)))) ||
      (isCHD(last) && /afranio/.test(t) && !doc)) return "chd_afranio";
  if (last === "planilha_reconciliar" && /passou|mudou/.test(t)) return "planilha_reconciliar";
  if (ch && /passou|reenvio.*tirou|(?:depois|mudou).*(?:lista|chd|geral)|(?:volt|troca).*(?:lista|geral)|envio.*(?:novo|velho).*geral|mesmo caso.*(?:duas|lista)|agora esta na geral/.test(t) && !sheet ||
      (ver || remove || /mesmo caso/.test(t)) && /trocar de lista|mudar de lista|duas listas/.test(t)) return "chd_mudanca";
  if (ch && /ficou (?:de )?fora|faltando|faltou|ausente/.test(t) && !/excel|planilha/.test(t)) return "chd_ausente";
  if (ch && /endoscopia.*(?:basta|suficiente|sozinh|vale)|(?:basta|so).*palavra.*endoscopia/.test(t)) return "chd_identificacao";
  if (ch && /esperava|(?:ficou|foi parar|apareceu|esta).*geral|nao (?:achei|entrou|encontro)|em vez|devia|antiga|versao velha/.test(t) ||
      isCHD(last) && /primeira versao|versao antiga/.test(t)) return "chd_ausente";
  if (/dois (?:procedimentos|horarios)|duas (?:cirurgias|intervencoes)|de manha e a noite|horarios? (?:distintos|diferentes)/.test(t)) return "dois_procedimentos";
  if (sheet && /(?:sem|evitar) (?:lancar|colar|copiar) duas vezes/.test(t) && !/ja colei|ja lancei/.test(t)) return "copy";
  if (/duas linhas|2 linhas|duplicou|duas vezes|linhas (?:parecidas|iguais)/.test(t) && !/copiar/.test(t)) return "duplicidade";
  if (ver && /como (?:vejo|abro|comparo)|como .*agrupada/.test(t) && !remove) return "versions";
  if (/\benvio\b/.test(t) && /(?:mesm[ao]|outr[ao]) (?:caso|ficha)/.test(t) && /dizem|significa|quer dizer|termo/.test(t)) return "termos";
  if (/envios.*(?:uma linha so|mesm[oa] (?:linha|grupo))|bater.*envios/.test(t) && !sheet && !remove) return "agrupamento";
  if ((!remove && group) || /acento|maiuscula|minuscula.*registro|(?:nome|registro).*agrup/.test(t)) return "agrupamento";
  if (/casos? unicos?|(?:versoes extras|pendencias).*conta|quantas versoes|numeros (?:em cima|no alto)|contam tres|indicadores/.test(t) && !sheet && !/envio e|mesma coisa|exportacao vira/.test(t)) return "indicadores";
  if (/diferenca.*(?:envio|ficha)|envio e ficha|versao e caso|exportacao vira|tres arquivos|cada exportacao/.test(t)) return "termos";
  if (/atende saude|empresa.*(?:copia|coluna)|quantas colunas|sequencia.*colunas/.test(t)) return "planilha_colunas";
  if (/quantas linhas/.test(t) && /copi|col[ao]|casos|versoes/.test(t)) return "planilha_escopo";
  if (/ordem (?:das |de )?colunas/.test(t) && (isSheet(last) || sheet)) return "planilha_colunas";
  if ((last === "dois_procedimentos" || last === "agrupamento") && /qual.*(?:horario|envio|calcul|vale)/.test(t)) return "versao_principal";
  if (/ordem|ordenad|posicao|no topo|antes do caso|ordenacao/.test(t) && !sheet && !review && t.includes(" ")) return "ordem";
  if (/principal|qual (?:versao|envio|deles|duracao)|mais completa|(?:horario|hora).*define|ultimo envio.*duracao/.test(t) && !(doc || remove || ch || sheet || review) && !/rede/.test(t)) return "versao_principal";

  // Ajustes manuais no Excel e retirada da Produção têm efeitos distintos.
  if (last === "responsavel" && /botao|onde.*retir/.test(t)) return "retirar";
  if (last === "download_anterior" && /marca|seleciona|retira/.test(t)) return "retirar_anterior";
  if (sheet && (ctx.afterRemoval || /saiu.*(?:colad|colei)|(?:colad|colei).*saiu/.test(t)) || isSheet(last) && remove && /depois|e se|excel/.test(t)) return "planilha_retirada";
  if (sheet && (remove && /planilha|excel|colei|colad|lancamento/.test(t) || isRemoval(last) && /excel|aba|planilha/.test(t)) && !/quem|crio|sou|responsavel|propria/.test(t)) {
    return /ja reenviou|apos (?:o )?reenvio/.test(t) ? "planilha_reconciliar" : "planilha_retirada";
  }
  if (sheet && !/tirar|retirar|remover|baixar|download|(?:nova|outra) aba.*(?:pdf|abriu)|aba.*(?:janela|navegador)/.test(t) ||
    isSheet(last) && /quantas colunas|ordem|zero|botao|corrig|mudar|passou|outra aba/.test(t)) {
    if (last === "copy" && /botao/.test(t)) return "planilha_falha";
    if (!/quem|gestao/.test(t)) return excel(t,last);
  }
  if (last === "copy" && /botao/.test(t)) return "planilha_falha";
  if (last === "retirar_incerta" && /outra versao/.test(t)) return "retirar_remanescente";
  if (/nao (?:aparec|vei).*lista.*(?:marcar|retir)|sem caixas|nao vi caixas|janela so pede confirmar|janela.*selecao/.test(t)) return "retirar_unico";
  if (remove && /qual.*(autorizacao|permissao)|quem|qualquer auditora/.test(t) && !/recus|nao me deix|nao autoriz/.test(t)) return "responsavel";
  if (withdrawalRoute) return withdrawalRoute;

  // Documentos, indicadores de ausência e consulta inicial.
  if (/documento da linha/.test(t)) return "download";
  if (/prazo|validade|disponibilidade|vence|expir|60 segundos.*(?:link|pdf)|30 dias|um minuto.*documento|fica disponivel|quanto.*(?:link|prazo|tempo.*ficha)|(?:renov|prolong).*prazo|dura.*link|link.*(?:dura|vale|quanto tempo)/.test(t) ||
      last === "prazo" && /ficha|link|documento/.test(t)) return "prazo";
  if (/coluna ficha|tela (?:pequena|estreita)|tabela (?:acaba|cortada)|colunas.*tabela|onde.*inicio e fim|nao vejo.*celular/.test(t)) return "colunas";
  if (/numero.*(?:paciente|nome|registro)|crm.*(?:registro|nome|paciente)|registro.*crm|de quem.*crm/.test(t)) return "registro_crm";
  if ((doc || last?.startsWith("download")) && (incident || /nada abriu|nem .*baix|nao baixa|nao vi o arquivo|bloque|clic|nao abriu|navegador|nao consigo acessar|nao baix/.test(t))) return "download_falha";
  if (doc && (earlier.test(t) || /baixar versao|baixar uma versao|baixar a de|pdf do primeiro|baixar a versao/.test(t))) return "download_anterior";
  if (/endoscopia.*(?:automatic|identifi|sempre|separa)|identifica|minusculo|minuscula|reconhec|letras|c h d|sigla.*filtro|letra.*separad/.test(t) && (ch || isCHD(last))) return "chd_identificacao";
  if (/producao geral.*(?:somente|so )|lista geral|geral.*(?:anestesia geral|chd)|geral e chd|sem.*sigla|na geral|(?:se|estiver).*so na geral/.test(t) && !/horas|minutos|duracao|sedacao chd/.test(t)) return "geral_chd";
  if (ch && !/\d|mesmo tempo|nesse tempo|regra.*letra|mesma letra|letra|horas?|minuto/.test(t) && !empty) {
    if (last === "limite_sedacao" || last === "limite_geral") return "fatores_classificacao";
    return "chd";
  }
  if (doc && /(?:baix|download|gerando)|documento da linha|pdf (?:atual|da linha)/.test(t)) return "download";
  if ((ver && !noResults.test(t)) || /historico|comparar envios|comparar os envios|envios anteriores/.test(t)) return "versions";
  if (/lista.*(?:parcial|faltando|incompleta)|(?:ficha|caso).*nao (?:esta )?(?:aparec|consta|veio|chegou)|nao (?:encontr|ach|localiz|vejo).*ficha|cade (?:a )?ficha/.test(t)) return "ficha_ausente";
  if (empty && /(?:enviei|exportei|mandei|enviou|exportou|enviada).*?(?:ficha|caso)|(?:uma|a) ficha (?:que|nao)|um caso.*nao/.test(t)) return "ficha_ausente";
  if (/apenas (?:uma|um)|so (?:uma|um|ela)|falta.*(?:ficha|caso)|faltando.*(?:ficha|caso)|fic(?:ha|has).*sumiu|uma ficha.*nao|faltou um|o resto veio|vieram.*de|nao aparece.*ficha|outras fichas|ainda nao aparece|cade a ficha|de (?:onze|\d+) casos|encontro o restante/.test(t)) return "ficha_ausente";
  if (/erro.*(?:listar|buscar|atualizar)|busca.*(?:nada|sem|vazia)|lista.*(?:em branco|vazia)|nenhuma producao|nao apareceu nada|sem resultados|nada.*busca|nao veio nada|lista inteira/.test(t)) return "empty";
  if (sheet) return excel(t,last);
  if (/\b(?:busc\w*|pesquis\w*|consulta\w*|pux[ao]\w*|listar|listagem|ver|vejo|localiz\w*|encontr\w*)\b/.test(t) && /ficha|producao|casos|ontem|hoje|do dia|unidade|hospital|hgvc|afranio|data|diaria/.test(t)) return "busca";
  if (/pra que|para que|como funciona|o que .*faz|explica.*producao|primeiro dia|qual.*finalidade|o que (?:e|posso).*producao/.test(t)) return "producao";
  return calculateExample(t,last,ctx);
}
