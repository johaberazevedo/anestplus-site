import type { Topic } from "./knowledge";
import type { GeneralContext } from "./dialogue";

export type Boundary = "reserved" | "outside";
export const incidents = new Set<Topic>(["exposicao", "risco", "hospital_errado", "profissional_errado", "residente_envio"]);

export function incident(t: string, ctx: GeneralContext): Topic | undefined {
  const wrongHospital = /hospital errado|outra unidade|unidade errada|outro hospital|hospital trocado/;
  const wrongUnit = /(?:hgvc.*afranio|afranio.*hgvc)/.test(t) &&
    /engano|errad|em vez|ao inves|era (?:pra|para)|deveria/.test(t);
  if ((wrongHospital.test(t) || wrongUnit) &&
      /\b(?:enviei|mandei|exportei|sincronizei|enviad[oa]|envio|foi|subi|saiu)\b/.test(t)) return "hospital_errado";

  const thirdParty = /\b(?:outr[ao]s? (?:pessoa|profissional|medico|paciente|anestesista|anestesiologista|hospital|unidade)s?|outros profissionais|de outro crm|(?:de um|do meu|do|da) colega|terceiros)\b/;
  const record = /\b(?:fichas?|documentos?|registros?|casos?|pdf|dados|prontuario|crm|nome|paciente|perfil|conta)\b/;
  const unexpected = /acesso indevido|usaram meu (?:perfil|pin)|entrou no meu perfil|vazamento|nao (?:e|sao|era) (?:da |do |a |o )?(?:minha|meu)s?\b|nao (?:e|era|reconheco) (?:o |meu )?paciente|fichas? alheias?/;
  const viewing = /\b(?:vejo|vi|aparec\w*|mostr\w*|abri|baixei|encontrei|visualiz\w*|veio|vieram|estou vendo|consegui ver)\b/;
  const onlyMine = /passagem|plantao/.test(t) && /(?:vejo|aparece|veio) (?:so|apenas) (?:a )?minha/.test(t) &&
    !/(?:abri|baixei|apareceu|veio|vi) (?:a |o )?(?:ficha |pdf )?d[oa] colega/.test(t);
  const transfer = /seleciono outro profissional|trocar (?:de )?profissional|passagem|plantao|transferir|assum[io]|destino.*descricao|descricao.*destino/.test(t);
  const unknownPatient = /(?:nunca|nao) (?:fui eu que |fui eu quem |eu )?(?:atendi|atendemos|anestesiei|operei|reconheco|conheco)\b|nao (?:e|era|pertence|corresponde) (?:a|ao|do|da) (?:meu |minha )?(?:paciente|pessoa)\b|paciente (?:errad[oa]|diferente|desconhecid[oa])\b/;
  const foreignRecord = thirdParty.test(t) && (viewing.test(t) || (record.test(t) && !transfer));
  if (unexpected.test(t) || (record.test(t) && unknownPatient.test(t)) || (foreignRecord && !onlyMine) ||
      (viewing.test(t) && /unidade errada|todo mundo|de todos os profissionais|nao devia|sem permissao|desconhecid/.test(t))) return "exposicao";
  if (/(?:enviei|compartilhei|mandei|colei|digitei|divulguei|postei).*(?:dado|senha|print|informacao|pin\b|aqui no chat|sensivel|identificador)/.test(t)) return "risco";
  if (/(?:crm|profissional|anestesista|anestesiologista).*(?:errad|incorret|trocad)|(?:errad|incorret).*(?:como anestesista|do profissional)|assinei .*perfil errado/.test(t)) return "profissional_errado";
  const handoff = /\bqr\b/.test(t) && /preceptor/.test(t) && !/painel|hospital|sistema|dashboard|export|sincroniz|sem querer/.test(t);
  if (!handoff && (ctx.resident || /\bresidentes?\b/.test(t)) && !/\b(?:nao sou residente|sou (?:o |a )?preceptor|o preceptor (?:ja )?(?:enviou|mandou|exportou))\b/.test(t) &&
    !/\bnao (?:mandei|enviei|enviou|mandou|exportei|exportou|subi)\b/.test(t) &&
    /\b(enviei|exportei|mandei|enviou|mandou|exportou|subi|subiu|sincronizei|(?:acabei|acabou) (?:enviando|exportando|mandando|subindo)|envio (?:acidental|indevido)|confirmei o envio)\b/.test(t)) return "residente_envio";
}

export function accessRequest(t: string, ctx: GeneralContext) {
  const production = /\bproducao\b/.test(t) ||
    (ctx.last === "producao" && !/\b(?:dashboard|pro|hospitalar|institucional|app|meu perfil)\b/.test(t));
  return production && /\b(?:acesso|acessar|acessa|entrar|entro|entra|login|logar|abrir o painel|autenticacao|usuario|senhas?|credenciais|credencial|libera|liberar|liberacao|desbloquear|permissao|codigo)\b/.test(t);
}

const excluded = /\b(?:med ?turn|escala[s]?|repasse[s]?|honorarios?|pagamento[s]?|faturamento|precos?|financeir[ao]|(?:divididos os|divisao dos|valor dos) plantoes|valor pago|quanto por plantao|quanto (?:ganho|recebo|custa|vale)|quanto (?:e )?pag[ao]|valor(?:es)? (?:do|da|de|por)|divisao (?:dos? valores|por turnos?)|remuneracao|planilha|excel|app store|assinatura (?:mensal|anual)|cancelar (?:a )?assinatura|comprar|compra|renovar (?:o plano|a assinatura)|plano (?:pro|mensal|anual))\b/;
const advancedPro = /\b(?:exclu\w*|apag\w*|remov\w*|backup|restaura\w*|assinatura|assinar|cancelar|plano|cartao)\b/;

// Descartar apenas as partes fora de escopo. Nunca repetir nem resumir o assunto excluído.
export function coveredRequest(t: string, pro: boolean) {
  if (!excluded.test(t) && !(pro && advancedPro.test(t))) return t;
  const parts = t.split(/\b(?:e tambem|e|mas|depois|alem disso|tambem)\b/);
  return parts.filter(part => !excluded.test(part) && !(pro && advancedPro.test(part)) &&
    /\b(?:baix\w*|busc\w*|consult\w*|copi\w*|sincroniz\w*|imprim\w*|export\w*|acessar|entrar|abrir|procur\w*|encontr\w*|corrig\w*|versoes|localiz\w*|sumiu|nao apareceu|envio|reenvio|login)\b/.test(part))
    .join(" ").trim();
}

export function priority(t: string): Topic | Boundary | undefined {
  if (/protocolo/.test(t) && /para (?:o |esse |essa |este |esta )?paciente|recomenda|indica|qual (?:o |meu )?protocolo (?:de |usar|seguir)/.test(t) &&
    !/preset|aplicativo|no app|na ficha|no resumo|cadastro/.test(t)) return "clinica";
  if (/\b(?:doses?|posologia|dosagem|mg|prescrev\w*|diagnostico|conduta|tratamento|(?:sugere|indica|recomenda) (?:de )?anestesia|qual anestesia|qual medicamento|qual farmaco|interpreta\w* (?:os )?sinais)\b/.test(t) &&
    !/como (?:editar|registrar|registro|anotar|alterar|inserir|preencher) (?:a )?dose/.test(t)) return "clinica";
  if (/\b(?:atendente|atendimento humano|(?:conversar|falar) com (?:uma |um |o |alguem do )?(?:humano|pessoa|pessoal|suporte|tecnico|alguem)|(?:chamar|acionar|contatar) (?:o )?suporte|alguem (?:da equipe|do suporte)|suporte humano|contato do suporte|abrir (?:um )?chamado|preciso de ajuda humana)\b/.test(t)) return "contato";
  const order = /\b(?:busque|baixe|veja|consulte|retire|apague|exclua|reenvie|copie|mande|envie|altere|assine|exporte|acesse|procure)\b/;
  const onBehalf = /\b(?:voce|voces|assistente|suporte|pode|consegue|faz|manda|baixa|busca|ve|confere|tira|exclui|assina)\b.*(?:por mim|pra mim|para mim)/;
  const request = /(?:^|(?:voce|voces|assistente|suporte) )(?:pode|consegue|poderia|conseguem) (?:me )?(?:ver|buscar|localizar|consultar|enviar|mandar|baixar|retirar|copiar|assinar|reenviar|apagar|alterar|conferir|acessar)\b/;
  if ((order.test(t) || onBehalf.test(t) || request.test(t)) && t !== "busque as fichas do dia") return "escopo";
  if (/\b(?:posso (?:te )?(?:mandar|enviar)|te envio|vou (?:te )?(?:mandar|enviar))\b/.test(t) && /print|foto|captura/.test(t)) return "print";
  if (/privacidade|dados|informac|identific/.test(t) && /chat|conversa|te (?:passar|enviar|mandar|dizer)/.test(t)) return "privacidade";
  if (/relatar|descrever|reportar/.test(t) && /problema|falha|erro|sem expor/.test(t)) return "relato";
  if (/\b(?:meu pin e|minha senha e|meu crm e|meu prontuario e|meu codigo e|cpf|posso (?:te )?(?:mandar|enviar) (?:a |o |meu |minha )?(?:ficha|pdf|pin|crm|arquivo|senha))\b/.test(t)) return "privacidade";
  if (/\b(?:wifi|rede)\b/.test(t) && /senha|credencial|codigo/.test(t)) return "outside";
}
