import { topics, type Topic } from "./knowledge";
import type { Context, Target } from "./dialogue";

const missing = /nao (?:mostr|aparec|encontr|est[a ]|ach|cheg|localiz|vejo|consigo (?:achar|encontrar|ver|localizar))|sumiu|sumiram|desaparec|ausent|cad[e]|perdi|faltando|nao tem/;
const fail = /nao (?:consigo|da|liber|funcion|abre|abriu|deixa|salv|carreg|reconhec|ativ)|trav|falh|bloque|erro|negad|indisponivel|problema|desativad|inativ|cinza/;
const remove = /\b(apag\w*|exclu\w*|remov\w*|delet\w*|tirar d\w* (?:meu )?painel)\b/;
const correct = /\b(corrig\w*|corr[eij]c\w*|consert\w*|errei|alterar|editar|ajustar|retificar|modificar|refazer|mudar)\b/;
const copy = /\b(copi\w*|duplica\w*|duplico|clone|clonar)\b/;
const sync = /sincroni|envi|mandar|recebeu|chegou|compartilh|foi pro|foi para/;
const institution = /hospita|unidade|institu|conveniad/;
const lookup = /localiz|pesquis|busc|encontr|procur|acho|como (?:vejo|ver)|consult|achar|onde (?:fica|vejo|ver)|acessar/;
const backup = /\b(backup|copia de seguranca|backups)\b/;
const shifts = /calendario|agenda|escala|plantoes|plantao|pagamentos?\b|financeiro|evento/;
const fixHandoff = /passagem|continuidade|troca de (?:anestesista|plantao)|pass(?:ar|a|ei|ou) (?:o )?plantao/;
const expired = /venceu|vencid|expir|acabou|acabaram|passaram|depois (?:dos|de) (?:30|trinta)|mais de (30|trinta)|fora d[eo] prazo/;
const preTerms = /\b(pre|avaliac(?:ao|oes)|preoperatori\w*)\b/;
const close = /de novo|novamente|reenv|repito|repetir|outra vez/;

function profile(t: string, ctx: Context): Target | undefined {
  const resident = /residen/.test(t);
  const plan = /plano|assinante|assinatura|app store|apple|compra|\bpaguei|\bpaga\b|\bpago\b|assino|assinar o pro|mensalidade/.test(t);
  if (/cobranca|cobraram|cobrad|reembolso|estorno|estornar|devolver.*dinheiro/.test(t)) return "cobranca";
  if (/cupom|resgatar|codigo promocional|codigo de oferta/.test(t)) return "codigo";
  if (/cancel|renova|gerenci/.test(t) && (plan || /pro\b/.test(t))) return "gerenciar";
  if (/restaur|recuper|reinstal|troquei/.test(t) && plan && !backup.test(t) && !/senha/.test(t)) return "restaurar_compra";
  if (/primeir|outr[ao] (?:caso|ficha|pre)|segund[oa]\b/.test(t) && /entrar|login|sem conta|conectado|pediu|so uma/.test(t)) return "primeira";
  if (/(?:perdi|recuperar|recupero|recuperacao d[oe]) (?:o )?acesso (?:a |da |na |para a )?(?:minha )?conta/.test(t)) return "recuperar";
  if (/ativacao|validar email|confirm\w*.*(?:cadastro|email|conta)|email.*confirm|reenviar.*email/.test(t) && !/envio|sincroni|ficha/.test(t)) {
    return /reenvi|de novo|outro|nao (?:recebi|veio|chegou)|novo link|outra vez/.test(t) ? "reenviar_email" : "confirmar";
  }
  if (/link/.test(t) && /expir|venceu|vencido|quanto tempo|prazo|invalido/.test(t) && !/email|senha|recuper|cadastro/.test(t)) {
    if (/pdf|baix|download/.test(t) || (ctx.last && topics[ctx.last].chapter === 12)) return "prazo";
    if (ctx.last === "recuperar" || ctx.last === "link_email") return "link_email";
    if (ctx.last === "cadastro" || ctx.last === "confirmar") return "reenviar_email";
    return "ask_link";
  }
  if (/(?:link|email|mensagem).*(?:senha|recuper|redefin|expir|invalido|nao chegou)|(?:recuper|redefin|senha).*email|nao (?:recebi|chegou|veio).*(?:email|link)/.test(t)) {
    return /cadastro/.test(t) && !/senha|recuper/.test(t) ? "reenviar_email" : "link_email";
  }
  if (/senha/.test(t) && !backup.test(t) && !/arquivo/.test(t)) {
    if (ctx.last && topics[ctx.last].chapter === 13 && !/conta|login/.test(t)) return "senha_backup";
    return /trocar|mudar|alterar|altero|mudo/.test(t) && !/esquec|perdi/.test(t) ? "trocar_senha" : "recuperar";
  }
  if (/(?:trocar|alterar|mudar|corrigir).*email/.test(t)) return "suporte";
  if (/criar (?:uma )?conta|quero me cadastrar|cadastro (?:na|da) conta|abrir conta|como me cadastro|fazer (?:o |meu )?cadastro/.test(t)) return "cadastro";
  if (/limpar.*perfil/.test(t)) return "limpar_perfil";
  if (/sair da conta|saio.*conta|logout|desconect|encerrar (?:a )?sessao|como saio/.test(t)) return "sair";
  if (/sessao expir|voltou.*login|caiu.*login/.test(t)) return "sessao";
  if (/bloque.*(tela|aplicativo)|desbloqu|inatividade|parado/.test(t) && !/compra|perfil|ficha|plano|pre\b/.test(t)) return "bloqueio_app";
  if (/offline|sem internet|sem sinal|sem rede|sem conexao/.test(t) && !sync.test(t)) return "offline";
  if (/perfil|crm|rqe|nome/.test(t) && !/envi|sincroni|export/.test(t)) {
    if (/limpar|apagar perfil/.test(t)) return "limpar_perfil";
    if (/diverg|diferent|desatualiz|nao atualiz/.test(t)) return "divergencia";
    if (/bloque|travad|cinza|nao (?:consigo|posso|deixa).*?(?:editar|alter|mudar)|residen.*edit/.test(t)) return "perfil_bloqueado";
    if (/salv|obrigatori|preciso.*rqe/.test(t)) return "perfil_salvar";
    if (/site|na web|minha conta/.test(t) && /alter|edit|cadastro|atualiz/.test(t)) return "perfil_site";
  }
  if (/pede? (?:o )?plano|pediu (?:o )?pro|exige assinatura pro/.test(t)) return "direitos";
  if (/diferenca|distinguir/.test(t) && /assinatur/.test(t)) return "tipo_assinatura";
  if (/papel|funcao no perfil|mudar.*anestesiologista/.test(t)) return "papel";
  if (/foto.*(?:avatar|perfil)|avatar.*foto/.test(t)) return "foto";
  if (resident && /sem plano|(?:fazer|criar) (?:uma )?ficha/.test(t) && /ficha/.test(t)) return "funcao_residencia";
  const academic = /academic|hospital (?:de ensino|da residencia)/.test(t) ||
    ((resident || ctx.last && topics[ctx.last].chapter === 4) && /hospital|arquiv|substitu/.test(t));
  if (academic && /arquiv/.test(t)) return "arquivar_academico";
  if (academic && /troca|mudei|substitu|corrig|errad|alter|mudar/.test(t)) return "substituir_academico";
  if (academic && /criar hospital|cadastr|adicionar hospital/.test(t)) return "criar_academico";
  if ((resident || ctx.last && topics[ctx.last].chapter === 4) && /hospital|institu/.test(t) && sync.test(t)) return "funcao_residencia";
  if (academic) return "academico";
  if (resident && !/qr|preceptor|passagem/.test(t)) {
    if (/negad|recusad|indeferid|nao (?:aprov|autoriz)|sem acesso/.test(t)) return "residencia_negada";
    if (/solicit|pedir|peco|comprov|documentos|requisito|me cadastro/.test(t)) return "pedir_residencia";
    if (/aprov|autoriz|ainda nao|nao liber|venceu|expir/.test(t)) return "residencia_negada";
    if (/assinante|assino|tenho (?:o )?(?:plano|pro|assinatura)|pago (?:o )?pro|com (?:plano|assinatura)/.test(t)) return "residente_pro";
    return /ficha|outros recursos|limite/.test(t) && !preTerms.test(t) ? "funcao_residencia" : "residencia";
  }
  if (/mais de um hospital|varios hospitais|dois hospitais/.test(t) || (plan && institution.test(t) && /pessoal|particular|individual|assinante/.test(t))) return "acessos_simultaneos";
  if (/\bpaguei\b|ja comprei|ja assinei o pro|compra pendente/.test(t) || (plan && fail.test(t) && !/ficha|caso|documento|assinatura digital|producao|imagem|planos|biometr|face id|touch id|export|\bpre\b/.test(t))) return "compra_falhou";
  if (/desconto|oferta|planos.*(?:vazio|nao|aparec)|nao.*carreg.*planos/.test(t)) return "oferta";
  if (/quanto custa|preco|valor d[ao] (?:plano|assinatura)|assinar o pro|comprar o pro|ver planos|quais (?:os )?planos|contratar|assinatura (?:paga|mensal|anual|ativa)/.test(t)) return "compra";
  if (/faturamento|coordenacao/.test(t) && /abriu|entrei|direcion|apareceu|entrada/.test(t)) return "acesso_area";
  if (/\blogin\b|entrar (?:na|no)|como entro|acessar (?:a )?minha conta/.test(t) && !/export|envi|sincroni/.test(t)) return "login";
}

function calendar(t: string): Topic {
  if (remove.test(t)) return "apagar_plantao";
  if (/nao (?:aparece|vejo)|outro (?:celular|aparelho)|sincron|no site|no painel/.test(t)) return "agenda_local";
  if (/produ[c]|resumo/.test(t) && /plano|bloqu|assinatura|pediu|trav/.test(t)) return "producao_bloqueada";
  if (/12 h|12h|24h|equiv|arredond|fds|fim de semana|quantidade|calcula|horas/.test(t) && !/horario|pagament/.test(t)) return "horas_pessoais";
  if (/producao|copi|resumo/.test(t)) return "producao_pessoal";
  if (/marc|baixa|recebi|dar como|pagar|foi pago|como pago/.test(t)) return "pago";
  if (/pag|financeiro|pendente|total|receb/.test(t)) return "pagamentos";
  if (/recorren|repet|todo[as]? (?:dia|semana|mes)|semanal|quinzenal|mensal|serie/.test(t)) return "repetir_plantao";
  if (/loca[li]|hospital/.test(t)) return "locais";
  if (/alter|edit|mudar|corrig|trocar/.test(t)) return "editar_plantao";
  if (/adicion|cri|inclu|nov[oa]|cadastr|marc|atravess|dia seguinte/.test(t)) return "criar_plantao";
  return "plantoes";
}

function preserve(t: string): Topic {
  if (/senha/.test(t)) return "senha_backup";
  if (/conflit|duplicad/.test(t)) return "conflitos_backup";
  if (/substitu|sobrescre|apagar|perco|mescla|por cima|perfil|preserv/.test(t)) return "aplicar_backup";
  if (/lembre|frequen|quantos meses|tres meses|nenhum|periodicidade/.test(t)) return "lembrete_backup";
  if (/concluindo|apos restaur|depois de restaur/.test(t)) return "conferir_backup";
  if (/falha|erro|limite|grande|nao (?:ab|consig|restaura)|100 mb|incompativ/.test(t)) return "erro_backup";
  if (/de fora|nao tem.*pdf|inclui.*pdf|leva.*pdf|pdf.*inclu|origina|chave|rascunho/.test(t)) return "fora_backup";
  if (/restaur|importar|abrir|aplicar|ler arquivo/.test(t)) return "restaurar_backup";
  if (/fazer|faco|gerar|salvar|criar|export|baixar/.test(t) && !/preciso|sincron/.test(t)) return "fazer_backup";
  return "cobertura_backup";
}

function transfer(t: string): Topic {
  if (/preceptor|caso completo|residente/.test(t)) return "qr_completo";
  if (/ja (?:foi )?import|ja (?:foi )?lid|duas vezes|mesm[ao] (?:qr|passagem)/.test(t)) return "duplicado_qr";
  if (/camera|nao (?:le|aceit|funcion|abriu)|invalido/.test(t)) return "camera";
  if (/falt|historico|incomplet|nao (?:veio|trouxe)/.test(t)) return "qr_diferenca";
  if (/duas fichas|varias fichas|duplicidade|duplicad|mais de uma ficha/.test(t)) return "varios_qr";
  if (/quem (?:sai|passa)|saindo|vou sair|minha saida|passo o plantao|hora da troca|saio/.test(t)) return "saida";
  if (/assum|recebi|quem receb|inicio|quem termina|quem .*termino/.test(t)) return "entrada";
  if (institution.test(t)) return "qr_inst";
  if (/onde (?:ler|leio)|leitura|ler o|receber|importa|escanear/.test(t)) return "receber_qr";
  return /\bqr\b|qual codigo/.test(t) ? "qr" : "passagem";
}

function hospital(t: string): Target | undefined {
  if (/sai d[oa]|fora d[oa]|deixei|saindo d[oa]/.test(t) && /hospital|area|zona|unidade/.test(t)) return "sair_zona";
  if (/localizacao|geofenc|nao reconhece.*(?:hospital|unidade)|estou no hospital.*nao|area autorizada/.test(t)) return "zona";
  if (/validando|aguardando confirmacao|revalid|validar vinculo/.test(t)) return "validar_unidade";
  if (/ipad/.test(t) && /hospita|institucional|vinculo|iphone/.test(t)) return "ipad";
  if (/logo(?:tipo)?\b/.test(t) && !/logo (?:apos|depois)/.test(t)) return "logo";
  if (/modulos?|permissao.*(?:pre|ficha)/.test(t)) return "modulos";
  if (!institution.test(t) && !/vinculo|meus hospitais/.test(t)) return;
  if (/hospital errado|unidade errada|escolhi errado/.test(t)) return "origem_errada";
  if (/tipos|diferenca|academico e/.test(t)) return "tipos_hospital";
  if (/personalizad|hospital particular/.test(t)) return "personalizado";
  if (/selec|escolh|trocar|qual hospital|origem da ficha/.test(t) && !/filtro/.test(t)) return "selecionar_hospital";
  if ((missing.test(t) || /\bfalta (?:um |o |meu )?hospital/.test(t)) && !/ficha|pdf|envio|documento|sincron|receb|pesquisa|painel|filtro/.test(t)) return "hospital_ausente";
  if (/meus hospitais|vincul|atualiz.*hospita/.test(t) && !sync.test(t)) return "vinculo";
  if (/^(?:hospital|hospitais)$|cadastr.*hospital|criar.*hospital/.test(t)) return "ask_hospital";
}

function preAnesthetic(t: string, ctx: Context): Target | undefined {
  if (/assina|certificado|vidaas/.test(t)) return "assinar_pre";
  if (/ja (?:foi )?convert|ficha .*ja .*criada|segunda vez|duas vezes/.test(t)) return "ja_convertida";
  if (/converter|transform|virar|gera.*ficha|(?:fazer|cri|abr|come|iniciar|monta|pra uma).*?(ficha|caso)|em ficha|partir d[ae]|conversao/.test(t)) {
    if (/dados|campos|traz|aproveit/.test(t)) return "dados_pre";
    return fail.test(t) || institution.test(t) ? "converter_inst" : "converter";
  }
  if (correct.test(t) || /bloque|destravar|corrijo/.test(t)) return "bloqueio_pre";
  if (copy.test(t)) return "copiar_pre";
  if (/pendente|tentar.*novamente|sincronizar.*novo|falha.*envio/.test(t)) return "pre_pendente";
  if (/consentimento|planejamento|responsavel/.test(t)) return "pre_consentimento";
  if (/scores?|escores?/.test(t)) return "scores";
  if (/etapas?|passos|secoes/.test(t)) return "etapas_pre";
  if (/salv/.test(t) && !sync.test(t)) return "salvar_pre";
  if (institution.test(t) && /escolh|selecion|origem|para qual/.test(t)) return "origem_pre";
  if (/baix|abrir pdf|download|nao (?:abriu|abre)/.test(t)) return "abrir_pre";
  if (/envio|receb|chegou|destino|sincroniz|compartilh/.test(t)) return "pre_envio";
  if (missing.test(t) && !ctx.source && !ctx.exported && !/site|painel|web|computador|conta|export|pdf|historico|aplicativo|iphone|ipad|local|celular|hospital|institu/.test(t)) return "ask_pre_search";
  if (missing.test(t) || lookup.test(t) || /site|historico|painel|computador/.test(t)) {
    if (/aplicativo|celular|local|iphone|historico|ipad/.test(t)) return "busca_pre_local";
    if (/hospital|unidade/.test(t)) return "pre_envio";
    if (/site|painel|web|computador|conta|pdf/.test(t) || ctx.exported) return "buscar_pre";
    return ctx.source === "device" ? "busca_pre_local" : ctx.source === "hospital" ? "pre_envio" : "buscar_pre";
  }
  if (/(ja |eu )?exportei|exportada|depois de exportar/.test(t)) return "ask_after";
  if (/export|gerar.*pdf/.test(t)) return "exportar_pre";
  if (/nova|cri|inici|comec|abrir|fazer/.test(t)) return "nova_pre";
  if (ctx.last === "busca" || ctx.last === "datas" || ctx.pending === "menu_search") return "buscar_pre";
  if (ctx.last === "baixar") return "abrir_pre";
}

function editor(t: string): Topic | undefined {
  if (/scanner|escan|digitalizar|ocr\b/.test(t)) return /err|falh|leu|trocou/.test(t) ? "leitura" : "scanner";
  if (/preset|protocolo|modelo/.test(t)) {
    if (/desfazer|voltar|errad/.test(t)) return "desfazer";
    if (/sumiu|nao (?:vejo|apare|posso|consigo)|indisponivel|exclu/.test(t)) return "preset_ausente";
    if (/criar|salvar|guardar|proprio|montar/.test(t)) return "preset";
    return "protocolo";
  }
  if (/diurese|volume|acessos\b/.test(t)) return "acessos";
  if (/monitor|colunas?|parametros/.test(t)) return "monitores";
  if (/medicamento|farmaco|registrar (?:a )?dose/.test(t)) return "farmacos";
  if (/grafico|sinais vitais|sinais iniciais/.test(t)) return "sinais";
  if (/nao cabe|texto (?:grande|longo)|limite.*texto|espaco.*descricao/.test(t)) return "espaco";
  if (/descricao|narrativa/.test(t)) return "descricao";
  if (/botao destino/.test(t)) return "destino";
  if (/copiar dados|copiar identificacao|copiar cabecalho/.test(t)) return "copiar_dados";
  if (/cabecalho/.test(t)) return "cabecalho";
  if (/revisar|antes de (?:assinar|finalizar|exportar)/.test(t)) return "revisar";
  if (/\b(idade|peso)\b/.test(t)) return "idade";
  if (/meia noite|virou o dia|atravessou.*noite/.test(t)) return "virada";
  if (/termino|horario final|hora (?:de inicio|final)/.test(t)) return "horario";
  if (/campos obrigatorios|salva/.test(t) && fail.test(t)) return "salvar_off";
  if (/novo caso|nova ficha|(?:abrir|comecar|criar|inicio|iniciar|fazer) (?:uma? )?(?:caso|ficha|anestesia)/.test(t)) return "novo";
  if (/resumo do caso|editar.*andamento/.test(t)) return "resumo";
}

export function route(t: string, ctx: Context): Target | undefined {
  const { last, pending: step } = ctx;
  const chapter = last ? topics[last].chapter : 0;
  const isPre = preTerms.test(t);
  const explicitCase = /\b(ficha|caso|anestesia)\b/.test(t);
  const pre = isPre || (ctx.document === "pre" && (!explicitCase || /(?:cri|ger|inici|virar|transform|converter).*ficha/.test(t)));
  const hasIssue = fail.test(t);
  const absent = missing.test(t);
  const erase = remove.test(t);
  const hospitalMention = institution.test(t);
  const handoff = fixHandoff.test(t) || /\bqr\b/.test(t) || /preceptor|assumi.*plantao|passo o plantao|recebi.*plantao/.test(t);
  const schedules = chapter === 14 || step === "menu_shifts";
  const help = /falar com|suporte|telefone|atendente|whatsapp|atendimento humano|ajuda humana|contato|chamado|canal oficial/.test(t);
  if (/site.*aplicativo|aplicativo.*site/.test(t) && /diferenca|o que (?:faco|fica)|para que/.test(t)) return "inicio";
  if (/transferir|transfiro|passar o caso/.test(t) && /colega|anestesista/.test(t) && !handoff) return "qr";
  if (/^(?:e )?(?:se )?ja exportei$/.test(t) && !ctx.document) return "ask_export";
  if (/^enviar novamente$/.test(t)) return "novo_ciclo";
  if (/^tentar novamente$/.test(t)) return "pendente";
  if (erase && /(?:apagar|apago|excluir|excluo|deletar|remover) (?:a |minha |a minha )?conta/.test(t)) return "suporte";
  if (help && !/sem expor|paciente.*errado/.test(t)) return "suporte";
  if (/privacidade|sem expor|no chat|na conversa\b|posso informar/.test(t)) return "privacidade";
  if ((fixHandoff.test(t) || ctx.handoff && !isPre) && (correct.test(t) || copy.test(t) || /corrij|correcao/.test(t)) && !/inicio|horario|termino/.test(t)) return "corrigir_passagem";
  if (/valor (?:do|de um|do meu) plantao/.test(t) && !/edit|alter|mudar|lan[sc]|preench/.test(t)) return "repasse";
  if (/repasse|remuner|honorario|fechamento|quanto (?:vou )?(?:ganh|receb)|valor (?:do grupo|da producao)|faturamento.*(?:paga|pago|valor|producao)/.test(t)) return "repasse";
  if (handoff || (ctx.handoff && /termino|inicio|quem assume|duplicidade|quem (?:assina|envia)/.test(t))) return transfer(t);
  if (/producao/.test(t)) {
    if (/acesso|abrir painel|painel d|coordenacao|institucional|hospitalar/.test(t)) return "acesso_area";
    return schedules || shifts.test(t) || /copi|botao|resumo/.test(t) ? calendar(t) : "ask_production";
  }
  if ((shifts.test(t) && !/app store|reembolso|plano|pagamento da assinatura|ficha|documento|pre anestesica/.test(t)) || (schedules && /pago|baixa|pag[oa]|recebi|horas|repetir|equival|dia seguinte|fim de semana/.test(t))) return calendar(t);
  if (/restaur.*compra|recuper.*assinatura/.test(t)) return "restaurar_compra";
  if (/troca\w* (?:de |meu |o )?(?:iphone|celular|ipad|aparelho)|migrar|aparelho novo|novo (?:celular|iphone)/.test(t) && !/compra|assinatura/.test(t)) return "trocar_aparelho";
  if (backup.test(t) || /senha.*arquivo/.test(t) || (chapter === 13 && /senha|previa|conflito|restaur|substitu|sobrescreve/.test(t) && !/login|senha da conta|compra/.test(t))) return preserve(t);
  if (/^((como |quero |preciso )?(restauro|recuperar|restaurar|restauracao))$/.test(t)) return "ask_restore";

  const user = profile(t, ctx);
  if (user) return user;
  if (/duas versoes|substitui.*(?:original|anterior)|versao.*oficial/.test(t)) return "nova_versao";
  if (/computador|pasta|disco|maquina/.test(t) && (erase || /baixei|salvei|arquivo salvo/.test(t))) return "arquivos";
  if (/nao carregou tudo|lista.*nao carreg|so (?:aparecem|vieram|mostra|vejo).*pessoais.*institucionais|incomplet|falha parcial|parte da lista|so as pessoais|carregou (?:apenas|so)|(?:erro|falh|nao).*(?:carreg|consultar|buscar).*(?:institucion|pessoais|pre)|nao (?:foi possivel )?carreg.*(?:todas|todos)|institucionais.*nao carreg/.test(t)) return "parcial";
  if (/original.*(?:ausente|sumiu|nao esta|indisponivel|nao (?:foi |esta )?disponivel)|perdi.*pdf.*original/.test(t)) return "pdf_ausente";
  if (/visualizar pdf|so (?:visualizo|vejo o pdf)/.test(t)) return "visualizar";
  if (/tentar novamente.*enviar novamente|enviar novamente.*tentar novamente|novo ciclo/.test(t)) return "novo_ciclo";
  if (expired.test(t) && !/link/.test(t)) return hospitalMention || close.test(t) || ctx.source === "hospital" ? "renovar_pdf" : "vencido";
  if (/(?:link|botao).*expir|ate quando|quanto tempo|quantos dias|disponivel ate|validade|prazo|dura.*link|30 dias/.test(t)) return "prazo";
  if (/hospital.*(?:perde|continua|deixa de ver)|(?:remov|ocult).*painel|ocultar.*hospital/.test(t)) return pre ? "remover_pre" : "remover_painel";
  if (erase && /\bmes\b|exclusao mensal/.test(t)) return hasIssue || /autorizacao/.test(t) ? "falha_mes" : "excluir_mes";
  if (erase && !/preset|modelo|protocolo|perfil/.test(t)) {
    if (pre) return /iphone|ipad|aplicativo|celular|aparelho|local|historico/.test(t) && !/site|conta|painel/.test(t) ? "keep_pre" : "remover_pre";
    if (hospitalMention || ctx.source === "hospital") return "remover_painel";
    if (/site|painel|conta/.test(t)) return "excluir_conta";
    if (/iphone|ipad|aplicativo|celular|aparelho|local|historico/.test(t)) return "excluir_local";
    return "ask_remove";
  }
  if (/qual (?:a )?(?:data|dia)|que (?:dia|data)|data (?:certa|da busca|pesquis|procur)|data.*export/.test(t)) return "datas";
  if (/\bso (?:com |na |para |pra |a )*(?:minha |sua )?conta|somente.*conta|hospital tambem|tambem.*hospital/.test(t)) return pre ? "pre_envio" : "so_conta";
  if (/assinad[ao]/.test(t) && /chegou|enviad|recebeu|sincronizou/.test(t) && !absent) return "assinada";
  if ((absent || /mas nao (?:esta|chegou|vejo|tem)|nao recebe[ur]|ainda nada/.test(t)) &&
      (/confirmou|confirmad|sincronizad|sincronizou|sucesso/.test(t) || ctx.confirmed)) return "confirmado_falta";
  if (/(?:hospital|unidade).*recebeu/.test(t)) return pre ? "pre_envio" : "so_conta";
  if (/nao vi|sem (?:aviso|retorno)|fechei.*compartilh/.test(t) && !/senha/.test(t)) return "sem_aviso";
  if (/deslig|desativ|desabilitar/.test(t) && (sync.test(t) || chapter === 11)) return "desligar";
  if (/crm|sessao|pediu.*conta/.test(t) && (sync.test(t) || /export/.test(t))) return "erro_conta";
  if (/servidor|caiu a (?:conexao|internet)|conexao caiu|internet caiu|falha de rede/.test(t)) return "erro_rede";
  if (/pendente|interrompid/.test(t) && (sync.test(t) || chapter === 11 || step === "ask_sync")) return pre ? "pre_pendente" : "pendente";
  if (/salvar e sincronizar/.test(t)) return "institucional_pdf";
  if (sync.test(t) && /ativ|habilit|ligar|ligo|configur/.test(t)) return hospitalMention ? "compartilhar" : "ativar";
  if (/\bescores?\b|\bscores?\b/.test(t)) return "scores";
  if (pre) {
    const result = preAnesthetic(t, ctx);
    if (result) return result;
  }
  if (/filtro|filtr|separar.*pessoais/.test(t)) return "filtro";
  if (/prontuario|pelo nome|por nome/.test(t) && lookup.test(t) && !/scanner/.test(t)) return "termo";
  if (/tecnica predominante|total.*periodo|tempo de anestesia|indicador/.test(t)) return "indicadores";
  if (/baixado|baixei|download.*nao|bloqueou.*janela/.test(t)) return "baixado";
  if (/baixar|baixo|download|imprimir/.test(t)) return "baixar";
  if (copy.test(t) && hospitalMention) return "copiar_inst";
  const unit = hospital(t);
  if (unit) return unit;
  if (/face id|touch id|biometr/.test(t) && hasIssue) return "biometria";
  if (/chave/.test(t)) return "chave";
  if (/validar|autenticidade|validador|verificar.*assinatura/.test(t)) return "validar";
  if (/recort|qualidade.*imagem/.test(t)) return "recorte";
  if (/imagem|manuscrit/.test(t) && /assina/.test(t)) return /preciso|basta|substitui|ja vale|equivale|suficiente/.test(t) ? "tipo_assinatura" : /digital/.test(t) ? "assinar" : "imagem";
  if (/assinar|assinatura/.test(t) && hospitalMention) return "assinar_inst";
  if (/assinatura (?:da |do )?(?:ficha|caso|documento)|assinatura digital|assin(?:ar|o) digitalmente|assino.*ficha|assinar (?:o |a |uma )?(?:caso|ficha|documento)|assinar com/.test(t)) return "assinar";
  if (/assinatura|^assinar$/.test(t)) return "ask_sign";
  if (/^documento assinado|ficha assinada/.test(t) && !correct.test(t)) return "assinada";
  if (/depois.*exportar.*editar|nao consigo editar|bloquead|travada/.test(t) && /ficha|caso|export|assin/.test(t)) return "bloqueio_caso";
  const edit = editor(t);
  if (edit) return edit;
  if (copy.test(t) && /caso|ficha/.test(t)) return "copiar";
  if (/corrig|corrij|correcao|consert|refazer|errei|alterar.*(?:assinad|exportad)|editar.*(?:assinad|exportad)/.test(t)) {
    return /assin|export|envia|ficha|caso/.test(t) || chapter === 9 ? "corrigir" : "ask_fix";
  }
  if (/app|aplicativo|celular|iphone|ipad|historico|aparelho/.test(t) && !/site|painel|conta|dashboard/.test(t) && /ficha|caso|historico/.test(t) && (absent || lookup.test(t))) return absent ? "local_falta" : "historico";
  if (/ficha.*(?:na minha conta|apareceu.*conta)|consulta.*conta pro/.test(t) && !absent) return "busca";
  if (absent && /site|conta|web|dashboard|painel/.test(t)) return "falta";
  if (absent && /ficha|caso|documento|pdf|sumiu|nao aparece/.test(t)) return "ask_missing";
  if (/buscar por dia|intervalo|data inicial|por um dia/.test(t)) return "intervalo";
  if ((lookup.test(t) && /ficha|documento|site|historico|caso|periodo/.test(t)) || /semana|busca por periodo/.test(t)) return "busca";
  if (close.test(t)) {
    if (last === "parcial" || last === "confirmado_falta" || last === "pendente") return last;
    if (last === "vencido" || last === "renovar_pdf") return "renovar_pdf";
    return "ask_retry";
  }
  if (sync.test(t)) {
    if (/nao (?:enviei|mandei|sincronizei)|quero enviar|como (?:envi|mand|sincron)/.test(t)) return hospitalMention ? "compartilhar" : "exportar";
    if (/ja enviei|ja mandei|ja sincronizei/.test(t)) return "ask_sync";
    if (/salv|export|destin/.test(t)) return "destinos";
    return "ask_sync";
  }
  if (/export|gerar.*pdf/.test(t)) return "exportar";
  if (isPre) return "menu_pre";
  if (/^((estou )?(na )?minha )?conta( anest)?( pro)?$/.test(t)) return "menu_account";
  if (/onde.*minha conta|acessar.*crm|painel certo|dashboard tradicional/.test(t)) return "areas";
  if (/^perfil$|meu perfil|(?:acess|abrir|encontr|vejo|onde).*perfil|dados profissionais/.test(t)) return "perfil";
  if (/^(a |as )?fichas?$/.test(t)) return "menu_case";
}
