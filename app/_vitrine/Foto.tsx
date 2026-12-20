import Image from "next/image";

// Recursos WebP pré-otimizados. Reservar a proporção antes do carregamento.
const dimensoes = {
  "agenda": [1800, 1113],
  "analitico": [1343, 1900],
  "assinatura": [1110, 394],
  "avaliacao": [720, 1564],
  "calendario": [880, 1912],
  "campoinicio": [805, 315],
  "centro": [1672, 940],
  "consulta-producao": [1790, 1225],
  "consulta": [1620, 1139],
  "consultapre": [1536, 980],
  "detalhe-texto": [1235, 425],
  "doses": [846, 1838],
  "escores": [950, 554],
  "ficha": [1370, 1939],
  "fim": [810, 253],
  "financeiro": [880, 1912],
  "gases": [1260, 453],
  "hap": [260, 146],
  "hgvc": [290, 163],
  "historia": [800, 1738],
  "historico": [1450, 693],
  "hospital-a": [766, 144],
  "hospital-b": [766, 144],
  "inicio": [800, 1738],
  "medicacao": [810, 333],
  "monitor": [826, 1795],
  "novo": [845, 1837],
  "padrao": [720, 1564],
  "painel": [1380, 880],
  "preaparelho": [742, 1217],
  "prepdf": [1343, 1900],
  "producao": [1680, 853],
  "protocolos": [1050, 857],
  "quadro": [880, 1912],
  "receber": [1800, 1113],
  "recibo": [880, 1912],
  "revisar": [855, 1858],
  "seriada": [900, 1955],
  "simbolo": [128, 128],
  "sinais": [1235, 657],
  "sintetico": [1343, 1900],
  "telefone": [780, 1279],
  "termo": [1343, 1900],
  "unidade-a": [830, 1803],
  "unidade-b": [830, 1803],
  "volume": [810, 376]
} as const;
export type Imagem = keyof typeof dimensoes;
export const midias = "/vitrine/v5/";

export function Foto({ nome, alt, className, eager = false }: {
  nome: Imagem;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [width, height] = dimensoes[nome];
  return (
    <Image className={className} src={midias + nome + ".webp"} alt={alt}
      width={width} height={height} loading={eager ? "eager" : "lazy"} unoptimized />
  );
}

export function Icone({ nome }: { nome: string }) {
  return <svg aria-hidden="true"><use href={"#" + nome} /></svg>;
}
