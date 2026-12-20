import type { ReactNode } from "react";

const APPSTORE_URL = "https://apps.apple.com/br/app/anest/id6753714859";
const OFFER_CODE_URL =
  "https://apps.apple.com/redeem?ctx=offercodes&id=6753714859&code=ANESTFRIEND";
const WHATSAPP_URL =
  "https://wa.me/5571992288755?text=Ol%C3%A1%2C%20estava%20no%20site%20do%20Anest%2B%20e%20queria%20tirar%20uma%20d%C3%BAvida.";
const INSTAGRAM_URL = "https://instagram.com/anestplus";
const EMAIL = "anestplus@outlook.com";
const RESIDENCY_ACCESS_EMAIL_URL = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Solicitação de acesso pela residência",
)}&body=${encodeURIComponent(
  `Olá! Gostaria de solicitar acesso ao módulo de avaliação pré-anestésica pela residência médica.

E-mail da Conta Anest+:
Nome completo:
CRM:
UF do CRM:
Cidade:
Estado:
Núcleo ou programa de residência:

Anexarei o comprovante de vínculo com programa reconhecido pela SBA ou pelo MEC.`,
)}`;

const destinos = {
  individual: "/",
  grupos: "/institucional",
  teste: OFFER_CODE_URL,
  loja: APPSTORE_URL,
  whatsapp: WHATSAPP_URL,
  demo: "https://wa.me/5571992288755",
  email: 'mailto:' + EMAIL,
  residencia: RESIDENCY_ACCESS_EMAIL_URL,
  instagram: INSTAGRAM_URL,
  conta: "/pro/login",
  suporte: "/suporte",
  validar: "/validar",
  termos: "/termos",
  privacidade: "/privacidade",
};

// As vitrines usam âncoras nativas. A navegação de documento preserva o
// histórico inclusive quando o visitante muda de público após um salto interno.
export function Destino({ para, className, children, "aria-current": atual }: {
  para: keyof typeof destinos;
  className?: string;
  "aria-current"?: "page";
  children: ReactNode;
}) {
  const href = destinos[para];
  const novaAba = href.startsWith("https:");
  return (
    <a className={className} href={href} aria-current={atual} target={novaAba ? "_blank" : undefined}
      rel={novaAba ? "noopener noreferrer" : undefined}>
      {children}
    </a>
  );
}
