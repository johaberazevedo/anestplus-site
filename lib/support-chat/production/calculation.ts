import type { ProductionTopicId } from "./knowledge";

type Postfix<T> = T extends `anest_production_${infer S}` ? S : "producao";
export type Topic = Postfix<ProductionTopicId>;

const techniques = [
  ["Anestesia Geral", /\b(?:geral|gerais)\b/],
  ["Bloqueio Regional", /\b(?:bloqueios?|plexo|regional)\b/],
  ["Peridural", /\bperidural\b/],
  ["Raquianestesia", /\b(?:raqui|subaracno\w*)\b/],
  ["Sedação", /\bsedacao\b/],
] as const;
type Technique = typeof techniques[number][0];
export type Calculation = { technique?: Technique; minutes?: number };

export function namedTechnique(t: string) {
  return techniques.find(([, pattern]) => pattern.test(t))?.[0];
}

export function validCalculation(data: Calculation): Calculation {
  const result: Calculation = {};
  const { technique, minutes } = data;
  if (techniques.some(([name]) => name === technique)) result.technique = technique;
  if (typeof minutes === "number" && Number.isInteger(minutes) && minutes > 0 && minutes <= 10080) {
    result.minutes = minutes;
  }
  return result;
}

const written: Record<string, number> = {
  um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5,
  seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12,
  treze: 13, quatorze: 14, quinze: 15, vinte: 20, trinta: 30,
};

export function itemCount(token?: string) {
  if (!token) return;
  if (/^\d{1,4}$/.test(token)) return Number(token);
  if (Object.hasOwn(written, token)) return written[token];
}

function numbers(t: string) {
  return t.replace(/\b(um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|quinze|vinte|trinta)\b(?= (?:horas?|minutos?|segundos?|da manha|da noite))/g,
    w => String(written[w])).replace(/(horas?|h) e meia\b/g, "$1 30 min")
    .replace(/(min(?:utos?)?) e meio\b/g, "$1 30 seg")
    .replace(/(horas?|h|min(?:utos?)?)\s*(?:mais|com|\+)\s*(?=\d)/g, "$1 e ");
}

function duration(t: string, previous?: number) {
  // Só interpreta componentes contíguos. A hipótese que termina uma pergunta
  // (“... arredonda para 241 minutos?”) não faz parte do tempo informado.
  // Uma duração escrita como h:mm:ss tem segundos, assim como o relógio da ficha.
  t = t.replace(/\b(\d{1,3}):(\d{2}):(\d{2})\b/g, "$1h$2min$3s");
  const hour = /\b(\d{1,3}(?:,\d+)?)\s*(?:horas?\b|h(?=\d|\b)|:)/.exec(t);
  const rest = hour ? t.slice(hour.index + hour[0].length).replace(/^\s*(?:e )?/, "") : t;
  const minute = hour
    ? /^(\d{1,2})(?!\d)(?!\s*(?:s\b|seg))(?:\s*min(?:utos?)?s?)?/.exec(rest)
    : /\b(\d{1,4})\s*min(?:utos?)?s?(?=\d|\b)/.exec(rest);
  const tail = minute ? rest.slice(minute.index + minute[0].length).replace(/^\s*(?:e )?/, "") : rest;
  const second = (hour || minute ? /^(\d{1,2})\s*(?:segundos?|seg|s)\b/ : /\b(\d{1,2})\s*(?:segundos?|seg|s)\b/).exec(tail);
  if (!hour && !minute && !second) {
    const bare = t.match(/^(?:e )?(?:com |de |se fosse[m]? )?(\d{1,3})$/);
    return previous && bare && Number(bare[1]) > 0 ? Number(bare[1]) : undefined;
  }
  const h = Number(hour?.[1].replace(",", ".") ?? 0);
  const m = Number(minute?.[1] ?? 0);
  const sec = Number(second?.[1] ?? 0);
  if ((hour && m > 59) || sec > 59 || (hour && /^\d{3}/.test(rest))) return;
  const total = Math.round(h * 60 + m + sec / 60);
  if (!total || total > 10080) return;
  if (/\b(a mais|a menos|acrescent\w*|mais \d|menos \d)/.test(t)) {
    if (!previous) return;
    return previous + (/menos/.test(t) ? -total : total);
  }
  return total;
}

// Preservar segundos até a subtração, arredondando só o intervalo.
function clocks(t: string) {
  const times: number[] = [];
  for (const m of t.matchAll(/\b(\d{1,2})\s*(?:h(?:oras?)?|:)\s*(\d{1,2})?(?::(\d{2}))?\b/g)) {
    const rest = t.slice(m.index + m[0].length);
    const extra = rest.match(/^\s*e (\d{1,2})\s*(?:s|seg|segundos?)\b/);
    const h = +m[1];
    const min = +(m[2] ?? 0);
    const sec = +(m[3] ?? extra?.[1] ?? 0);
    if (h > 23 || min > 59 || sec > 59) return;
    times.push(h * 3600 + min * 60 + sec);
  }
  return times;
}

const clockLabel = (min: number) => String(Math.floor(min / 60)).padStart(2, "0") + "h" + String(min % 60).padStart(2, "0");
const spanLabel = (min: number) => min < 60 ? min + " min" : Math.floor(min / 60) + "h" + String(min % 60).padStart(2, "0");
const shift = (min: number) => min >= 420 && min < 1140 ? "SD" : "SN";
const porte = (min: number) => min <= 120 ? "I" : min <= 240 ? "II" : min <= 360 ? "III" : "IV";
function classification(technique: Technique, min: number) {
  const isA = technique === "Sedação" ? min <= 120 : min > 240;
  return technique + (isA ? " A" : " B");
}

const calcTopics = new Set<Topic>(["classificacao", "tecnicas_combinadas", "limite_geral", "limite_sedacao", "portes", "duracao", "fatores_classificacao"]);

export type CalculationResult = Calculation & {
  topic: Topic;
  summary?: string;
  start?: number;
  interval?: readonly [number, number];
};

function intervalResult(
  pair: readonly [number, number], day: "next" | "same" | undefined, topic: Topic, technique?: Technique,
): CalculationResult {
  const [from, until] = pair;
  const elapsed = until - from + (day === "next" ? 86400 : 0);
  if (elapsed <= 0) {
    if (day === "same") return {topic, summary:"Na mesma data, esse intervalo é inválido. Confira as datas de início e fim na ficha."};
    return {
      topic:"virada_dia", technique, interval:pair,
      summary:"Confira as datas. O fim foi no dia seguinte? Se for na mesma data, o intervalo é inválido e o painel não acrescenta um dia por conta própria.",
    };
  }
  const minutes = Math.round(elapsed / 60);
  const start = Math.floor(from / 60);
  const result = technique ? " A classificação é " + classification(technique, minutes) + "." : "";
  return {
    topic, start, minutes, technique,
    summary:"Com término " + (day === "next" ? "no dia seguinte" : "no mesmo dia") + ", são " + spanLabel(minutes) +
      " no turno " + shift(start) + " do dia de início." + result,
  };
}

// Interpreta exemplos da conversa. Não lê nem altera fichas.
export function calculateExample(
  input: string, last?: Topic, previous: Calculation & Pick<CalculationResult, "start" | "interval"> = {},
): CalculationResult | undefined {
  const t = numbers(input);
  const unknownDay = /nao (?:sei|lembro|tenho certeza|confirmei)|talvez|pode ter sido/.test(t) &&
    (!!previous.interval || /dia|data|virada|virou|meia noite/.test(t));
  const sameDay = !unknownDay && /mesm[oa] (?:dia|data)|nao (?:virou|passou da meia noite|(?:foi |terminou |acabou )?(?:no )?(?:dia seguinte|outro dia))/.test(t);
  const nextDay = !unknownDay && !sameDay && /dia seguinte|outro dia|virou|meia noite|atravessou/.test(t);
  const readings = clocks(t.replace(/\b(?:soma|somar|acrescenta|adiciona)\s*24\s*(?:h|horas?)\b/g,""));
  const intervalWords = /\bentre \d|\bdas? \d|\bas \d|\bate \d|inicio|comec|termin|fim\b/.test(t);
  if ((!readings || readings.length > 2) && intervalWords && !/durou|duracao de/.test(t)) {
    return {topic:"duracao", summary:"Informe um início e um fim válidos, com as datas se houve virada do dia."};
  }
  const times = readings ?? [];
  // O horário de término pode ser informado antes do horário inicial.
  if (times.length === 2 && /\b(?:fim|terminou|termino|acabou)\b.*\d.*\b(?:inicio|iniciou|comecou)\b.*\d/.test(t)) {
    times.reverse();
  }
  const overnight = /meia noite|virou (?:o dia|a noite)|virada|atravessou|dia seguinte|outro dia|mesmo dia.*(?:fim|inicio)|soma 24/.test(t);
  const shiftQuestion = /\b(sd|sn|turnos?|diurno|noturno)\b/.test(t);
  const factor = /\b(muda|altera|mexe|interfere|mesm[ao]|depende|igual|tambem|diferente)\b/.test(t);
  const context = !!last && (calcTopics.has(last) || (!!previous.minutes && (last === "virada_dia" || last === "turno")) || (last === "chd_identificacao" && !!previous.technique));
  const continuation = /^(?:e |com |se |no |na |nesse |neste |tem |mas |durou |\d)|a mais|a menos|nesse tempo/.test(t);
  const change = /(?:outro|novo) (?:caso|paciente|procedimento)|outr[ao] (?:duvida|assunto)|mudando|em vez/.test(t);
  const prior = context && !change && (times.length < 2 || continuation) ? validCalculation(previous) : {};
  const kinds = techniques.filter(([, pattern]) => pattern.test(t));
  const elapsedText = t.match(/\b(?:durou|duracao (?:de |foi )?|levou) *(.+)$/)?.[1];
  const byTime = duration(elapsedText ?? t, prior.minutes);
  const explicit = kinds[0]?.[0];
  const technique = explicit ?? (continuation || byTime !== undefined ? prior.technique : undefined);
  const sameCase = continuation || /mesm[ao] (tempo|duracao)|na verdade|corrigindo/.test(t) || !!explicit;
  const minutes = byTime ?? (sameCase && !/\d/.test(t) ? prior.minutes : undefined);
  const value = validCalculation({ technique, minutes });
  const letter = /\b(?:letra|classific\w*|a (?:ou|e) b|b ou a|tipo (?:de )?producao)\b/.test(t);

  const missingStart = /sem (?:o )?inicio|falta.*inicio|nao (?:veio|tem|tenho|informaram) (?:o )?inicio|(?:so|apenas) (?:tenho |tem |veio )?(?:o )?(?:fim|termino|terminou)/.test(t);
  const onlyEnd = times.length === 1 && /\b(?:fim|termino|terminou|acabou)\b/.test(t) &&
    !/\b(?:inicio|iniciou|comec\w*|das|durou|duracao)\b/.test(t);
  if ((missingStart && (shiftQuestion || times.length)) || onlyEnd) {
    return {topic:"turno",summary:"Sem o horário de início, o turno fica em REVISAR. O horário de término não define o turno."};
  }
  if (previous.interval && !times.length && !change && (unknownDay || /^nao$/.test(t))) {
    return {topic:"virada_dia",summary:"Sem confirmar as datas, não dá para calcular a duração. Se o fim foi no mesmo dia e não foi posterior ao início, o intervalo é inválido. Confira a ficha antes de classificar."};
  }
  if (previous.interval && !times.length && !change && (sameDay || nextDay || /^(?:sim|isso|exato)$/.test(t))) {
    return intervalResult(previous.interval, sameDay ? "same" : "next","virada_dia",previous.technique);
  }
  if (times.length > 1 && !intervalWords && (byTime || kinds.length)) {
    return {topic:"classificacao",summary:"Você indicou mais de um tempo. Para evitar misturar os casos, informe a técnica e a duração de um procedimento por vez."};
  }
  if (kinds.length > 1 && /mesm[ao] (?:tempo|duracao|letra)|diferentes?|compara|diferenca|ambas/.test(t)) return {topic:"classificacao"};
  if (technique && /\b(?:uns|umas|cerca de|por volta de|quase|aproximadamente) \d/.test(t)) {
    return {topic:technique === "Sedação" ? "limite_sedacao" : "limite_geral",technique,
      summary:"Perto do limite, os segundos podem mudar a letra. Qual foi a duração exata, incluindo os segundos?"};
  }
  if (technique && !(times.length === 2 && intervalWords) && /\b(?:mais de|menos de|acima de|abaixo de|ate|maior que|menor que|passou de|superior a|inferior a) \d/.test(t)) {
    // Uma faixa não determina um número exato de minutos.
    return {topic:technique === "Sedação" ? "limite_sedacao" : "limite_geral", technique};
  }
  if (elapsedText && times.length && byTime && /(?:comec|inici).*\d.*(?:durou|duracao|levou)/.test(t)) {
    const start = Math.floor(times[0] / 60);
    const category = technique ? " A classificação é " + classification(technique, byTime) + "." : "";
    return {
      topic:shiftQuestion || !technique ? "turno" : technique === "Sedação" ? "limite_sedacao" : "limite_geral",
      technique, minutes:byTime, start,
      summary:"Com início às " + clockLabel(start) + " e duração de " + spanLabel(byTime) + ", o turno é " + shift(start) + "." + category,
    };
  }
  // Com dois horários, nunca deduzir uma virada de dia só porque o fim é menor.
  const interval = times.length === 2 && intervalWords;
  if (interval && (overnight || technique || !shiftQuestion || /duracao|quanto tempo/.test(t))) {
    if (unknownDay || /\d+\s*(?:minutos?|segundos?|seg|s)\b/.test(t) && !/ e \d+\s*(?:s|seg|segundos?)\b/.test(t)) {
      return {topic:"virada_dia",summary:"Confirme as datas e digite o início e o fim no formato HH:MM:SS, indicando se terminou no dia seguinte."};
    }
    const topic = overnight ? "virada_dia" : shiftQuestion ? "turno" :
      technique ? (technique === "Sedação" ? "limite_sedacao" : "limite_geral") : "duracao";
    return intervalResult([times[0],times[1]], nextDay ? "next" : sameDay ? "same" : undefined, topic, technique);
  }
  if (overnight || (last === "virada_dia" && /mesmo dia|fim|data|termin/.test(t))) {
    if (/mesmo dia/.test(t)) return {topic:"virada_dia",summary:"Se o fim for anterior ao início na mesma data, a duração fica inválida. Confira as datas na origem. O painel não acrescenta um dia automaticamente."};
    return { topic: "virada_dia" };
  }
  if ((letter || context) && factor && /chd|hospital|afranio|hgvc|turno|noturno|repasse|\bsn\b/.test(t)) {
    return { topic: "fatores_classificacao", ...prior };
  }
  if (shiftQuestion || (times.length && (last === "turno" || /comec|inici|\bas \d|termin/.test(t))) ||
      (last === "turno" && /minuto (?:antes|depois)/.test(t))) {
    let start = times.length ? Math.floor(times[0] / 60) : undefined;
    if (last === "turno" && previous.start !== undefined && /minuto (?:antes|depois)/.test(t)) {
      start = (previous.start + (/antes/.test(t) ? 1439 : 1)) % 1440;
    }
    if (start !== undefined && !/^(?:fim|terminou|acabou)/.test(t)) {
      return { topic: "turno", start, summary: "Com início às " + clockLabel(start) + " na Bahia, o turno é " + shift(start) + "." };
    }
    return { topic: "turno" };
  }
  if (/\bportes?\b/.test(t) || (last === "portes" && byTime)) {
    const min = byTime ?? (/desse tempo|dessa duracao|nesse caso|qual (?:o )?porte/.test(t) ? prior.minutes : undefined);
    return { topic: "portes", ...value, minutes:min, summary: min && !/\d+ e \d+/.test(t) ? min + " minutos correspondem ao porte " + porte(min) + "." : undefined };
  }
  if (/arredond|segundos?|min\d+s|traco|fim (?:for )?igual|inicio e fim iguais|sem duracao/.test(t) && !(technique && byTime && !/arredond/.test(t))) {
    return { topic: "duracao", ...value, summary: byTime ? "O tempo arredondado é de " + byTime + " minutos." : undefined };
  }
  if (kinds.length > 1 && !minutes && !/mesma|diferente|letras/.test(t)) {
    return { topic: "tecnicas_combinadas", technique, summary: "Nessa combinação, o painel prioriza " + technique + "." };
  }
  if (technique && (byTime || continuation || context || /letra|quanto|limite|curta|longa|calcul|qual.*tipo|qual.*tempo|^(?:sedacao|geral|raqui|peridural|bloqueio)$/.test(t))) {
    const topic = technique === "Sedação" ? "limite_sedacao" : "limite_geral";
    if (!value.minutes) return { topic, technique, summary: "Qual foi a duração dessa anestesia? Basta informar o tempo, sem dados da ficha." };
    return { topic, ...value, summary: "Com " + spanLabel(value.minutes) + ", a classificação é " + classification(technique, value.minutes) + "." };
  }
  if (byTime && !technique && (letter || context || /^(?:e |com )?\d/.test(t))) {
    return { topic: "classificacao", ...value, summary: "Para " + spanLabel(byTime) + ", qual foi a técnica? Informe só a técnica, sem dados pessoais." };
  }
  if (letter || /calcula.*tipo|qual.*tecnica|como.*tecnica/.test(t)) return { topic: "classificacao", ...value };
  if (/\bduracao\b/.test(t)) return { topic: "duracao" };
}
