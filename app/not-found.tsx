import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "404 · Página não encontrada" };

// A linha de base da capnografia coincide com a barra dos dois algarismos 4.
const ciclo = "c12 0 9-47 22-55 s41-8 52-11 c7-2 5 0 6 10 l3 44 q1 12 12 12 h37";
const curvas = `${ciclo} ${ciclo} ${ciclo}`;
const zero = "M546 114 C546 67 562 36 600 36 S654 67 654 114 S638 192 600 192 S546 161 546 114 Z";
const trechos = [
  { d: `M0 148 ${curvas}`, espessura: 3.4, inicio: 0, duracao: 750 },
  { d: "M396 148 L463 36", espessura: 8, inicio: 730, duracao: 200 },
  { d: "M396 148 H513 M482 78 V192", espessura: 8, inicio: 880, duracao: 210 },
  { d: zero, espessura: 8, inicio: 1060, duracao: 570 },
  { d: "M756 36 L689 148 H806", espessura: 8, inicio: 1590, duracao: 330 },
  { d: "M775 78 V192", espessura: 8, inicio: 1740, duracao: 190 },
  { d: `M806 148 h34 ${curvas}`, espessura: 3.4, inicio: 1910, duracao: 750 },
];

function Capnograma() {
  return (
    <svg className="ap404-trace" viewBox="0 0 1200 228" fill="none"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <linearGradient id="ap404-ouro" gradientUnits="userSpaceOnUse" x1="0" x2="1200">
          <stop stopColor="#e7d490" stopOpacity="0" />
          <stop offset=".29" stopColor="#d8b567" />
          <stop offset=".5" stopColor="#fff0b1" />
          <stop offset=".71" stopColor="#d8b567" />
          <stop offset="1" stopColor="#e7d490" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#ap404-ouro)">
        {trechos.map(({ d, espessura, inicio, duracao }) => (
          <g key={d} strokeWidth={espessura}>
            <path d={d} opacity=".26" />
            <path d={d} pathLength="1" className="ap404-signal"
              style={{ animationDelay: `${inicio}ms`, animationDuration: `${duracao}ms` }} />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="ap404">
      <style>{`
        .ap404 {
          --gold: #e7d490;
          min-height: 100vh;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 42px 0 56px;
          overflow: hidden;
          text-align: center;
          color: #fffefa;
          font: 400 16px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
          background: radial-gradient(ellipse at 50% 41%, #1b3029 0, #0b1b19 44%, #050f0f 85%);
        }
        .ap404-brand {
          display: flex;
          align-items: center;
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -.063em;
        }
        .ap404-brand img { margin-right: 10px; border-radius: 10px; outline: 1px solid #fff2; }
        .ap404 span { color: var(--gold); }
        .ap404-screen {
          position: relative;
          display: grid;
          place-items: center;
          margin: clamp(40px, 7svh, 82px) 0 clamp(24px, 4svh, 52px);
        }
        .ap404-screen::before {
          content: "";
          position: absolute;
          inset: -22% 0;
          background: linear-gradient(#d9eeb50c 1px, transparent 1px),
                      linear-gradient(90deg, #d9eeb50c 1px, transparent 1px);
          background-size: clamp(19px, 2.2vw, 32px) clamp(19px, 2.2vw, 32px);
          mask-image: radial-gradient(ellipse, #000 16%, transparent 72%);
        }
        .ap404-trace {
          width: min(168vw, max(1020px, 100vw), 1380px);
          max-width: none;
          filter: drop-shadow(0 0 8px #f3c86c55);
        }
        .ap404 h1 {
          margin: 0 20px;
          font-size: clamp(35px, 4vw, 56px);
          font-weight: 760;
          letter-spacing: -.05em;
          line-height: 1.08;
          text-wrap: balance;
        }
        .ap404 h1 span { white-space: nowrap; }
        .ap404 p {
          margin: 18px 24px 30px;
          max-width: 43ch;
          color: #c5d1cb;
          font-size: clamp(16px, 1.45vw, 19px);
          line-height: 1.52;
          text-wrap: balance;
        }
        .ap404 a {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          min-height: 54px;
          padding: 14px 25px;
          border-radius: 15px;
          color: #121b16;
          background: #fffefa;
          font-weight: 700;
          letter-spacing: -.016em;
          text-decoration: none;
        }
        .ap404 a:focus-visible { outline: 3px solid var(--gold); outline-offset: 5px; }
        .ap404 a:hover { background: #f5ebc6; }
        @media (max-height: 550px) and (orientation: landscape) {
          .ap404 { padding: 20px 0; }
          .ap404-screen { margin: 10px 0; }
          .ap404-trace { width: min(96vw, 180svh); }
          .ap404 h1 { font-size: 30px; }
          .ap404 p { max-width: none; margin-block: 10px 16px; font-size: 15px; }
        }
        @media (prefers-reduced-motion: no-preference) {
          .ap404-signal { stroke-dasharray: 1; animation: ap404-draw linear both; }
          @keyframes ap404-draw {
            from { stroke-dashoffset: 1; opacity: 0; }
            2% { opacity: 1; }
            to { stroke-dashoffset: 0; }
          }
          .ap404 a { transition: background .2s, transform .2s; }
          .ap404 a:hover { transform: translateY(-2px); }
        }
      `}</style>
      <div className="ap404-brand" aria-label="Anest+">
        <Image src="/vitrine/v5/simbolo.webp" unoptimized width={40} height={40} alt="" />
        ANEST<span>+</span>
      </div>
      <div className="ap404-screen"><Capnograma /></div>
      <h1 aria-label="Erro 404. Essa página saiu de sala.">
        Essa página <span>saiu de sala.</span>
      </h1>
      <p>O endereço que você acessou não está disponível ou foi alterado.</p>
      <Link href="/" prefetch={false}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 12H4m7-7-7 7 7 7" />
        </svg>
        Voltar ao início
      </Link>
    </main>
  );
}
