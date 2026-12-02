"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./vitrine-home.module.css";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import {
  Menu,
  X,
  ArrowUpRight,
  Lock,
  Plus,
  ChevronRight,
  MessageCircle,
  CheckCircle2,
  Play,
  Activity,
  Settings2,
  QrCode,
  FileText,
  ShieldCheck,
  Droplets,
  Building2,
  ClipboardPen,
  ClipboardList,
  FileCheck2,
  EyeOff,
  HardDrive,
  Mail,
  type LucideIcon,
} from "lucide-react";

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

function SectionHeading({
  eyebrow,
  title,
  desc,
  children,
  headingLevel: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  desc?: string;
  children?: ReactNode;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <div className={styles.heading}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <Heading>{title}</Heading>
      {desc && <p className={styles.lead}>{desc}{children}</p>}
    </div>
  );
}

function FeatureCard({ title, desc, icon: Icon }: { title: string; desc: string; icon: LucideIcon }) {
  return (
    <div className={styles.feature}>
      <Icon size={20} strokeWidth={1.65} aria-hidden="true" />
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function TestimonialCard({ quote, author }: { quote: string; author: string }) {
  return (
    <figure className={styles.quote}>
      <blockquote>“{quote}”</blockquote>
      <figcaption>{author}</figcaption>
    </figure>
  );
}

function FAQCard({ title, desc }: { title: string; desc: string }) {
  return (
    <details className={styles.question}>
      <summary>{title}<Plus size={19} aria-hidden="true" /></summary>
      <p>{desc}</p>
    </details>
  );
}

function ScreenFrame({
  src,
  alt,
  width,
  height,
  sizes = "(max-width: 640px) 45vw, 260px",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
}) {
  return (
    <a className={styles.screen} href={src} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar: ${alt}`}>
      <figure>
        <Image src={src} alt="" width={width} height={height} sizes={sizes} />
        <figcaption>{alt}<ArrowUpRight size={15} aria-hidden="true" /></figcaption>
      </figure>
    </a>
  );
}

function VideoDemo() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-[28px] border border-[#B9963B]/20 bg-black shadow-[0_24px_80px_-36px_rgba(11,42,58,0.42)] sm:max-w-[320px] sm:rounded-[36px]">
      {!isPlaying ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="group relative block w-full cursor-pointer text-left"
          aria-label="Ver o Anest+ em ação"
        >
          <Image
            src="/screens/app-hero-case-summary.jpg"
            alt="Demonstração do Anest+ em uso"
            width={900}
            height={1600}
            className="max-h-[720px] w-full object-cover opacity-90 transition-opacity group-hover:opacity-70"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#B9963B] text-white shadow-2xl transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
              <Play size={34} className="ml-1" fill="currentColor" />
            </div>
          </div>

          <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-[#B9963B]/25 bg-[#FAFAF7]/95 p-3 text-zinc-950 shadow-lg backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4 sm:p-4">
  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A865F]">
    Veja em ação
  </p>
  <p className="mt-1 text-sm font-black leading-tight text-zinc-950 sm:text-base">
    Vídeo real do app.
  </p>
</div>
        </button>
      ) : (
        <video
          autoPlay
          controls
          playsInline
          preload="metadata"
          className="max-h-[720px] w-full object-contain"
        >
          <source
            src="https://assets.anestplus.com/videos/video-anestplus.mp4"
            type="video/mp4"
          />
        </video>
      )}
    </div>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [isHeaderSolid, setIsHeaderSolid] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const heroMediaRef = useRef<HTMLVideoElement | null>(null);
  const tensionLayerRef = useRef<HTMLDivElement | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnDesktop = () => { if (desktop.matches) setIsMenuOpen(false); };
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const watched = Array.from(mainRef.current?.querySelectorAll("[data-vitrine-review]") ?? []);
    const closing = mainRef.current?.querySelector("[data-vitrine-closing]");
    const handleScroll = () => {
      const headerOffset = 88;
      const heroBottom = heroRef.current?.getBoundingClientRect().bottom ?? window.innerHeight;
      const pastHero = heroBottom <= headerOffset;
      const reading = watched.some((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top < window.innerHeight && bottom > headerOffset;
      });
      const reachedClosing = (closing?.getBoundingClientRect().top ?? Infinity) < window.innerHeight;
      setIsHeaderSolid(pastHero);
      setShowStickyCta(pastHero && !reading && !reachedClosing);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const video = heroMediaRef.current;
    if (!hero || !video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const { top, bottom } = hero.getBoundingClientRect();
    let visible = top < window.innerHeight && bottom > 0;

    const syncPlayback = () => {
      if (visible && !document.hidden && !reduced.matches) {
        if (video.paused) void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(hero);
    document.addEventListener("visibilitychange", syncPlayback);
    reduced.addEventListener("change", syncPlayback);
    syncPlayback();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      reduced.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, []);

  const navLinks = [
    { href: "#produto", label: "Produto" },
    { href: "#como-funciona", label: "Como funciona" },
    { href: "#seguranca", label: "Segurança" },
    { href: "#faq", label: "FAQ" },
    { href: "#contato", label: "Contato" },
  ];

  const isLightHeader = isMenuOpen || isHeaderSolid;

  useGSAP(() => {
    const hero = heroRef.current;
    const tensionLayer = tensionLayerRef.current;
    if (!hero || !tensionLayer) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const words = gsap.utils.toArray<HTMLElement>(".hero-word", hero);
      const introItems = gsap.utils.toArray<HTMLElement>(".hero-intro-item", hero);

      gsap.set(words, { yPercent: 110, opacity: 0 });
      gsap.set(introItems, { y: 20, opacity: 0 });
      gsap.set(tensionLayer, { opacity: 1 });

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .to(tensionLayer, {
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          delay: 0.28,
        })
        .to(
          words,
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.055,
            ease: "expo.out",
          },
          "-=0.48",
        )
        .to(
          introItems,
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
          },
          "-=0.55",
        );
    });
    return () => media.revert();
  }, { scope: heroRef });

  return (
    <div className="min-h-screen bg-white text-zinc-950 selection:bg-[#162014] selection:text-white">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[110] focus:bg-white focus:px-3 focus:py-2">
        Ir para o conteúdo
      </a>
      {/* HEADER */}
<header
  onKeyDown={(event) => {
    if (!isMenuOpen || event.key !== "Escape") return;
    setIsMenuOpen(false);
    menuToggleRef.current?.focus();
  }}
  className={`fixed top-0 z-[100] w-full border-b transition-colors duration-300 print:hidden ${
    isMenuOpen
      ? "border-zinc-200 bg-white text-zinc-950"
      : isHeaderSolid
      ? "border-zinc-200/55 bg-white/58 text-zinc-950 backdrop-blur-md"
      : "border-white/10 bg-black/[0.08] text-white backdrop-blur-sm"
  }`}
>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
          <Link
            href="/"
            className={`flex items-center gap-3 ${
  isLightHeader ? "text-zinc-950" : "text-white"
}`}
          >
            <Image
              src="/brand/anest-symbol.png"
              alt="Logo do Anest+"
              width={44}
              height={44}
              className={`h-10 w-10 rounded-[10px] object-cover ring-1 sm:h-11 sm:w-11 ${
  isLightHeader ? "ring-zinc-200" : "ring-white/20"
}`}
              priority
            />
            <span className="text-[1.5rem] font-black tracking-[-0.06em] sm:text-[1.7rem]">
              ANEST<span className="text-[#B9963B]">+</span>
            </span>
          </Link>

          <nav
            className={`hidden items-center gap-5 text-[12px] font-bold uppercase tracking-wider xl:flex xl:gap-8 xl:text-[13px] ${
  isLightHeader ? "text-zinc-500" : "text-white/64"
}`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`transition-colors ${
  isLightHeader ? "hover:text-zinc-950" : "hover:text-white"
}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 xl:gap-3">
<Link
  href="/institucional"
  className={`hidden h-10 items-center rounded-xl border px-4 text-[13px] font-bold shadow-sm transition-all lg:inline-flex xl:px-5 ${
  isLightHeader
    ? "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
    : "border-white/14 bg-white/[0.07] text-white/80 hover:bg-white/[0.12] hover:text-white"
}`}
>
  Para Grupos e Hospitais
</Link>

<Link
  href="/pro/login"
  className={`hidden h-10 items-center whitespace-nowrap rounded-xl border px-4 text-[13px] font-bold shadow-sm transition-all lg:inline-flex xl:px-5 ${
  isLightHeader
    ? "border-[#B9963B]/25 bg-[#FAFAF7] text-zinc-800 hover:bg-[#F6F4EB]"
    : "border-[#D9C57D]/30 bg-[#D9C57D]/10 text-white hover:bg-[#D9C57D]/16"
}`}
>
  Conta Anest+
</Link>

<a
  href={OFFER_CODE_URL}
  target="_blank"
  rel="noopener noreferrer"
  className={`hidden h-10 items-center rounded-xl px-5 text-[13px] font-bold shadow-sm transition-all lg:inline-flex ${
  isLightHeader
    ? "bg-[#162014] text-white hover:bg-[#22331D]"
    : "border border-white/16 bg-white/[0.10] text-white hover:bg-white/[0.16]"
}`}
>
  Testar 7 dias grátis
</a>

            <button
              type="button"
              ref={menuToggleRef}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
              aria-controls="anest-mobile-menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`relative z-50 flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm xl:hidden ${
  isLightHeader
    ? "border-zinc-200 bg-white text-zinc-900"
    : "border-white/15 bg-white/10 text-white"
}`}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <nav
          id="anest-mobile-menu"
          aria-label="Navegação para celular"
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
          className={`fixed bottom-0 left-0 right-0 top-[68px] z-40 overflow-y-auto bg-white p-6 transition-[transform,opacity] duration-300 motion-reduce:transition-none sm:top-[72px] sm:p-8 xl:hidden ${
            isMenuOpen
              ? "pointer-events-auto translate-x-0 opacity-100"
              : "pointer-events-none translate-x-full opacity-0"
          }`}
        >
          <div className="flex flex-col gap-6 pt-2 text-2xl font-black text-zinc-900 sm:pt-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="transition-colors hover:text-[#B9963B]"
              >
                {link.label}
              </a>
            ))}
            <div className="my-2 h-px w-full bg-zinc-100" />
<Link
  href="/institucional"
  onClick={() => setIsMenuOpen(false)}
  className="text-lg text-zinc-500 transition-colors hover:text-zinc-900"
>
  Para grupos e serviços
</Link>

<Link
  href="/pro/login"
  onClick={() => setIsMenuOpen(false)}
  className="text-lg text-zinc-500 transition-colors hover:text-zinc-900"
>
  Acessar Conta Anest+
</Link>
          </div>

          <div className="space-y-4 pt-10">
            <a
              href={OFFER_CODE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center rounded-2xl bg-[#162014] text-base font-bold text-white"
            >
              Testar 7 dias grátis
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-base font-bold text-zinc-900"
            >
              Falar no WhatsApp
            </a>
          </div>
        </nav>
      </header>

      {showStickyCta && !isMenuOpen ? (
  <a
    href={OFFER_CODE_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 right-4 z-[90] flex h-12 items-center justify-center rounded-2xl bg-[#162014] text-sm font-black text-white shadow-xl shadow-black/20 transition-all lg:hidden"
  >
    Testar 7 dias grátis
  </a>
) : null}

      <main id="conteudo" ref={mainRef} inert={isMenuOpen}>
      {/* HERO */}
<section
  ref={heroRef}
  className="relative flex min-h-[94svh] overflow-hidden bg-[#08100d] px-5 pb-10 pt-28 text-white sm:px-6 md:min-h-[92svh] md:pt-32 lg:min-h-[92svh]"
>
  <div className="absolute inset-0">
<video
  ref={heroMediaRef}
  className="absolute inset-0 h-full w-full object-cover object-[86%_center] opacity-90 md:object-[76%_center] lg:object-[82%_center] xl:object-center"
  muted
  loop
  playsInline
  preload="none"
  poster="/screens/anest-hero-generated.png"
  aria-label="Ambiente de centro cirúrgico com monitorização anestésica"
>
  <source src="/videos/anest-hero-atmosphere.mp4" type="video/mp4" />
</video>
    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,8,6,0.94)_0%,rgba(4,8,6,0.76)_34%,rgba(4,8,6,0.24)_68%,rgba(4,8,6,0.48)_100%)]" />
    <div
      ref={tensionLayerRef}
      className="absolute inset-0 bg-[#050907] opacity-0"
      aria-hidden="true"
    />
  </div>

  <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-end pb-10 sm:pb-12 lg:items-center lg:pb-0">
    <div className="max-w-5xl">
      <div className="hero-intro-item flex flex-wrap gap-2">
        {[
          "Anest+ Pro · uso individual",
          "Criado por um anestesiologista",
          "Pré-anestésica, ficha e PDF",
        ].map((item) => (
          <span
            key={item}
            className="inline-flex items-center rounded-full border border-white/14 bg-white/[0.08] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E7D79A] backdrop-blur-md sm:px-4 sm:text-[11px]"
          >
            {item}
          </span>
        ))}
      </div>

      <h1 className="mt-5 max-w-5xl text-[clamp(2.35rem,5vw,5rem)] font-black leading-[0.98] tracking-tight text-white sm:mt-6">
  <span className="block">
    {["Uma", "anestesia", "bem", "conduzida"].map((word) => (
      <span
        key={word}
        className="mr-[0.16em] inline-block overflow-hidden pb-[0.08em]"
      >
        <span className="hero-word inline-block will-change-transform">
          {word}
        </span>
      </span>
    ))}
  </span>

  <span className="block">
  {["merece", "uma", "ficha", "à", "altura."].map((word) => (
    <span
      key={word}
      className="mr-[0.16em] inline-block overflow-hidden pb-[0.08em]"
    >
      <span className="hero-word inline-block text-[#E0CF8A] will-change-transform">
        {word}
      </span>
    </span>
  ))}
</span>
</h1>

<p className="hero-intro-item mt-4 max-w-2xl text-base leading-7 text-white/76 sm:text-lg sm:leading-8 md:text-xl">
  Da avaliação pré-anestésica ao registro do caso, o Anest+ Pro acompanha sua
  prática individual. Registre durante a anestesia e, na saída de sala,
  revise, assine e exporte o PDF.
</p>

      <div className="hero-intro-item mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={OFFER_CODE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 items-center justify-center rounded-2xl bg-white px-7 text-[15px] font-black text-[#111A0F] shadow-2xl shadow-black/20 transition-all hover:bg-[#F4E8C1] sm:text-base"
        >
          Testar 7 dias grátis
          <ChevronRight className="ml-2" size={18} />
        </a>

        <a
          href="#demonstracao"
          className="inline-flex h-14 items-center justify-center rounded-2xl border border-white/16 bg-white/[0.08] px-7 text-[15px] font-bold text-white backdrop-blur-md transition-all hover:bg-white/[0.14] sm:text-base"
        >
          Ver o app em uso
        </a>
      </div>

      <p className="hero-intro-item mt-5 text-sm leading-6 text-white/70">
        7 dias grátis com ANESTFRIEND. Depois, R$ 89,90/mês. Cancelamento pela App Store.
      </p>
    </div>
  </div>

</section>

      {/* PROVA REAL DO APP */}
      <section id="demonstracao" data-vitrine-review className={styles.section}>
        <div className={`${styles.wrap} ${styles.split} ${styles.demo}`}>
          <div>
            <SectionHeading
              title="Veja o Anest+ funcionando antes de baixar."
              desc="O vídeo real do app mostra a criação da ficha na prática, com telas, fluxos e recursos que sustentam o registro anestésico durante o caso."
            />
            <p className={styles.note}>Disponível para iPhone e iPad.</p>
            <p className={styles.note}>
              Quer ver mais do app em uso real? No{" "}
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>Instagram do Anest+</a>{" "}
              você encontra vídeos curtos mostrando telas, fluxos e recursos do Anest+ na prática.
            </p>
          </div>
          <VideoDemo />
        </div>
      </section>

      <section className={styles.proof} aria-label="Registros anestésicos e hospitais">
        <div className={`${styles.wrap} ${styles.proofInner}`}>
          <div className={styles.proofMetric}>
            <p><strong>Mais de 15 mil</strong></p>
            <p>Fichas anestésicas registradas no Anest+ em uso individual e institucional.</p>
          </div>
          <div className={styles.proofHospitals}>
            <p>Presente na rotina dos centros cirúrgicos</p>
            <div className={styles.hospitalLogos}>
              <Image src="/brand/logo-hgvc2.png" alt="HGVC" width={320} height={110} sizes="126px" />
              <Image src="/brand/logo-afranio-peixoto2.png" alt="Hospital Afrânio Peixoto" width={320} height={110} sizes="112px" />
            </div>
          </div>
        </div>
      </section>

      <section id="como-funciona" className={styles.section} data-vitrine-review>
        <div className={styles.wrap}>
          <div className={styles.split}>
            <div>
              <SectionHeading
                eyebrow="Antes da sala"
                title="A avaliação pré-anestésica prepara o próximo passo."
                desc="Registre história, exame físico, via aérea, exames complementares e planejamento. Ao concluir, gere o PDF da avaliação ou use os dados principais para iniciar a ficha anestésica."
              />
              <div className={styles.features}>
                <FeatureCard icon={ClipboardList} title="Avaliação guiada" desc="Dados clínicos e contexto do paciente organizados em etapas para apoiar sua avaliação." />
                <FeatureCard icon={Activity} title="Escores e pontos de atenção" desc="Consulte escores como STOP-Bang, Apfel, RCRI, ARISCAT, CFS e DASI, além de pontos de atenção para SAOS, NVPO, TEV, aspiração, jejum e uso de GLP-1/GIP." />
                <FeatureCard icon={FileText} title="PDF ou início da ficha" desc="Exporte a avaliação como documento próprio ou aproveite os dados já registrados no caso anestésico." />
              </div>
              <p className={styles.note}>Os escores e alertas são recursos de apoio e não substituem a avaliação clínica.</p>
            </div>
            <div className={styles.phonePair}>
              <ScreenFrame src="/screens/pre-anestesica-resumo.png" alt="Resumo da avaliação pré-anestésica" width={1206} height={2622} />
              <ScreenFrame src="/screens/pre-anestesica-escores-alertas.png" alt="Escores e alertas da avaliação pré-anestésica" width={1206} height={2622} />
            </div>
          </div>
          <div className={styles.residency}>
            <SectionHeading
              eyebrow="Acesso para residência médica"
              title="Acesso gratuito à pré-anestésica para residentes"
              headingLevel="h3"
              desc="Acesso individual à pré-anestésica, vinculado à Conta Anest+ e sujeito à validação do vínculo com residência reconhecida pela SBA ou pelo MEC. Não inclui os demais recursos do Pro."
            >
              {" "}<a className={styles.inlineLink} href="#faq">Veja os documentos necessários no FAQ.</a>
            </SectionHeading>
            <a href={RESIDENCY_ACCESS_EMAIL_URL} className={styles.button}><Mail size={17} aria-hidden="true" /> Solicitar acesso</a>
          </div>
        </div>
      </section>

      <section id="produto" className={`${styles.section} ${styles.linen}`} data-vitrine-review>
        <div className={`${styles.wrap} ${styles.reverseSplit}`}>
          <div>
            <SectionHeading
              title="Abra o caso com os dados essenciais no lugar"
              desc="Identifique paciente, hospital e procedimento, registre a técnica e confira as informações iniciais. Quando disponível, a leitura auxiliar ajuda no preenchimento dos dados, sempre com conferência antes de salvar."
            />
            <ul className={styles.checklist}>
              {[
                "Paciente e prontuário",
                "ASA, técnica e procedimento",
                "Hospital, plano e identificação",
                "Alergias e observações iniciais",
                "Horário de início do caso",
                "Leitura auxiliar de dados iniciais",
              ].map((item) => <li key={item}><CheckCircle2 size={17} aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
          <div className={styles.singlePhone}>
            <ScreenFrame src="/screens/produto-novo-caso.jpg" alt="Criação de novo caso no Anest+" width={1206} height={2622} sizes="245px" />
          </div>
        </div>
      </section>

      <section className={styles.section} data-vitrine-review>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <SectionHeading
              title="Da monitorização à evolução, cada detalhe no lugar certo"
              desc="Durante a anestesia, o Anest+ ajuda a registrar sinais, parâmetros, fluidos, fármacos e evolução com poucos toques, mantendo a ficha organizada enquanto sua atenção permanece no paciente e na condução clínica — sem deixar para reconstruir o caso no final."
            />
            <div className={styles.features}>
              <FeatureCard icon={Activity} title="Monitorização traduzida em registro" desc="Frequência, pressão e demais parâmetros acompanham o caso com atualizações rápidas, mantendo o registro coerente com a hemodinâmica observada." />
              <FeatureCard icon={Settings2} title="Parâmetros na mesma tela" desc="Monitores, gases, acessos, alergias e ajustes ficam acessíveis para preservar contexto e reduzir perda de informação." />
              <FeatureCard icon={Droplets} title="Fluidos com distribuição automática" desc="Informe o volume administrado e deixe o app organizar a distribuição na ficha, mantendo o balanço mais claro e proporcional." />
              <FeatureCard icon={ClipboardPen} title="Evolução construída durante o caso" desc="Registre indução, manutenção, intercorrências e destino enquanto o caso acontece, sem depender da memória no final." />
              <FeatureCard icon={ShieldCheck} title="Fármacos com dose e via" desc="As medicações ficam registradas com dose, via e sequência, facilitando conferência, revisão e leitura do documento final." />
              <FeatureCard icon={CheckCircle2} title="Eventos e intercorrências" desc="Preserve os acontecimentos relevantes e as decisões tomadas ao longo da anestesia." />
            </div>
          </div>
          <div className={styles.phonePair}>
            <ScreenFrame src="/screens/produto-descricao.jpg" alt="Descrição da anestesia no Anest+" width={1206} height={2458} />
            <ScreenFrame src="/screens/produto-farmacos.jpg" alt="Fármacos organizados na ficha anestésica do Anest+" width={1206} height={2464} />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.linen}`} data-vitrine-review>
        <div className={`${styles.wrap} ${styles.reverseSplit}`}>
          <div>
            <SectionHeading
              eyebrow="Ao finalizar o caso"
              title="Finalize com uma ficha à altura da sua anestesia"
              desc="Despertar, transferência, passagem e organização da sala já disputam sua atenção no fim do procedimento. A ficha não precisa ser mais uma carga mental nesse momento. Como o registro foi construído ao longo do caso, revisão, assinatura, validação e exportação ficam mais diretas na saída de sala."
            />
            <div className={styles.features}>
              <FeatureCard icon={FileCheck2} title="Confira e assine" desc="Revise os dados e a sequência do caso antes de aplicar a assinatura eletrônica avançada." />
              <FeatureCard icon={FileText} title="Exporte o PDF" desc="Imprima ou encaminhe a ficha conforme a rotina e a guarda definidas pelo hospital ou serviço." />
            </div>
          </div>
          <div className={styles.document}>
            <ScreenFrame src="/screens/app-pdf-final.jpg" alt="Ficha anestésica finalizada em PDF no Anest+" width={1206} height={1694} sizes="(max-width: 760px) 85vw, 410px" />
          </div>
        </div>
      </section>

      <section className={styles.section} data-vitrine-review>
        <div className={styles.wrap}>
          <div className={styles.accountIntro}>
            <div>
              <SectionHeading
                eyebrow="Conta Anest+"
                title="Do app ao computador, pronto para a rotina do hospital"
                desc="No Pro, você escolhe se deseja sincronizar fichas anestésicas e avaliações pré-anestésicas com a Conta Anest+. Consulte, baixe ou imprima os documentos enviados e encaminhe os PDFs conforme a rotina do hospital. As cópias sincronizadas ficam disponíveis por até 30 dias, sem apagar o registro mantido no aparelho."
              />
              <Link href="/pro/login" className={styles.button}>Acessar Conta Anest+ <ChevronRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className={styles.features}>
              <FeatureCard icon={FileText} title="Documentos recentes" desc="Consulte fichas anestésicas e avaliações pré-anestésicas enviadas recentemente à sua conta." />
              <FeatureCard icon={ClipboardList} title="Busca rápida" desc="Localize a ficha certa por nome do paciente ou número do prontuário, sem vasculhar arquivos soltos." />
              <FeatureCard icon={HardDrive} title="Download pelo computador" desc="Baixe PDFs para impressão, revisão ou envio ao sistema utilizado pelo hospital." />
              <FeatureCard icon={EyeOff} title="Disponibilidade temporária" desc="A cópia sincronizada fica disponível por até 30 dias na Conta Anest+. A ficha original permanece salva no dispositivo." />
            </div>
          </div>
          <div className={styles.accountScreens}>
            <ScreenFrame src="/screens/conta-fichas-anestesicas.png" alt="Fichas anestésicas com filtro por período" width={1440} height={1120} sizes="(max-width: 760px) 93vw, 540px" />
            <ScreenFrame src="/screens/conta-pre-anestesicas.png" alt="Pré-anestésicas com filtro por período de exportação" width={1440} height={1120} sizes="(max-width: 760px) 93vw, 540px" />
          </div>
          <p className={styles.note}>O filtro por período usa a data do procedimento nas fichas anestésicas e a data de exportação nas avaliações pré-anestésicas. Capturas de uma conta de demonstração com dados fictícios.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.linen}`} data-vitrine-review>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <SectionHeading
              eyebrow="Recursos de apoio"
              title="Atalhos para padronizar sua rotina sem engessar sua prática"
              desc="Prepare os hospitais onde atua e os modelos que usa com frequência. Ajuste o preenchimento ao seu jeito de trabalhar, preservando as particularidades de cada caso."
            />
            <div className={styles.features}>
              <FeatureCard icon={Building2} title="Hospitais salvos" desc="Mantenha identidade, nome e logotipo dos locais onde você atua prontos para aparecer no documento final." />
              <FeatureCard icon={ClipboardPen} title="Descrição dinâmica" desc="Use textos-base para iniciar uma descrição bem estruturada, preservando espaço para as nuances de cada caso." />
              <FeatureCard icon={Settings2} title="Presets próprios" desc="Salve estruturas de técnicas, medicamentos e parâmetros que refletem sua prática e seus protocolos." />
              <FeatureCard icon={Activity} title="Grades de monitorização" desc="Monte modelos de acompanhamento compatíveis com diferentes técnicas, durações e necessidades de registro." />
              <FeatureCard icon={QrCode} title="Passagem via QR Code" desc="Compartilhe dados de casos em andamento de forma rápida quando houver necessidade de continuidade ou passagem." />
            </div>
          </div>
          <div className={styles.singlePhone}>
            <ScreenFrame src="/screens/produto-protocolos.jpg" alt="Tela de protocolos do Anest+" width={1206} height={2622} sizes="245px" />
          </div>
        </div>
      </section>

      <section className={styles.section} data-vitrine-review>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <SectionHeading
              title="Seus plantões e valores em um só lugar"
              desc="No Anest+ Pro, organize os próximos plantões, acompanhe recorrências e veja valores recebidos e pendentes por hospital. Sua agenda permanece organizada no aparelho e disponível para acompanhar sua rotina profissional."
            />
            <ul className={styles.checklist}>
              {["Agenda de plantões", "Recorrências configuráveis", "Atividades por hospital", "Valores recebidos e pendentes"].map((item) => (
                <li key={item}><CheckCircle2 size={17} aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </div>
          <div className={styles.phonePair}>
            <ScreenFrame src="/screens/produto-calendario.jpg" alt="Calendário de plantões no Anest+" width={1206} height={2622} />
            <ScreenFrame src="/screens/produto-financeiro.jpg" alt="Acompanhamento financeiro no Anest+ Pro" width={1290} height={2796} />
          </div>
        </div>
      </section>

      <section id="problema" className={`${styles.section} ${styles.linen}`}>
        <div className={`${styles.wrap} ${styles.editorialSplit} ${styles.origin}`}>
          <SectionHeading eyebrow="Criado por um anestesiologista" title="Feito por quem sabe que anestesia é controle fino, não improviso." />
          <p>O Anest+ nasceu no centro cirúrgico, da necessidade de registrar os detalhes do caso entre indução, manutenção, despertar e passagem. Essa experiência orienta a organização das telas e do registro, respeitando o jeito como o caso acontece.</p>
        </div>
      </section>

      <section id="seguranca" className={`${styles.section} ${styles.dark}`}>
        <div className={styles.wrap}>
          <div className={styles.editorialSplit}>
            <div>
              <SectionHeading
                eyebrow="Segurança e privacidade"
                title="Precisão no cuidado. Rigor no registro."
                desc="Registro local, autenticação e bloqueio por inatividade ajudam a proteger o acesso aos dados. A assinatura eletrônica avançada e o validador apoiam a conferência da integridade do PDF final."
              />
              <p className={styles.securityNote}>O Anest+ organiza o registro e gera um documento técnico mais claro, mas não ocupa o lugar do julgamento clínico, da vigilância anestésica nem da guarda definitiva pelo hospital ou serviço responsável.</p>
            </div>
            <div className={styles.features}>
              <FeatureCard icon={HardDrive} title="Registro no aparelho" desc="A ficha é criada e atualizada no dispositivo, mantendo o uso rápido durante o caso e reduzindo dependência de conexão no intraoperatório." />
              <FeatureCard icon={Lock} title="Proteção de acesso" desc="O Anest+ Pro bloqueia o acesso após inatividade. Desbloqueie com Face ID, Touch ID ou o código do aparelho, conforme a configuração." />
              <FeatureCard icon={ShieldCheck} title="Assinatura eletrônica avançada" desc="Após confirmação por Face ID, Touch ID ou código do aparelho, o PDF recebe informações técnicas que vinculam autoria, momento da assinatura e conteúdo assinado." />
              <FeatureCard icon={EyeOff} title="Backup protegido por senha" desc="Crie uma cópia criptografada dos dados do app e guarde o arquivo e a senha. O backup é separado da Conta Anest+ e não inclui os PDFs originais. Mantenha o arquivo de backup e a senha em locais seguros e separados." />
            </div>
          </div>
          <div className={styles.securityValidation}>
            <p>No validador do Anest+, confira as informações técnicas da assinatura e a integridade do PDF exportado.</p>
            <Link href="/validar" className={styles.button}>Validar uma ficha <ChevronRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.editorialSplit}`}>
          <SectionHeading title="Quem usa o Anest+ conta a experiência." />
          <div className={styles.quotes}>
            <TestimonialCard quote="O maior ganho foi chegar ao fim do caso com a ficha praticamente pronta para revisar e exportar." author="Daniel M. — Anestesiologista" />
            <TestimonialCard quote="A leitura final ficou mais clara. Fármacos, horários e descrição aparecem organizados, sem depender da correria do papel." author="Isabela T. — Anestesiologista" />
            <TestimonialCard quote="No plantão, o app ajudou a manter o registro do caso em ordem sem mudar a forma como conduzo a anestesia." author="Iago G. — Anestesiologista" />
          </div>
        </div>
      </section>

      <section id="faq" className={`${styles.section} ${styles.linen}`} data-vitrine-review>
        <div className={`${styles.wrap} ${styles.editorialSplit}`}>
          <SectionHeading eyebrow="Dúvidas frequentes" title="Respostas diretas sobre uso e rotina" />
          <div className={styles.faq}>
            <FAQCard title="O Anest+ toma o lugar da ficha de papel do hospital?" desc="O Anest+ organiza o registro anestésico e gera um PDF claro, legível e assinável. Em ambientes institucionais, o uso deve seguir a rotina definida pelo hospital ou serviço." />
            <FAQCard title="E se meu hospital já usa prontuário eletrônico?" desc="O Anest+ não tenta ocupar o lugar do sistema do hospital. Ele apoia a criação da ficha anestésica e a geração do PDF quando o serviço precisa imprimir, baixar, anexar ou encaminhar o arquivo." />
            <FAQCard title="Vou perder tempo olhando para a tela durante o caso?" desc="A proposta é acompanhar o caso com interações rápidas e poucos toques. O app foi pensado para registrar sem tirar o foco da condução anestésica." />
            <FAQCard title="Funciona sem internet durante o caso?" desc="Sim. A ficha principal é criada e atualizada no dispositivo. A conexão entra nos recursos que dependem de conta, sincronização, validação ou acesso web." />
            <FAQCard title="Onde e por quanto tempo ficam salvas minhas fichas?" desc="O registro principal fica salvo no dispositivo. Com a sincronização ativada, uma cópia fica disponível na Conta Anest+ por até 30 dias para revisão, download ou impressão. Depois desse prazo, a cópia web é removida da infraestrutura do Anest+." />
            <FAQCard title="A pré-anestésica toma o lugar da avaliação clínica?" desc="Não. A pré-anestésica do Anest+ Pro organiza dados, escores, alertas e pontos de atenção como apoio à avaliação. A interpretação e a validação permanecem sob responsabilidade do profissional." />
            <FAQCard title="Como solicitar o acesso gratuito pela residência?" desc="Primeiro, crie sua Conta Anest+ usando o mesmo e-mail que será informado na solicitação. Depois, envie para anestplus@outlook.com seu nome, e-mail da conta, CRM, cidade, estado, núcleo de residência e comprovante de vínculo com programa reconhecido pela SBA ou pelo MEC. Após a validação, o acesso ao módulo de avaliação pré-anestésica será vinculado individualmente à sua conta pelo período autorizado. Essa modalidade não libera os demais recursos do Anest+ Pro." />
            <FAQCard title="Como funciona a assinatura eletrônica avançada?" desc="Antes de assinar, o profissional autentica no dispositivo. Depois, o Anest+ aplica uma camada técnica ao PDF com autoria, assinatura e conteúdo assinado, permitindo conferência posterior pelo validador do site." />
            <FAQCard title="Como funciona o teste de 7 dias grátis?" desc="Use o código ANESTFRIEND no resgate pela App Store para ativar 7 dias grátis e testar o Anest+ em um plantão real. Depois, a assinatura segue pela App Store e pode ser cancelada por lá." />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.closing}`} data-vitrine-closing>
        <div className={`${styles.wrap} ${styles.editorialSplit}`}>
          <SectionHeading
            eyebrow="Criado para quem vive a anestesia com rigor"
            title={<>Teste o Anest+ em um plantão real.<br />Finalize com uma ficha à altura da sua anestesia.</>}
          />
          <div>
            <p>Conheça o app na sua prática e avalie como ele se encaixa no seu jeito de trabalhar.</p>
            <p className={styles.offer}><strong>ANESTFRIEND</strong> Ative 7 dias grátis e teste em um plantão real. Depois, R$ 89,90/mês.</p>
            <p className={styles.note}>Cancele quando quiser pela App Store.</p>
            <div className={styles.ctaLinks}>
              <a href={OFFER_CODE_URL} target="_blank" rel="noopener noreferrer" className={styles.button}>Testar 7 dias grátis</a>
              <a href={APPSTORE_URL} target="_blank" rel="noopener noreferrer" className={styles.outlineButton}>Ver na App Store</a>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.linen}`}>
        <div className={`${styles.wrap} ${styles.institutional}`}>
          <SectionHeading
            eyebrow="Para equipes"
            title="Coordena um grupo ou serviço de anestesiologia?"
            desc="Conheça o fluxo institucional do Anest+ para padronizar fichas, presets, assinatura, produção e conferência em uma rotina de equipe."
          />
          <Link href="/institucional" className={styles.button}>Ver solução para grupos e serviços <ChevronRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section id="contato" className={styles.section}>
        <div className={`${styles.wrap} ${styles.editorialSplit}`}>
          <SectionHeading eyebrow="Contato" title="Fale com o Anest+" desc="Tire dúvidas, envie feedbacks ou peça suporte direto para nossa equipe." />
          <div className={styles.contact}>
            <a href={`mailto:${EMAIL}`}>
              <Mail size={21} aria-hidden="true" />
              <div><h3>E-mail</h3><p>Parcerias e solicitações formais.</p><span>{EMAIL}</span></div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={21} aria-hidden="true" />
              <div><h3>WhatsApp</h3><p>Dúvidas rápidas, sugestões e suporte.</p><span>(71) 99228-8755</span></div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      </main>

      <footer inert={isMenuOpen} className="border-t border-zinc-200/70 bg-white px-5 py-6 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-center text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            © {new Date().getFullYear()} Anest+. Todos os direitos reservados.
          </p>

          <div className="flex items-center justify-center gap-4 sm:justify-end">
            <Link
              href="/termos"
              className="transition-colors hover:text-zinc-900"
            >
              Termos de Uso
            </Link>
            <span className="text-zinc-300">•</span>
            <Link
              href="/privacidade"
              className="transition-colors hover:text-zinc-900"
            >
              Política de Privacidade
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
