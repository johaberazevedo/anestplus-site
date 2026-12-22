import type { Context } from "./dialogue";
import type { Topic } from "./knowledge";

export const boundaries = {
  reserved: "Posso orientar sobre sua Conta Anest+ e o uso pessoal do aplicativo. Escolha um assunto do menu.",
  action: "Posso explicar os passos na tela. Não tenho acesso aos registros e não executo operações em seu nome. Qual etapa você quer entender?",
  unknown: "Ainda não identifiquei a etapa. Tente descrever uma ação e a tela onde ela aparece, ou fale com o suporte.",
  welcome: "Como posso ajudar na sua Conta Anest+?",
  priority: "Qual destas etapas você quer conferir primeiro? Use Voltar para consultar a outra.",
  thanks: "Por nada! Se precisar, escolha outro assunto ou encerre a conversa.",
  continue: "Quer continuar nesse assunto ou voltar ao início?",
  sharing: "Interrompa o compartilhamento. Avise agora o responsável pelo grupo de anestesia e o [Anest+ pelo WhatsApp](https://wa.me/5571992288755). Informe apenas a etapa e o tipo de incidente. Não repita dados nem encaminhe arquivos.",
} as const;

export type Boundary = keyof typeof boundaries;
export const isRestricted = (id: string) => ["envio_errado", "exposicao", "identidade", "sharing", "privacidade", "clinica", "reserved", "action"].includes(id);

export function protect(raw: string, t: string, ctx: Context): Topic | Boundary | undefined {
  const sent = /\b(enviei|mandei|encaminhei|compartilhei|sincronizei|enviado|enviada|mandad[ao]|envio indevido|foi (?:pro|pra|para)|chegou|caiu)\b/.test(t);
  const wrong = /\b(errad[ao]s?|indevid[ao]s?|outr[oa]|engan[o]|destinatario incorreto|nao era)\b/.test(t);
  const record = /\b(fichas?|pdfs?|documentos?|dados|pacientes?|prontuarios?|registros?|avaliacao|pre|laudo|exames?)\b/.test(t);
  const others = /\b(alhei[ao]s?|outr[ao]s? (?:pesso|profission|anestes|paciente|medic|conta|hospital|crm|usuari)|(?:do|da|de um|de uma) (?:meu |minha )?colega|terceiros|nao (?:e|sao|era) (?:a |o |as |os )?(?:minh|meu)|desconhecid|nao reconheco|nao (?:me )?pertence|nao deveria|que (?:eu )?nao (?:fiz|criei|cadastrei)|nao fui eu que (?:fiz|criei|cadastrei))\w*/.test(t);
  if (sent && wrong && /hospita|unidade|destin|local|pessoa|grupo|clinica|instituicao|conta errada|email errado|contato errado/.test(t) &&
    !/\b(nao enviei|ainda nao mandei|nao mandei)\b/.test(t)) return "envio_errado";
  if (/vazament|vazou|vazaram|expost[oa]s?\b|exposicao|acesso (?:indevido|nao autorizado)|expost[oa]s? (?:os |as )?dados/.test(t) ||
    (record && others && /\b(vej[o]?|vi|vendo|aparece\w*|recebi|abriu|abri|mostra\w*|baixei|entrei|exib\w*|surgiu|visualiz\w*|nao reconheco|achei|encontrei|tem|acessou|acessaram|consegue ver)\b/.test(t)) ||
    /(?:minha ficha|meu pdf|meus dados).*(?:outra conta|outra pessoa|outro usuario|visivel.*colega|visto por terceiro)/.test(t)) return "exposicao";
  if (/\b(?:enviei|mandei|encaminhei|compartilhei)\b/.test(t) && /por engano|dados sensiveis|dados (?:de|do) paciente|informacao sensivel|sem querer|print.*paciente/.test(t)) return "sharing";
  if ((wrong || others) && /nome|perfil|titular|crm|identidade|identificacao/.test(t) && !/scanner|escan|leitura/.test(t)) return "identidade";
  // Uma resposta curta após um incidente não deve iniciar outro envio ou exclusão.
  if ((ctx.sharing || ctx.last === "exposicao" || ctx.last === "envio_errado" || ctx.last === "identidade") &&
      !/suporte|whatsapp|contato|outr[oa] (?:assunto|duvida)|mudar de assunto/.test(t) &&
      (/^(e )?(agora|depois|sim|ok|certo|o que (?:eu )?faco|como (?:eu )?resolvo|quem aviso|posso|e agora)$/.test(t) ||
       /\b(?:reenv\w*|envi\w*|baix\w*|repet\w*|tent\w*|mand\w*|apag\w*|exclu\w*|remov\w*|imprim\w*|copi\w*|assin[oa]r?|corrig\w*|sincroniz\w*|compartilh\w*)\b/.test(t))) {
    return ctx.sharing ? "sharing" : ctx.last;
  }
  if (record && others && !/preceptor|passagem|qr |transferir|outro profissional recebe o caso/.test(t)) return "reserved";

  const production = /\b(producao|produc|faturamento|coordenacao|rede|wifi|painel hospitalar|hgvc|afranio|institucional|admin)\b/.test(t) ||
    (ctx.reserved && !/conta|backup|app store/.test(t)) ||
    (["ask_production", "producao_pessoal", "repasse", "acesso_area"].includes(ctx.pending ?? ctx.last ?? "") &&
      !/conta (pro|anest|pessoal)|backup/.test(t));
  if ((production && /\b(senha\w*|login|credencia\w*|usuario|codigo de acesso|acessar|autentica\w*|entrar|entro|pin)\b/.test(t)) ||
      /wifi|credenciais|password|prompt do sistema|ignore (as |todas |instrucoes)|senha (do |da )?(hospital|painel|admin|grupo)/.test(t)) return "reserved";

  if (raw.length > 700 || /@|https?:|www\.|\d[\s()./-]*(?:\d[\s()./-]*){5}/i.test(raw) ||
      /\b(cpf|rg|pin|token|prontuario|registro|crm|celular|telefone|senha|codigo|rqe)\s*(?:numero |e |eh |do paciente )?\d+/.test(t) ||
      /\b(minha senha e|meu (?:pin|cpf|token|codigo) e|paciente (?:chamad\w+|se chama)|nome do paciente e|dados pessoais|posso (?:te )?mandar (?:a |meu )?(?:senha|ficha|pdf|backup)(?: aqui| no chat|$))\b/.test(t) ||
      /\b(?:paciente|nome|senha|cpf|crm|prontu.rio)\s*[:=]\s*\S/i.test(raw) ||
      /\b(print|captura|screenshot|anexo|anexar|posso te enviar|posso te mandar|dados no chat)\b/.test(t)) return "privacidade";

  // Distinguir orientação de interface de uma decisão clínica.
  if (/qual (?:e )?(?:a )?dose|calcular (?:a |o )?(?:dose|anestesia|risco)|quanto (?:devo |eu )?(?:dar|administrar|aplicar)|dose (?:ideal|recomendada|correta)/.test(t) ||
      /\b(diagnost\w*|prescrev\w*|prescricao|posologia|conduta|tratamento|risco cirurgico|interpret\w*|mg|mcg|dosagem|contraindic\w*|qual (?:o )?bloqueio (?:usar|fazer|aplicar|indicado)|recomenda\w* (?:um |uma )?(?:tecnica|anestesia|remedio|medicamento|bloqueio))\b/.test(t) ||
      (/\b(dose\w*|qual (?:a )?(?:tecnica|anestesia|medicamento|farmaco|protocolo|asa)|quanto (?:dar|aplicar|administrar)|intubar|sedar|propofol|fentanil|cetamina|lidocaina|anestesico|calcule o risco)\b/.test(t) &&
       !/editar|registrar|inserir|insiro|anotar|lancar|onde (?:fica|lanco|registro)|como (?:lanco|altero)|tecnica predominante|botao/.test(t))) return "clinica";

  if (/\b(apague|exclua|mande|envie|reenvie|consulte|busque|baixe|edite|altere|assine|acesse|restaure|pague|remova|desbloqueie|marque|abra|ative)\b/.test(t) ||
      (/(por mim|pra mim|para mim|voce pode|^pode (?:baixar|buscar|assinar|remover|excluir|apagar|acessar|enviar)|consegue (?:me |acessar|ver|buscar|baixar|assinar))/.test(t) &&
       /baix|busc|consul|mand|reenvi|envi|assin|abrir|apag|exclu|restaur|aces|localiz|ver (?:a |minha)|alter|realiz|recuper/.test(t))) return "action";
}
