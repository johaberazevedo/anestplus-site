"use client";

import dynamic from "next/dynamic";

type SupportChatWidgetProps = Partial<{ area: "general" | "production" }>;

const ProductionSupportChat = dynamic(() => import("./ProductionSupportChat"), {
  ssr: false,
});

const GeneralSupportChat = dynamic(() => import("./GeneralSupportChat"), {
  ssr: false,
});

export function SupportChatWidget({ area = "general" }: SupportChatWidgetProps) {
  return area === "production" ? <ProductionSupportChat /> : <GeneralSupportChat />;
}
