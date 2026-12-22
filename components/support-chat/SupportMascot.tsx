"use client";

import { memo, useEffect, useRef } from "react";
import styles from "./SupportMascot.module.css";

const FIRST_WAVE_MS = 30_000;
const REPEAT_MS = 10 * 60_000;

// O relógio só avança com o botão visível. A pausa preserva o tempo restante.
export const SupportMascot = memo(function SupportMascot({ open }: { open: boolean }) {
  const icon = useRef<SVGSVGElement>(null);
  const remaining = useRef(FIRST_WAVE_MS);

  useEffect(() => {
    const svg = icon.current;
    if (!svg || open || !window.matchMedia) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let deadline = 0;

    function pause() {
      svg?.removeAttribute("data-wave");
      if (timer === undefined) return;
      window.clearTimeout(timer);
      timer = undefined;
      remaining.current = Math.max(0, deadline - performance.now());
    }

    function sync() {
      if (document.hidden || motion.matches) {
        pause();
        return;
      }
      if (timer !== undefined) return;

      deadline = performance.now() + remaining.current;
      timer = window.setTimeout(() => {
        if (document.hidden || motion.matches) {
          pause();
          return;
        }
        timer = undefined;
        svg?.setAttribute("data-wave", "");
        remaining.current = REPEAT_MS;
        sync();
      }, remaining.current);
    }

    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pagehide", pause);
    window.addEventListener("pageshow", sync);
    motion.addEventListener?.("change", sync);
    sync();
    return () => {
      pause();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pagehide", pause);
      window.removeEventListener("pageshow", sync);
      motion.removeEventListener?.("change", sync);
    };
  }, [open]);

  return (
    <svg
      ref={icon}
      className={styles.mascot}
      width="56"
      height="56"
      viewBox="0 0 1024 1024"
      aria-hidden="true"
      focusable="false"
      fill="#89a272"
      stroke="#486137"
      strokeWidth="2.2"
      strokeLinejoin="round"
      strokeLinecap="round"
      onAnimationEnd={event => event.currentTarget.removeAttribute("data-wave")}
    >
      {/* Tecido e mangas */}
      <g transform="translate(211 635)">
        <g className={styles.biceps} transform="scale(1,1)">
          <path fill="#364b24" d="M-63 -5Q-135 174 -67 236C-22 279 71 266 75 191L88 58Z"/>
        </g>
      </g>
      <path fill="#364b24" d="M735 695L856 658Q902 815 868 852C844 896 767 879 735 829Z"/>
      <path fill="#687e48" d="M115 678Q103 698 146 702L275 754Z M865 679Q875 699 838 701L756 745Z"/>
      <path d="M377 396L374 434Q374 445 355 451C298 470 224 485 188 533Q172 551 114 678Q174 689 224 711Q270 731 279 755L248 996H740L754 726L866 680Q831 593 803 550C760 481 691 470 636 452L610 441L598 389Z"/>
      <path d="M265 551Q294 596 298 742M756 567L753 753" fill="none" stroke="#5e7841" strokeWidth="7"/>
      <path fill="#586f3b" d="M342 455Q494 604 607 495Q632 472 639 453L613 445L595 382L380 381L368 447Z"/>
      <path fill="#354a24" d="M378 392L369 448C451 537 586 534 615 445L600 384Z"/>
      {/* Touca, rosto e máscara */}
      <g transform="translate(509 424)">
        <g className={styles.head} transform="rotate(0)">
          <g transform="translate(-509 -424)">
            <path fill="#2c421d" d="M319 219L682 209C689 307 669 406 575 438L432 430Q320 397 319 219Z"/>
            <path fill="#ead6b4" d="M361 191Q355 278 380 392L501 441L637 398Q669 280 661 192Q493 124 361 191Z"/>
            <path d="M319 222C332 129 339 74 417 52C463 37 557 38 604 55C676 81 674 143 684 217C621 161 410 159 319 222Z"/>
            <path d="M359 204Q522 147 661 205" fill="none" stroke="#fff1d4" strokeWidth="2"/>
            <path fill="#566b35" d="M680 226C717 248 697 343 661 345Q681 290 680 226"/>
            <g fill="#363f25" stroke="#fcf1d5">
              <circle cx="449" cy="261" r="27"/><circle cx="589" cy="261" r="27"/>
            </g>
            <path stroke="#e5edd3" d="M337 259L392 306C510 275 505 269 640 306L679 257L676 293L650 320L638 391C561 506 410 466 378 390L379 320L337 288Z"/>
            <ellipse cx="315" cy="283" rx="35" ry="61" fill="#586c35" transform="rotate(-4 315 283)"/>
            <ellipse cx="308" cy="284" rx="17" ry="34" fill="#344920"/>
          </g>
        </g>
      </g>
      {/* O braço de apoio mantém o aparelho na mesma posição */}
      <path fill="#5d703a" d="M701 739L824 751C891 759 891 899 809 878L671 848Z"/>
      <path fill="#4a5e2d" d="M706 727C767 739 752 880 675 851L647 832Z"/>
      <path fill="#303c26" stroke="#172614" d="M525 569H657Q678 569 674 593L634 804Q630 826 610 826H466Q448 826 452 806L503 585Q507 569 525 569Z"/>
      <circle fill="#546a35" stroke="#172614" cx="584" cy="614" r="14"/>
      <path fill="#354b23" stroke="#243617" d="M661 693L665 669C681 662 707 711 718 750C732 810 690 856 646 841L575 814L581 693Z"/>
      <g fill="#596b37" stroke="#243617">
        <rect x="574" y="702" width="123" height="36" rx="18" transform="rotate(12 635 720)"/>
        <rect x="566" y="746" width="118" height="36" rx="18" transform="rotate(17 625 764)"/>
        <rect x="565" y="788" width="102" height="35" rx="17" transform="rotate(20 616 806)"/>
      </g>
      {/* Cotovelo, antebraço, punho e dedos da mão direita */}
      <g className={styles.elbow} transform="translate(194,814)">
        <g className={styles.forearm} transform="rotate(82)">
          <path fill="#5d703a" stroke="#334623" d="M-66 -4C-70 84 56 89 66 5L53 -198H-54Z"/>
          <path fill="#4b5e2d" stroke="#354822" d="M-60 -184C-60 -133 63 -133 63 -184L60 -202Q-2 -230 -56 -202Z"/>
          <g transform="translate(0 -198)">
            <g className={styles.wrist} transform="rotate(-6)">
              <g className={styles.fold} transform="scale(1,1)">
                <path fill="#354b24" stroke="#26391a" d="M-46 3C-77 -30 -113 -83 -105 -115Q-100 -124 -55 -110L40 -109Q86 -49 48 -5C23 41 -30 34 -46 3Z"/>
              </g>
              <g className={styles.glove} transform="scale(1,1)">
                <path fill="#374c25" stroke="#293b1b" d="M-47 13C-65 -4 -78 -40 -75 -93Q-16 -113 67 -92C78 -51 65 -3 46 13Q5 35 -47 13Z"/>
                <g stroke="#26391b" fill="#596e38">
                  <g className={styles.index} transform="translate(37,-68) rotate(2) scale(0,0)">
                    <rect x="-17" y="-112" width="34" height="131" rx="17"/>
                  </g>
                  <g className={styles.thumb} transform="translate(37,-56) rotate(30) scale(0,0)">
                    <rect x="-18" y="-93" width="36" height="112" rx="18"/>
                  </g>
                  <g className={styles.pinky} transform="translate(-58,-59) rotate(4) scale(1,1)">
                    <rect x="-18" y="-119" width="36" height="138" rx="18"/>
                  </g>
                  <g className={styles.ring} transform="translate(-15,-56) rotate(4) scale(1,0.92)">
                    <rect x="-18" y="-116" width="36" height="134" rx="18"/>
                  </g>
                  <g className={styles.middle} transform="translate(30,-58) rotate(3) scale(1,0.66)">
                    <rect x="-18" y="-122" width="36" height="140" rx="18"/>
                  </g>
                </g>
                <g className={styles.palm} opacity="0">
                  <path fill="#596e38" stroke="none" d="M-74 -92L71 -91Q73 -69 75 -58Q67 -7 40 8Q0 24 -43 10Q-72 -13 -74 -92Z"/>
                  <path fill="none" stroke="#41562b" strokeWidth="5" d="M44 -69Q9 -59 6 -27M-50 -64Q-24 -73 -5 -65"/>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
});
