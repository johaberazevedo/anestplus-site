"use client";

import dynamic from "next/dynamic";

type SupportChatWidgetProps = Partial<{ area: "general" | "production" | "pro" }>;

const ProductionSupportChat = dynamic(() => import("./ProductionSupportChat"), {
  ssr: false,
});

const GeneralSupportChat = dynamic(() => import("./GeneralSupportChat"), {
  ssr: false,
});

const ProSupportChat = dynamic(() => import("./ProSupportChat"), {
  ssr: false,
});

export function SupportChatWidget({ area = "general" }: SupportChatWidgetProps) {
  if (area === "pro") return <ProSupportChat />;
  return area === "production" ? <ProductionSupportChat /> : <GeneralSupportChat />;
}
