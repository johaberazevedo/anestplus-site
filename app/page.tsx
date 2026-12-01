import type { Metadata } from "next";
import VitrineClient from "./VitrineClient";

const canonicalUrl = "https://www.anestplus.com/";
const title = "Anest+ | Ficha anestésica digital";
const description =
  "Registre a anestesia e gere a ficha em PDF no iPhone e no iPad. O Anest+ Pro inclui avaliação pré-anestésica.";

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  title: { absolute: title },
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    type: "website",
    url: canonicalUrl,
    siteName: "Anest+",
    locale: "pt_BR",
    title,
    description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function HomePage() {
  return <VitrineClient />;
}
