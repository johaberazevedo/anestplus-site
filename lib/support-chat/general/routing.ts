import { exactTopic, isTopic, similarTopic } from "./catalog";
import type { Destination, GeneralContext } from "./dialogue";
import type { Topic } from "./knowledge";
import { accessRequest, coveredRequest, incident, priority, type Boundary } from "./protection";

export type Decision = Destination | Boundary;

const missing = /nao (?:\w+ )?(?:aparec|encontr|acho|achei|vejo|cheg|esta|mostra|consta|localiz|veio|foi|encontro)|sumiu|sumiram|desaparec|ausente|faltou|falta uma|perdi|minha ficha cade|cade (?:a |minha )?ficha/;
const failed = /erro|falh|(?:nao|nunca) (?:(?:esta|ta) )?(?:consigo|funcion|foi possivel|deu|abre|abriu|sai|aparec|vai|imprim|baix|copi|esta)|nada|trav|bloquead|problema|recusad|parou de funcionar/;
const confirmed = /\bsucesso\b|confirmou|ficha sincronizada\b|ja (?:foi )?sincronizad|ja sincronizou|sincronizou e|vi a confirmacao|envio confirmado|deu certo/;
const uncertain = /nao (?:vi|aparec|recebi|tive|teve|tem|sei|mostrou|veio).*(?:aviso|confirma|mensagem|retorno|sincronizou|se foi|sucesso)|sem (?:aviso|confirmacao|retorno)|nem sucesso/;
const printIssue = /imprim|impress/;
const proMention = /\b(?:(?:no|pelo|anest|app|aplicativo|conta|painel|dashboard|do|ao|meu|da|a|versao|site) pro|conta pessoal|pro$|pro (?:sincronizou|institucional|pessoal))\b/;
const download = /baix[aoe]|download|(?:peg|obte|salv)\w* (?:o |um )?pdf/;
const crossedDay = /meia noite|madrugada|vir(?:ou|ada|ar|ei) (?:do |o |a )?(?:dia|noite)|ontem.*(?:termin|acab).*hoje|dia seguinte/;
const period = /\b(?:intervalo|periodo|mes inteiro|do mes|semana|varios dias)\b/;
const lookup = /\b(?:busc|pesquis|consult|procur|filtr|list|pux|ach|localiz|encontr)\w*\b/;
const role = /\bresidentes?\b/;

export function facts(t: string, ctx: GeneralContext): GeneralContext {
  const hospital = t.match(/\b(?:hgvc|afranio)\b/g)?.at(-1) ?? ctx.hospital;
  const device = t.match(/\b(?:ipad|iphone|computador|celular)\b/g)?.at(-1) ?? ctx.device;
  const resident = !/\b(?:nao sou (?:mais )?residente|sou (?:o |a )?(?:preceptor|preceptora|anestesiologista|anestesista))\b/.test(t)
    && (ctx.resident || /\b(?:sou|como|sendo|estou no|to no) (?:um |uma )?residente\b|^residente\b/.test(t));
  return {
    ...(hospital === "afranio" || hospital === "hgvc" ? { hospital } : {}),
    ...(device === "iphone" || device === "ipad" || device === "computador" ? { device } : device === "celular" ? { device: "iphone" } : {}),
    ...(resident && { resident: true }),
  };
}

function transfer(t: string, ctx: GeneralContext): Topic | undefined {
  if (/preceptor/.test(t) && /outro (?:ipad|aparelho)|aparelhos diferentes|(?:passar|transferir|enviar).*(?:pro|para o) (?:ipad|aparelho) do/.test(t)) return "completo";
  if (/preceptor/.test(t) && /ipad|mesmo aparelho|mesmo dispositivo/.test(t)) return "preceptor_ipad";
  if (/qr/.test(t) && /invalido|camera|nao (?:abre|le|consigo)|falh/.test(t)) return "camera";
  if (/qr/.test(t) && /assinatura|sem assinar/.test(t)) return "assinatura_qr";
  if (/caso completo|(?:entregar|passar|transferir|qr).*preceptor|qual qr .*residente/.test(t)) return "completo";
  if (ctx.resident && /qr|entregar|transferir/.test(t) && /outro (?:aparelho|dispositivo|celular|ipad|iphone)|aparelhos diferentes/.test(t)) return "completo";
  if ((role.test(t) && !/nao sou (?:mais )?residente/.test(t) && !/sou (?:o |a )?preceptor/.test(t)) ||
    (ctx.resident && /assinar|assinatura|exportar|enviar|envio|confirmar|mandar|subir/.test(t))) return "residente";
  const handoff = /passagem|plantao|assum[iou]|(?:passo|passei|passar|recebi|continuar) o caso|(?:dois|2) (?:anestes|profissionais)|deixei .*com outr|outro anestesista.*export/.test(t);
  const previous = ctx.last?.startsWith("passagem") &&
    (/^(?:e |mas |eu |quem |o |a |se )*(?:inicio|termino|fim|horario|assume|passa|sai|recebe|os dois|virou|depois|qual dia|quando)/.test(t) ||
      /\b(?:vou sair|vai sair|passo|saio|deixo|duplic\w*|os dois|ambos)\b/.test(t) || crossedDay.test(t));
  if (handoff || previous) {
    if (/qual dia|que dia|qual data/.test(t) && /busc|procur|consult/.test(t) && !/assum|recebi|passagem/.test(t)) return "data";
    if (/duplic|duas fichas|dois envios|agrupad|(?:so|apenas) vejo|vejo (?:so|apenas)|painel|dashboard/.test(t)) return "passagem_painel";
    if (/os dois|ambos/.test(t)) return /assina|export|envi/.test(t) ? "passagem" : "passagem_painel";
    if (crossedDay.test(t)) return "passagem_virada";
    if (/assum|receb|entrei|cheguei|original|automatico|mudo o inicio|quem continua/.test(t)) return "passagem_entrada";
    if (/passo|passei|vou passar|quem (?:sai|passa)|(?:vai|vou) sair|saio|saindo|minha saida|hora de passar|deixei|descrev|deixo|em branco/.test(t)) return "passagem_saida";
    if (previous && (ctx.last === "passagem_saida" || ctx.last === "passagem_entrada")) return ctx.last;
    return "passagem";
  }
  if (/\bqr\b/.test(t)) return /ler|leio|receb|escane|import/.test(t) ? "receber" : "qr";
}

function proRoute(t: string): Topic {
  if (/email|link/.test(t) && /nao|falt|recup/.test(t)) return "pro_email";
  if (/senha|entra|entro|login|acess|criar conta|recuperar/.test(t)) return "pro_entrada";
  if (download.test(t) || /prazo|disponivel ate|quanto tempo|quantos dias|ate quando|venc|expira|validade/.test(t)) return "pro_download";
  if (/deslig|desativ|desabilit/.test(t)) return "pro_toggle";
  if (/meus hospitais|vincul|atualizar hospitais|mudar hospital|selecionar hospital|lista de hospitais/.test(t)) return "pro_hospitais";
  if (/hospital|unidade|compartilh/.test(t) && /sincroniz|cheg|receb|tambem|confirm|quer dizer|destino|nao aparece/.test(t)) return "pro_destino";
  if (/institucional|salvar e sincronizar/.test(t)) return "pro_envio";
  if (/filtro|origem|so (?:vejo|aparec)/.test(t)) return "pro_filtros";
  if (missing.test(t)) return "pro_falta";
  if (/sincroniz|envi|export/.test(t)) return "pro_sync";
  if (lookup.test(t) || period.test(t) || /fichas|ver casos|vejo (?:os |meus )?casos/.test(t)) return "pro_busca";
  return "pro";
}

function syncError(t: string): Destination | undefined {
  if (/servidor.*(?:demor|tempo demais|muito tempo)|tempo (?:esgotado|limite)|timeout/.test(t)) return "tempo";
  if (/sem (?:conexao com a )?internet|offline|falta de internet/.test(t)) return "internet";
  if (/servidor/.test(t) && /conexao|erro|comunicacao|falh/.test(t)) return "conexao";
  if (/upload|preparar (?:o )?envio/.test(t)) return "preparar";
  if (/configur|ausente|nao sincroniz|selecione|faltou|nao cadastr/.test(t) ||
      (/export|envio|sincroniz/.test(t) && /pedindo|pede|necessario|obrigatori/.test(t))) {
    if (/\bcrm\b/.test(t)) return "sem_crm";
    if (/\bnome\b/.test(t)) return "sem_nome";
    if (/hospital/.test(t)) return "sem_hospital";
  }
  if (/exportado mas nao sincronizado|erro (?:no|de) envio|(?:falha|erro) (?:de|ao|na) sincroniza|falhou .*exportar/.test(t)) return "falha";
  if (/nao foi (?:sincronizad|pro hospital|para o hospital)|nao (?:enviou|mandou|subiu) (?:pro|para o) (?:hospital|painel|dashboard|site)\b/.test(t) && !uncertain.test(t)) return "sincronizacao";
}

// Uma frase curta só completa a etapa correspondente. Uma pergunta nova segue
// para o roteamento normal, inclusive durante a verificação de um envio.
function continuation(t: string, ctx: GeneralContext): Destination | undefined {
  const { pending, last } = ctx;
  const no = /^(?:(?:ainda|aqui) )?nao(?: (?:aparec\w*|vejo|esta|vi|veio|tem|achei|encontrei|mostrou|chegou|foi|consigo)(?: nada| na lista| aqui| mais)?)?$/.test(t);
  const yes = /^(?:sim|(?:agora |ja )?(?:aparec[eu]+|vejo|tem|esta na lista|vi|encontrei|achei))$/.test(t);
  const unsure = /^(?:eu )?(?:nao sei|talvez|nao lembro|onde (?:olho|vejo)|como vejo|nao tenho certeza)$/.test(t);
  if (ctx.resident && /ja (?:tiver |ter |tinha |teria )?(?:enviado|mandado|exportado)|ja foi enviada|ja foi pro hospital/.test(t)) return "residente_envio";
  if ((last === "completo" || last === "qr" || last === "residente") &&
    /como (?:ele |ela |o preceptor )?recebe|(?:ler|leio|escanear|le) (?:esse |o )?(?:codigo|qr)/.test(t) && !failed.test(t)) return "receber";
  if (last === "preceptor_ipad" && /nao (?:tem|aparece|acha|encontra).*perfil/.test(t)) return "trocar_usuario";
  if (last?.startsWith("passagem")) {
    if (/^(?:e )?(?:o outro|quem (?:fica|assume|entra|recebe)|o segundo)$/.test(t)) return "passagem_entrada";
    if (/^(?:e )?(?:quem (?:sai|passa)|o primeiro)$/.test(t)) return "passagem_saida";
    if (/^(?:e )?(?:onde (?:registro|anoto|coloco|escrevo) isso|o (?:fim|horario de termino|inicio|termino)|qual (?:hora|horario))$/.test(t)) return last;
  }
  if (last && ["corrigir", "copiar_caso", "bloqueada", "alterou_chave", "reenvio"].includes(last)) {
    if (/^(?:e |mas |eu |ainda |ja |nao )*(?:assinei|exportei|enviei|assinei e enviei|esta assinada|esta bloqueada)$/.test(t)) return "corrigir";
    if (/\b(?:troquei|corrigi|mudei|alterei) (?:o |a )?(?:nome|prontuario|registro|data)\b|ficou em duas linhas/.test(t)) return "alterou_chave";
    if (/^qual (?:delas )?(?:vale|e a oficial|fica valendo)$/.test(t)) return "principal";
  }
  if (last && ["buscar", "atualizar", "hospital", "crm", "data"].includes(last) &&
    /^(?:ainda |ja |busquei |e |mas )*nao (?:apareceu|aparece|encontrei|achei)(?: nada)?$/.test(t)) return "falta";
  if (last === "outra_area") {
    if (/^(?:aqui|aqui mesmo|n?este painel|(?:aqui |aqui mesmo )?(?:no )?(?:dashboard|painel|site|hospital))$/.test(t)) return "falta";
    if (/^(?:no |na |meu |no meu )*(?:aparelho|app|celular|iphone|ipad|historico)$/.test(t)) return "local_falta";
    if (/^(?:na |no |minha )*(?:conta pro|pro|conta pessoal)$/.test(t)) return "pro_falta";
    if (/^(?:na )?producao$/.test(t)) return "producao";
  }
  if (last === "falta") {
    if (/ontem.*hoje|hoje.*ontem/.test(t)) return "data";
    if (/^(?:so |apenas |faltou |falta |faltou so )*(?:uma|um)(?: caso| ficha)?$/.test(t)) return "uma";
    if (/^(?:veio |a lista |ficou |tudo |lista )*(?:vazia|vazio|nenhuma|nada|zerada)$/.test(t)) return "vazia";
    if (/^(?:apareceu |deu |um )*erro$/.test(t)) return "erro_buscar";
    if (/^ainda nao|nao busquei/.test(t)) return "buscar";
  }
  if (pending === "unidade") {
    if (/^(?:no |o )?(?:filtro|site|dashboard|painel)$/.test(t)) return "hospital";
    if (/^(?:no |o )?(?:app|aparelho|aplicativo|ipad|iphone)$/.test(t)) return "hospital_app";
    if (/^(?:eu |ja )*(?:enviei|foi|envio|mandei|exportei)$/.test(t)) return "hospital_errado";
  }
  if (pending === "exclusao" && /^(?:no |do )?(?:app|aparelho|aplicativo|ipad|iphone)$/.test(t)) return "excluir_local";
  if (last === "assinatura_qual" && /^(?:eu |ja )*(?:conferi|verifiquei|revisei) (?:o |meu )?perfil$/.test(t)) return "assinar";
  if (last === "rede" && (no || unsure)) return "sem_aviso";
  if (pending === "sincronizacao" || pending === "aviso") {
    if (/^(?:exportei mas |o pdf foi exportado mas )?(?:nao sincronizou|nao deu certo|falhou|deu falha|nao sincronizado)$/.test(t)) return "falha";
    if (/^(?:eu )?(?:tava |estava |estou |to )?(?:na |a )?(?:rede principal(?: do hospital)?|rede|wifi|internet|hgvc|afranio|ja exportei|exportei|ja enviei|hospital)$/.test(t)) return "aviso";
    if (/nao exportei|antes de exportar/.test(t)) return "exportar";
    if (no || unsure || uncertain.test(t)) return "sem_aviso";
    if (/^(?:so vi |minha |a |na |com )*(?:conta|conta pro|conta e hospital)$/.test(t)) return "pro_destino";
    if (/^(?:sucesso|deu certo|deu sucesso|sincronizou|sucesso no hospital|confirmou)$/.test(t)) return "confirmacao";
    if (/^(?:deu |apareceu )?(?:erro|falha|nao sincronizou)$/.test(t)) return "falha";
    if (yes) return "aviso";
  }
  if (pending === "falha") {
    if (/^(?:o )?crm$/.test(t)) return "sem_crm";
    if (/^nome$/.test(t)) return "sem_nome";
    if (/^hospital$/.test(t)) return "sem_hospital";
    if (/^internet$/.test(t)) return "internet";
    if (/^(conexao|servidor)$/.test(t)) return "conexao";
    if (unsure) return "incerto";
  }
  if (pending === "impressao" || pending === "visibilidade" || last === "impressora" || last === "imprimir" || last === "imprimir_pc") {
    if (/^(?:agora )?aparec\w* (?:mas|e) nao (?:sai|imprim)/.test(t)) return "fila";
    if (/^nao (?:ta|esta|aparece|apareceu) na lista(?: nao)?$/.test(t)) return "impressora";
    if (/^(?:eu )?(?:uso |estou |to |tava )?(?:o |no |pelo )?(?:iphone|ipad|celular)(?: la)?(?: (?:do|no) (?:hospital|hgvc|afranio))?$/.test(t)) return "visibilidade";
    if (/^(?:na |no )?(?:unidade|hospital)(?: de)? [a-z]+$/.test(t)) return "visibilidade";
    if (no) return "impressora";
    if (unsure) return "visibilidade";
    if (yes) return "fila";
    if (/^(?:no |na |pelo |pelo meu |do |e |nao |agora |hgvc |afranio |em )*(?:computador|dashboard|site)$/.test(t)) return "imprimir_pc";
    if (/^(?:no |na |pelo |e |agora |hgvc |afranio |em )*(?:iphone|ipad|celular|hgvc|afranio)$/.test(t)) return "visibilidade";
  }
  if (last === "baixar" || last === "anterior" || last === "pdf_falha") {
    if (no || /^(?:(?:cliquei|apertei|toquei) (?:mas |e )?)?nao (?:abriu|acontece|aconteceu|baixou)(?: nada)?$/.test(t)) return "nao_abriu";
    if (/^(?:deu |apareceu )?erro$/.test(t)) return "erro_pdf";
    if (/^e (?:a |o )?(?:anterior|antiga|primeir[ao])$/.test(t)) return "anterior";
  }
  if (last === "copiar" && (no || /^(?:deu erro|nao copiou|falhou|nao funcionou)$/.test(t))) return "copiar_erro";
  if (last === "confirmacao" && (no || unsure)) return "sem_aviso";
  if (last === "confirmou_falta" && (no || /ja (?:olhei|conferi|verifiquei|fiz tudo)|continu[oa] (?:ausente|sem aparecer|sem achar|faltando)|reenv|repetir (?:a exportacao|o envio)|(?:mandar|exportar|enviar) (?:novamente|outra vez|de novo)/.test(t))) return "confirmou_falta";
  if (last === "confirmacao" && /nao .*painel|nao .*dashboard|nao acho a ficha/.test(t)) return "confirmou_falta";
  if (last && ["uma", "vazia", "falta", "sem_aviso", "incerto", "data"].includes(last) &&
    /^(?:sim |ja )?(?:sincronizou|confirmou|apareceu sucesso|deu sucesso|tinha dado sucesso|sincronizei|ficha sincronizada com sucesso)(?: sim)?$/.test(t)) return "confirmou_falta";
  if ((last === "residente" || ctx.resident) && /^(?:e |no |pelo |mesmo )*ipad$/.test(t)) return "preceptor_ipad";
  if ((last === "residente" || ctx.resident) && /^(?:qual |e |o |por )*qr$/.test(t)) return "completo";
  if (last && ["assinar", "assinar_ipad", "assinar_iphone", "backup", "backup_iphone", "backup_ipad"].includes(last) &&
    /^(?:e |no |agora |pelo )*(?:ipad|iphone|celular)$/.test(t)) {
    if (last.startsWith("backup")) return t.includes("ipad") ? "backup_ipad" : "backup_iphone";
    return t.includes("ipad") ? "assinar_ipad" : "assinar_iphone";
  }
}

function dashboard(t: string, ctx: GeneralContext): Destination | undefined {
  const absent = missing.test(t) || /onde (?:foi parar|esta a minha|ta minha)|sem sucesso|nada del[ae]|(?:dashboard|site|painel) (?:ainda )?nada/.test(t);
  const wrong = failed.test(t);
  const panel = /\b(?:painel|dashboard|site)\b/.test(t);
  const search = lookup.test(t) || /\b(?:vejo|ver|mostra|pegar)\b/.test(t);
  if (/fichas sincronizadas/.test(t) && /para que|pra que|fazer|serve|funciona/.test(t)) return "inicio";
  if (/encerr\w*|termin\w*|fech\w*|sair/.test(t) && /sessao/.test(t) && !/expir|sozinh|volt/.test(t)) return "sair";
  if (/salv(?:ar|ei|a)\b/.test(t) && /automatic|sozinh|tambem|basta|suficiente/.test(t) && (panel || /sub|sob|envi|sincroniz/.test(t))) return "local_web";
  if (/historico/.test(t) && absent && !/backup/.test(t)) return "local_falta";
  if (/tabela|colunas?|data da ficha/.test(t) && /enviado em|data (?:do|de) envio/.test(t)) return "colunas";
  if (/^(?:como (?:funciona|usar) |o que e )?(?:o )?anest$/.test(t)) return "inicio";
  if (/^(?:hospital errado|unidade errada|errei (?:o hospital|a unidade))$/.test(t)) return "unidade";
  if (/^(?:como |quero |posso )?(?:apagar|excluir|remover) (?:a |uma |minha )?ficha$/.test(t)) return "exclusao";
  if (/^(?:como )?copiar (?:a |as )?linhas?$/.test(t)) return "copiar_tipo";
  if (/^(?:como |onde )?(?:posso )?(?:ver|vejo|listar) (?:as |minhas )?fichas(?: do hospital| no painel)?$/.test(t)) return "buscar";
  if (/\btrust layer\b/.test(t)) return "validar";
  if (/chd\b|hemorragia digestiva/.test(t)) return "chd";
  if (/\bproducao\b/.test(t)) {
    if (/retir|remov|exclu/.test(t)) return "retirada";
    if (/diferenc|disting|qual (?:a )?tela/.test(t) && /tela|area/.test(t) && /consulta|dashboard|anestesista/.test(t)) return "areas";
    if (/dashboard/.test(t) && period.test(t) && search && /fichas|casos/.test(t)) return "periodo";
    if (/quant|numero|total|diverg|mais fichas|nao bate/.test(t)) return "producao_diferenca";
    return "producao";
  }
  if (/pediu|pediram|solicitou|solicitaram/.test(t) && /reenv|export|envi|mandar/.test(t)) return "reenvio_pedido";
  if (/mesm[oa] (?:ficha|caso|registro)|primeiro envio/.test(t) && /de novo|outra vez|novamente|reenviei/.test(t)) return "reenvio";
  if (/mesm[oa] (?:nome|registro|prontuario|data|identificacao)/.test(t) && /qual .*vale|qual vale|oficial|destaque/.test(t)) return "principal";
  if (/cadastro|corrig|correcao|retific|alterei|ajustei|consertei|mudei|troquei/.test(t) && /prontuario|nome|data|registro/.test(t) &&
    /avis|duas|linha|duplic|separ|export|envio|enviei|outra versao/.test(t) && !/mud.*lista/.test(t)) return "alterou_chave";
  if (/qual (?:.* )?(?:vale|oficial|versao usar|versao certa|principal)|destaque|fica valendo|qual (?:delas )?considerar/.test(t) && /correcao|corrig|versao|enviei|envio|oficial|ficha/.test(t)) return "principal";
  if (/edit|alterar/.test(t) && /assinad|export|envio|pdf/.test(t) && /por que|motivo/.test(t) &&
    /bloque|nao (?:me )?(?:deixa|consigo|posso|permite)/.test(t)) return "bloqueada";
  if (/corrig|retific|consert|editar|alterar|errei|errou/.test(t) && /assinad|assinei|enviei|enviad|export|sincroniz|ja mandei|bloquead|depois de assinar|(?:depois da|apos a) assinatura/.test(t) &&
    !/nao (?:assinei|exportei|enviei)|antes de assinar/.test(t)) return "corrigir";
  if (/mud|alter|troqu|selecionei|escolhi|marquei/.test(t) && /lista|igual|mesm|anterior|antig|de antes|nao (?:mud|atualiz)|continu|ainda|seguem/.test(t)) return "atualizar";
  if (/\b(?:copi\w*|colagem|colar)\b/.test(t) && /prontuario|numero|icone|registro|copiar dados/.test(t)) {
    if (/copiar dados|dados do prontuario/.test(t)) return "copia_cabecalho";
    if (wrong || /nao mudou|nao colou/.test(t)) return "copiar_erro";
    return /linha toda|inteira|tambem|inclui|vai junto|alem (?:do|de)/.test(t) ? "copiar_tipo" : "copiar";
  }
  if (/link|endereco/.test(t) && /expir|venc|prazo|dura|validade|segundo|quanto tempo|ate quando/.test(t)) return "link";
  if (/marcador/.test(t)) return "marcador";
  if (/valida(?:d|r|cao)|verific|checar|integridade|autenticidade|assinado mesmo|adulterado/.test(t) && /pdf|assinatura|validador|validacao/.test(t)) return wrong || /resultado|conclu/.test(t) ? "verificacao" : "validar";
  if (printIssue.test(t) && !/como (?:baixar|fazer download)/.test(t)) {
    if (/internet|rede|wifi|nao sincroniz/.test(t)) return "rede";
    if (/nao (?:sai|imprime papel)|fila|sem papel|nao (?:saiu|imprimiu) nada/.test(t)) return "fila";
    if (/impressora/.test(t) && (absent || /nem aparece|invisivel|nao localiz|nenhuma|lista vazia/.test(t))) return "impressora";
    if (/computador|dashboard|site|navegador|pelo painel/.test(t)) return "imprimir_pc";
    if (/iphone|ipad|celular/.test(t)) return wrong ? "visibilidade" : "imprimir";
    return "impressao";
  }
  if (/sai d[oa]|sair|encerrei|expir|acabou o prazo|prazo (?:acabou|venceu)/.test(t) && /computador|salv|baixei|downloads|copias/.test(t)) return "copias";
  if (/nao (?:consigo )?(?:abr|leio)|corrompid/.test(t) && /baixei|ja baix|esta aqui|ta aqui|leitor|baixado|arquivo veio/.test(t)) return "pdf_abrir";
  if (download.test(t) || /(?:quero|preciso d[oae]) (?:o )?pdf|gerar (?:o )?link/.test(t)) {
    if (/erro|falh/.test(t)) return "erro_pdf";
    if (wrong || /nao (?:acontece|aconteceu|rolou|iniciou|abriu|abro|carrega)/.test(t)) return "nao_abriu";
    if (/anterior|antig|primeir[ao]|penultim|velh|(?:versao|pdf|veio) (?:de )?antes|antes da correcao/.test(t)) return "anterior";
    return "baixar";
  }
  if (/pdf/.test(t) && /em branco/.test(t)) return "pdf_abrir";
  if (/pdf/.test(t) && /problema|nao (?:(?:ta|esta) )?funciona|nao abre|deu ruim|invalido/.test(t)) return "pdf_falha";
  if (/prazo|quanto tempo|quantos dias|ate quando|30 dias/.test(t) && /fich|painel|documento|disponiv|guard|site/.test(t)) return "prazo";
  if (/buscar|busca\b/.test(t) && /desativ|cinza|apagad|inativ|nao (?:libera|habilita|consigo (?:clicar|apertar|pressionar))|(?:nem|nao) deixa .*?(?:apertar|clicar|pressionar)|bloquead|desabilit/.test(t)) return "buscar_off";
  if (/buscando|(?:busca|consulta).*(?:trav|demora|nao (?:termin|acaba)|rodando|carregando)/.test(t)) return "buscando";
  if (/erro.*(?:list|busc|consulta)|(?:busca|consulta).*erro|falha na consulta/.test(t)) return "erro_buscar";
  // O resultado da sincronização define a próxima ação antes das dicas de consulta.
  if (uncertain.test(t)) return "sem_aviso";
  if ((confirmed.test(t) || /ja confirmei/.test(t)) && !/(?:sem|nao deu|nao apareceu) sucesso|nao confirmou/.test(t) &&
    (absent || /ainda falta|ja conferi|falta no (?:painel|dashboard)/.test(t))) return "confirmou_falta";
  if (/nenhuma ficha encontrada|lista (?:veio )?vazia|sem resultados?|zero resultados|nenhum resultado/.test(t)) return "vazia";
  if (/sem (?:botao|contador)|nao (?:vejo|aparece|tem) (?:o )?(?:botao|contador)/.test(t) && /vers/.test(t)) return "sem_versoes";
  if (/versoes extras|casos unicos|arquivos encontrados|totais/.test(t)) return /abrir|expandir|recolher/.test(t) ? "contagem" : "totais";
  if (/duas (?:cirurgias|anestesias)|dois procedimentos/.test(t)) return "mesmo_dia";
  if (/ficha repetida|duas fichas|duas linhas|duplicou|duplicad|duplicidade/.test(t)) return "duas_linhas";
  if (/ver|vejo|mostrar|abrir|achei|onde|consultar|expandir|comparar|listar/.test(t) && /versoes|versao (?:antiga|anterior)|corrigida.*primeira/.test(t) && !absent) return "versoes";
  if (/agrupa|mesma linha/.test(t)) return "agrupar";
  if (/casos|fichas/.test(t) && /(?:so|apenas) \w+ (?:aparec|vieram|constam)|faltou (?:o |a )?(?:primeir|segund|terceir|ultim)/.test(t)) return "uma";
  if (/so uma|(?:so |apenas )nao (?:veio|apareceu|encontrei) (?:um|uma)\b|faltou (?:um|uma)|outras (?:estao|aparec)/.test(t)) return "uma";
  if (crossedDay.test(t)) return "virada";
  if (/ontem.*hoje|hoje.*ontem|(?:qual|que) (?:data|dia)|data (?:uso|coloco|da cirurgia)|(?:dia|segunda|terca|quarta|quinta|sexta).*?(?:subi|enviei|exportei)/.test(t)) return "data";
  if (period.test(t) && (search || /tud|inteir|de uma vez/.test(t))) return "periodo";
  if (lookup.test(t) && /nome|prontuario/.test(t)) return "nome";
  if (/^(?:sem|falta) crm$/.test(t)) return "sem_crm";
  if (/\bcrm\b/.test(t) && /uf|estado|ponto|zero|espaco|formato|pontuacao/.test(t)) return "crm_formato";
  if (/\bcrm\b/.test(t) && /digitar|qual|inform|coloc|de quem/.test(t)) return "crm";
  if (/historico/.test(t) && /guardar|preservar|proteger|sincroniz/.test(t) && !/backup/.test(t)) return "backup";
  if (/historico|no app\b|no aplicativo|no celular|no aparelho|no ipad|no iphone/.test(t) && !/painel|dashboard|site|hospital|backup/.test(t)) {
    if (absent && /ficha|caso|historico/.test(t)) return "local_falta";
    if (/historico|fichas? salvas?|(?:abrir|buscar|procurar|localizar|encontrar).*(?:registro|ficha|no app|no aparelho|no aplicativo)/.test(t)) return "historico";
  }
  if (absent && /ficha|caso|painel|dashboard|sumiu|site|paciente/.test(t)) {
    if (/antiga|mes passado|meses atras/.test(t)) return "ficha_antiga";
    if (/todas|todos/.test(t)) return "todas";
    return /painel|dashboard|site|busquei|consulta/.test(t) ? "falta" : "outra_area";
  }
  if (/senha/.test(t) && /dashboard|painel hospitalar|institucional|login do hospital/.test(t)) return "acesso";
  if (/entra|login|acesso|acessar|entro|logar|logou/.test(t) && !/app\b|ipad|iphone|perfil/.test(t)) {
    if (/volt|sessao|expir|deslog/.test(t)) return "sessao";
    return wrong || /negado|nao (?:tenho|entr)|nao .*deix|bloque|libera|recus/.test(t) ? "acesso" : "entrar";
  }
  if (/^(?:dashboard|painel|painel hospitalar|fichas)$/.test(t)) return "inicio";
  if (/^(?:(?:e|agora|nao|no|do|para|pelo) )*(?:hgvc|afranio)$/.test(t)) return ctx.last === "hospital_app" ? "hospital_app" : "hospital";
  if (/hospital|unidade|hgvc|afranio/.test(t) && /mud|troca|selecion|escolh/.test(t) && !/de usuario|de perfil/.test(t)) return /app|aplicativo|ipad|iphone/.test(t) ? "hospital_app" : "hospital";
  if (/^(?:buscar|busca|consultar)$/.test(t) || (lookup.test(t) && /fichas?|meus casos|painel|dashboard/.test(t)) ||
    (panel && search && /fichas?|casos/.test(t))) return "buscar";
}

function application(t: string): Destination | undefined {
  if (/\bpin\b/.test(t) && /esquec|perdi|bloque|nao lembro|outr|emprest/.test(t)) return "pin";
  if (/backup|copia de seguranca/.test(t)) {
    if (/senha|proteg/.test(t)) return "backup_arquivo";
    if (/erro|incompativ|recus|nao aceita|nao (?:consigo )?(?:restaura|importa)|falh/.test(t)) return "backup_erro";
    if (/restaur|import|recuper|de volta/.test(t)) return "restaurar";
    if (/ipad/.test(t)) return "backup_ipad";
    if (/iphone|celular/.test(t)) return "backup_iphone";
    return "backup";
  }
  if (/trocar|mudar|novo/.test(t) && /aparelho|celular|iphone novo/.test(t)) return "troca";
  if (/horarios?|inicio/.test(t) && /termino|fim|hora final/.test(t)) return "horarios";
  if (/salvar/.test(t) && /bloque|nao (?:libera|consigo|salva)|cinza|desativ|desabilit/.test(t)) return "salvar_off";
  if (/gps|localizacao|estar no hospital/.test(t)) return "localizacao";
  if (/travou|fechou sozinho|congelou/.test(t)) return "travou";
  if (/trocar? (?:de )?(?:usuario|perfil|profissional)|mud\w* de (?:usuario|perfil)/.test(t)) return "trocar_usuario";
  if (/perfil/.test(t) && /ativ[oa]|selecionad|em uso|logad|onde (?:fica|vejo)/.test(t)) return "perfil";
  if (/sessao|inativ|parado/.test(t) && /bloque|trav|tempo limite/.test(t)) return "bloqueio";
  if (/apag|exclu|remov/.test(t) && /historico|\bmes\b|no app\b|no aplicativo|no aparelho/.test(t)) return "excluir_local";
  if (/\bidade\b/.test(t) && /app|ficha|caso|escrev|inser|preench|digit|aceita/.test(t) && !/corrig|errei|editar/.test(t)) return "idade";
  if (/cabecalho/.test(t) && /arrum|edit|ajust|mud|alter|corrig/.test(t)) return "cabecalho";
  if (/desfazer|desfaco|reverter/.test(t) && /preset|modelo|protocolo|apliqu/.test(t)) return "desfazer";
  if (/preset|modelo/.test(t) && /cri[ao]|guard|salv|meu|montar/.test(t)) return "preset";
  if (/protocolo|preset/.test(t)) return "protocolo";
  if (/novo caso|nova ficha|(?:comec|cri|inici)\w* (?:um |uma )?(?:caso|ficha)/.test(t)) return "novo";
  if (/destino/.test(t) && /descricao|transferencia/.test(t)) return "destino";
  if (/revis|confer/.test(t) && /resumo|antes de (?:finalizar|assinar|exportar)/.test(t)) return "revisar";
  if (/compartilh/.test(t)) return /cancel|fech/.test(t) ? "fechar" : "gerou";
  if (/duplic|copi/.test(t) && /caso|ficha/.test(t) && /editavel|sem assinatura|sem a assinatura|copiar caso|duplicar|duplico/.test(t)) return "copiar_caso";
  if (/assinatura/.test(t) && /imagem|visual|desenho/.test(t) && /digital|equivale|significa/.test(t)) return "visual";
  if (/assinatura/.test(t) && /perfil/.test(t) && /ficha|documento/.test(t) && /\bou\b/.test(t)) return "assinatura_qual";
  if (/assinatura.*(?:cadastr|perfil|imagem)|cadastr.*assinatura/.test(t)) return "cadastrar_assinatura";
  if (/face id|touch id|biometr/.test(t) && failed.test(t)) return "biometria";
  if (/assinei|assinad|assinar/.test(t) && /ja .*(?:envi|foi|cheg|mand|sincroniz)|automatic/.test(t)) return "assinado_local";
  if (/assinatura|assinar|assino/.test(t)) {
    if (/ipad|pin/.test(t)) return "assinar_ipad";
    if (/iphone|celular|face id|touch id/.test(t)) return "assinar_iphone";
    return /ficha|assinar|assino|documento/.test(t) ? "assinar" : "assinatura_qual";
  }
  if (/conferir|confirmar|como (?:vejo|saber|sei)|onde vejo|confirmou|confirmacao|sucesso/.test(t) && /envio|sincroniz|chegou/.test(t)) return "confirmacao";
  if (/reenv|(?:enviar|mandar|exportar).*?(?:de novo|outra vez)|repetir o envio/.test(t)) return "incerto";
  if (/sincroniza|sincronizou|sincronizei|^envio$/.test(t)) return "sincronizacao";
  if (/(?:mandar|mando|subir|enviar|exportar|envio|exporto).*(?:ficha|caso|hospital|dashboard|pdf)|^exportar$/.test(t)) return "exportar";
  if (/medicamento|farmaco|droga|(?:registro|registrar|anotar|preencher|editar|alterar|inserir) .*dose/.test(t)) return "farmacos";
  if (/monitores|grade de parametros/.test(t)) return "monitores";
  if (/grafico|sinais vitais/.test(t)) return "sinais";
  if (/descricao/.test(t)) return /nao cabe|espaco|grande/.test(t) ? "espaco" : "descricao";
  if (isTopic(t)) return t;
  if (/corrigir|corrijo|editar (?:a |minha )?ficha|errei/.test(t)) return "corrigir";
}

export function route(text: string, ctx: GeneralContext): Decision | undefined {
  const risk = incident(text, ctx);
  if (risk) return risk;
  if (accessRequest(text, ctx)) return "reserved";
  const explicitPro = proMention.test(text);
  const previousPro = !!ctx.last && /^pro(?:_|$)|^pre(?:_sync)?$/.test(ctx.last)
    && !/hospitalar|dashboard|aqui no painel|institucional padrao|no ipad|novo assunto|no app institucional|no site do hospital|no hgvc|no afranio/.test(text)
    && !/imprim|impress|passagem|plantao|residente|preceptor|\bqr\b|versao anterior|prontuario|producao/.test(text)
    && (lookup.test(text) || period.test(text) || /\b(?:baix\w*|download|assinatura|exclu\w*|restaur\w*|sincroniz\w*|envi\w*|recuper\w*|entr\w*|acess\w*|hospital|prazo|vence|expira|quanto tempo|quantos dias|ate quando|nao chegou|nao aparec\w*)\b/.test(text));
  const pro = explicitPro || previousPro;
  const t = coveredRequest(text, pro);
  if (!t) return "outside";
  const guard = priority(t);
  if (ctx.last === "exposicao" || ctx.exposure) {
    if (guard === "contato" || /contato|reportar|(?:avis|comunic|acion)\w* .*(?:responsavel|instituicao|hospital)|quem (?:aviso|procuro)/.test(t)) return "contato";
    if (guard !== "relato" && guard !== "privacidade") return "exposicao";
  }
  if (guard) return guard;
  if (ctx.last === "hospital_errado" && /reenv|export|imprim|compartilh|mandar/.test(t)) return "hospital_errado";
  const follow = continuation(t, ctx);
  if (follow) return follow;
  const exact = exactTopic(t);
  if (exact && !previousPro) return exact;
  if (/preanestesica|avaliacao pre|a pre\b/.test(t)) return /sincroniz|envio|chegou|export/.test(t) ? "pre_sync" : "pre";
  if (previousPro && /^(?:e )?(?:no |pro |para o )?hospital$/.test(t)) {
    return ctx.last === "pro_download" ? "baixar" : "pro_destino";
  }
  if (ctx.last && /^(?:e |agora |aqui )*(?:no |na )?(?:site|dashboard|painel hospitalar|conta pro|app|aplicativo)$/.test(t)) {
    if (["historico", "local_falta", "buscar", "falta", "pro_busca", "pro_falta", "baixar"].includes(ctx.last)) {
      if (/app|aplicativo/.test(t)) return "historico";
      if (explicitPro) return ctx.last === "baixar" ? "pro_download" : "pro_busca";
      return "buscar";
    }
  }
  if (pro) return proRoute(t);
  if (/(?:sua|minha) conta/.test(t) && /sincroniz|foi|hospital|recebeu/.test(t)) return "destino_sync";
  return transfer(t, ctx) ?? syncError(t) ?? dashboard(t, ctx) ?? application(t) ?? similarTopic(t);
}
