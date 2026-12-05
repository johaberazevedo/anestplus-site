export type BillingHandoff = { groupID: string; order: number; continues: boolean };

export function parseBillingHandoff(value: unknown): BillingHandoff | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const { groupID, order, continues } = value as Record<string, unknown>;
  if (Object.keys(value).length !== 3 || typeof groupID !== "string"
      || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(groupID)
      || typeof order !== "number" || !Number.isInteger(order) || order < 1 || order > 2_147_483_647
      || typeof continues !== "boolean" || (order === 1 && !continues)) return null;
  return { groupID: groupID.toLowerCase(), order, continues };
}

type Source = {
  user_id: string; document_id: string; handoff?: unknown;
  procedure_date: string | null; record_number: string | null; start_date_time: string | null; end_date_time: string | null;
  anesthesiologist_name: string | null;
};

export type HandoffDocument = { order: number; professional: string | null };
type Selection = { primary: boolean; pending: string | null; documents: HandoffDocument[] };

export const handoffDocumentKey = ({ user_id, document_id }: Pick<Source, "user_id" | "document_id">) => `${document_id}:${user_id}`;
export const previousHandoffReason = "Ficha anterior da passagem de plantão. O procedimento é medido pela ficha final.";

// As chamadas fornecem somente as fichas de um hospital, antes dos filtros de plano e profissional.
export function selectBillingHandoffs(sources: Source[]) {
  const groups = new Map<string, Array<Source & { handoff: BillingHandoff }>>();
  const selections = new Map<string, Selection>();
  for (const source of sources) {
    if (source.handoff == null) continue;
    const handoff = parseBillingHandoff(source.handoff);
    if (!handoff) throw new Error("invalid_billing_handoff");
    const group = groups.get(handoff.groupID) ?? [];
    if (!groups.has(handoff.groupID)) groups.set(handoff.groupID, group);
    group.push({ ...source, handoff });
  }
  for (const group of groups.values()) {
    group.sort((a, b) => a.handoff.order - b.handoff.order || handoffDocumentKey(a).localeCompare(handoffDocumentKey(b)));
    const final = group[group.length - 1];
    const start = Date.parse(final.start_date_time ?? "");
    const conflicting = !Number.isFinite(start) || group.some((row, index) =>
      row.procedure_date !== final.procedure_date || row.record_number?.trim() !== final.record_number?.trim()
      || Date.parse(row.start_date_time ?? "") !== start
      || (index > 0 && (row.handoff.order === group[index - 1].handoff.order || !group[index - 1].handoff.continues)));
    const incomplete = final.handoff.continues || group.some((row, index) => row.handoff.order !== index + 1);
    const end = Date.parse(final.end_date_time ?? "");
    const pending = conflicting ? "Confira a sequência, o prontuário e o início das fichas desta passagem de plantão."
      : incomplete ? "Passagem de plantão aguardando as fichas da sequência completa."
        : !Number.isFinite(end) || end <= start ? "Informe o término da anestesia na ficha final da passagem." : null;
    const documents = group.map((row) => ({ order: row.handoff.order, professional: row.anesthesiologist_name }));
    for (const row of group) selections.set(handoffDocumentKey(row), { primary: row === final, pending, documents });
  }
  return selections;
}
