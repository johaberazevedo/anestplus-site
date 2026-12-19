import { NextResponse, type NextRequest } from "next/server";
import { KNOWLEDGE_ITEMS } from "@/lib/support-chat/knowledge";
import { getSupportReply, type SupportFlow } from "@/lib/support-chat/matcher";

const SUPPORT_FLOWS: SupportFlow[] = [
  "idle",
  "anest_sync_awaiting_network",
  "anest_sync_awaiting_success_message",
  "anest_print_awaiting_hospital",
  "anest_print_awaiting_printer_visible",
  "anest_signature_awaiting_profile_check",
];

function parseSupportFlow(value: unknown): SupportFlow {
  return typeof value === "string" && SUPPORT_FLOWS.includes(value as SupportFlow)
    ? (value as SupportFlow)
    : "idle";
}

function parseCollected(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};

  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string"
    )
  );
}

const networkTopic = "anest_wifi_hgvc";
const privateHeaders = { "Cache-Control": "private, no-store" };

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // A orientação institucional só sai em uma consulta explícita do Dashboard.
    // Usar a mesma verificação de sessão da página, sem confiar na área do cliente.
    if (body?.topic === networkTopic && Object.keys(body).length === 1) {
      if (request.cookies.get("anest_dashboard_auth")?.value !== "ok") {
        return NextResponse.json({ error: "Entre novamente no Dashboard." }, { status: 401, headers: privateHeaders });
      }
      const reply = KNOWLEDGE_ITEMS.find(item => item.intent === networkTopic)?.answer;
      if (!reply) {
        return NextResponse.json({ error: "Orientação indisponível." }, { status: 503, headers: privateHeaders });
      }
      return NextResponse.json({ reply }, { headers: privateHeaders });
    }

    const message = typeof body?.message === "string" ? body.message : "";
    const area = body?.context?.area === "production" ? "production" : "general";
    const activeFlow = parseSupportFlow(body?.context?.activeFlow);
    const collected = parseCollected(body?.context?.collected);

    if (message.length > 1200) {
      return NextResponse.json(
        {
          error:
            "Mensagem muito longa. Envie uma descrição mais curta do problema.",
        },
        { status: 400 }
      );
    }

    const result = getSupportReply(message, { area, activeFlow, collected });
    // A busca por semelhança do atendimento antigo também pode sugerir esse item.
    if (result.intent === networkTopic) {
      return NextResponse.json({
        reply: "Consulte a orientação de rede no assistente do Dashboard hospitalar.",
        intent: "fallback",
        product: "anest",
        requiresHandoff: false,
        activeFlow: "idle",
      }, { headers: privateHeaders });
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      {
        error:
          "Não foi possível processar a mensagem agora. Tente novamente em instantes.",
      },
      { status: 400 }
    );
  }
}
