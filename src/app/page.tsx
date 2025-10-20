"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

// ✅ Put this file at: app/page.tsx (Next.js 13+ with the App Router)
// No external libraries required. Entire UI, animations, and styles live here.
// Theme: Vietnamese Women's Day (20/10) — romantic, celebratory, playful.

export default function Page() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [typed, setTyped] = useState<string>("");

  // 💘 Love day counter (from 03/02/2025 — dd/MM/yyyy)
  // Note: JS months are 0-based, so 1 = February
  const START_DATE = useMemo(() => new Date(2025, 1, 3, 0, 0, 0), []);
  const [daysTogether, setDaysTogether] = useState<number>(0);

  // 🎉 Burst pieces when clicking the bouquet
  const [bursts, setBursts] = useState<{ id: number; tx: number; ty: number; rot: number; t: number; char: string }[]>([]);

  const message =
    "Chúc mừng 20/10, em yêu của anh! Cảm ơn em vì đã luôn dịu dàng, kiên nhẫn và lan toả yêu thương. Chúc em mỗi ngày đều rạng rỡ như nắng, gặp điều may mắn và luôn được ôm trong vòng tay bình yên của anh. Yêu em rất nhiều!";

  // Floating hearts background (ambient)
  const HEART_COUNT = 28;
  const hearts = useMemo(
    () =>
      new Array(HEART_COUNT).fill(0).map((_, i) => ({
        id: i,
        left: Math.random() * 100, // vw
        size: 12 + Math.random() * 26, // px
        duration: 12 + Math.random() * 18, // s
        delay: -Math.random() * 20, // s
        drift: (Math.random() - 0.5) * 40, // px left/right
        rotate: (Math.random() - 0.5) * 60, // deg
        emoji: Math.random() > 0.5 ? "💗" : Math.random() > 0.5 ? "💖" : "💞",
      })),
    []
  );

  // ⌨️ Typewriter effect for the love letter
  useEffect(() => {
    let i = 0;
    const speed = 22;
    const t = setInterval(() => {
      const nextChar = message[i];
      if (nextChar !== undefined) {
        setTyped((prev) => prev + nextChar);
        i++;
      } else {
        clearInterval(t);
      }
    }, speed);
    return () => clearInterval(t);
  }, []);

  // 🗓️ Compute days together; update hourly to be safe
  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const ms = now.getTime() - START_DATE.getTime();
      const days = Math.floor(ms / (1000 * 60 * 60 * 24));
      setDaysTogether(Math.max(0, days));
    };
    calc();
    const id = setInterval(calc, 60 * 60 * 1000);
    return () => clearInterval(id);
  }, [START_DATE]);

  // 🌸 Bouquet click = confetti hearts & petals
  const onBouquetClick = () => {
    const pieces = 16 + Math.floor(Math.random() * 12);
    const chars = ["💗", "💖", "💞", "🌸", "🌷", "🌺", "✨"];
    const arr = new Array(pieces).fill(0).map((_, i) => ({
      id: Date.now() + i,
      tx: (Math.random() - 0.5) * 380,
      ty: -60 - Math.random() * 260,
      rot: (Math.random() - 0.5) * 360,
      t: 900 + Math.random() * 900,
      char: chars[Math.floor(Math.random() * chars.length)],
    }));
    setBursts(arr);
    // Auto clear after max animation
    setTimeout(() => setBursts([]), 2000);
  };

  return (
    <div ref={rootRef} className="wrap">
      {/* Decorative animated gradient blobs */}
      <div className="bg-blob bg-blob-1" />
      <div className="bg-blob bg-blob-2" />
      <div className="bg-blob bg-blob-3" />

      {/* Floating hearts background */}
      <div className="floating-layer" aria-hidden>
        {hearts.map((h) => (
          <div
            suppressHydrationWarning
            key={h.id}
            className="float-heart"
            style={{
              left: `${h.left}vw`,
              fontSize: `${h.size}px`,
              animationDuration: `${h.duration}s`,
              animationDelay: `${h.delay}s`,
              // @ts-expect-error custom props for styled-jsx
              "--drift": `${h.drift}px`,
              transform: `rotate(${h.rotate}deg)`,
            }}
          >
            {h.emoji}
          </div>
        ))}
      </div>

      {/* Card */}
      <main className={`card show`}>
        <div className="ribbon">20 / 10</div>

        <h1 className="title">
          Chúc mừng 20/10, <span className="highlight">em yêu</span> 💐
        </h1>
        <p className="subtitle">Chúc em luôn xinh đẹp, hạnh phúc và được yêu thương mỗi ngày.</p>

        {/* 💞 Love counter */}
        <section className="counter" aria-live="polite">
          <div className="counter-chip" title="Đếm từ 03/02/2025">
            <span className="chip-emoji">⏳</span>
            <span className="chip-text">Mình đã bên nhau</span>
            <strong className="chip-num">{daysTogether}</strong>
            <span className="chip-unit">ngày</span>
          </div>
          <div className="since">Từ ngày 03/02/2025 đến hôm nay</div>
        </section>

        <div className="content-row">
          {/* Left: Letter */}
          <div className="letter">
            <p className="typewriter" aria-live="polite">
              {typed}
            </p>
          </div>

          {/* Right: A beautiful bouquet */}
          <button className="bouquet-wrap" aria-label="Bó hoa tặng em — bấm để bung nở" onClick={onBouquetClick}>
            <BouquetSVG />
          </button>
        </div>

        {/* Burst overlay */}
        <div className="burst-container" aria-hidden>
          {bursts.map((b) => (
            <div
              key={b.id}
              className="burst-item"
              style={{
                ...({
                  "--tx": `${b.tx}px`,
                  "--ty": `${b.ty}px`,
                  "--rot": `${b.rot}deg`,
                  "--t": `${b.t}ms`,
                } as React.CSSProperties & Record<string, string>),
              }}
            >
              {b.char}
            </div>
          ))}
        </div>
      </main>

      {/* Styles */}
      <style jsx global>{`
        :root {
          --bg: #0b0b12;
          --card: rgba(255, 255, 255, 0.09);
          --border: rgba(255, 255, 255, 0.18);
          --txt: #f8f8ff;
          --accent: #ff6ec7;
          --accent-2: #7cf6fd;
          --leaf: #6be4a4;
          --stem: #3ab37a;
          --petal-1: #ff9ad5;
          --petal-2: #ffd6e7;
          --gold: #ffd063;
        }
        * {
          box-sizing: border-box;
        }
        html,
        body {
          height: 100%;
        }
        body {
          margin: 0;
          background: var(--bg);
          color: var(--txt);
          font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial;
        }
        .wrap {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          display: grid;
          place-items: center;
          padding: 24px;
          background: radial-gradient(1200px 600px at 10% 10%, #1a1035, transparent), radial-gradient(900px 500px at 90% 20%, #131e39, transparent),
            radial-gradient(900px 600px at 50% 90%, #1b1336, transparent);
        }

        /* Animated blurred blobs */
        .bg-blob {
          position: absolute;
          width: 40vw;
          height: 40vw;
          filter: blur(60px);
          opacity: 0.5;
          border-radius: 50%;
          pointer-events: none;
          transform: translateZ(0);
          animation: floatSlow 18s ease-in-out infinite;
          mix-blend-mode: screen;
        }
        .bg-blob-1 {
          left: -10vw;
          top: -10vw;
          background: conic-gradient(from 70deg, #ff6ec7, #7cf6fd, #ffb3ff, #ff6ec7);
        }
        .bg-blob-2 {
          right: -10vw;
          top: 10vh;
          animation-delay: -6s;
          background: conic-gradient(from 130deg, #7cf6fd, #b6ffdb, #78c9ff, #7cf6fd);
        }
        .bg-blob-3 {
          left: 20vw;
          bottom: -15vw;
          animation-delay: -12s;
          background: conic-gradient(from -40deg, #ffd6e7, #ff6ec7, #ffd6e7);
        }
        @keyframes floatSlow {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -2vh, 0);
          }
        }

        .floating-layer {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .float-heart {
          position: absolute;
          bottom: -10vh;
          animation: floatUp linear infinite;
          opacity: 0.65;
          text-shadow: 0 2px 10px rgba(255, 255, 255, 0.4);
        }
        @keyframes floatUp {
          0% {
            transform: translateX(0) translateY(0) scale(0.8) rotate(0);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          100% {
            transform: translateX(var(--drift)) translateY(-110vh) scale(1.2) rotate(20deg);
            opacity: 0;
          }
        }

        .card {
          position: relative;
          width: min(980px, 85vw);
          padding: clamp(20px, 4vw, 36px);
          border-radius: 28px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.04));
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.2);
          border: 1px solid var(--border);
          backdrop-filter: blur(14px) saturate(120%);
          transform: translateY(6px) scale(0.98);
          animation: cardIn 900ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .ribbon {
          position: absolute;
          top: 18px;
          right: -12px;
          background: linear-gradient(90deg, var(--accent), #ffd6e7);
          color: #1a0f1a;
          font-weight: 800;
          letter-spacing: 1px;
          padding: 8px 14px;
          border-radius: 100px 0 0 100px;
          box-shadow: 0 6px 18px rgba(255, 110, 199, 0.35);
        }
        @keyframes cardIn {
          to {
            transform: translateY(0) scale(1);
          }
        }

        .title {
          font-size: clamp(28px, 4.8vw, 54px);
          margin: 12px 0 6px;
          line-height: 1.15;
          font-weight: 900;
          letter-spacing: -0.02em;
        }
        .highlight {
          background: linear-gradient(90deg, var(--accent), var(--accent-2));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: 0 10px 30px rgba(255, 110, 199, 0.25);
        }
        .subtitle {
          opacity: 0.9;
          margin: 0 0 16px;
          font-size: clamp(14px, 2.2vw, 18px);
        }

        .content-row {
          display: grid;
          grid-template-columns: 1.2fr 0.9fr;
          gap: clamp(14px, 2.4vw, 24px);
          align-items: center;
        }
        @media (max-width: 860px) {
          .content-row {
            grid-template-columns: 1fr;
          }
        }

        .letter {
          position: relative;
          border-radius: 22px;
          padding: clamp(14px, 3vw, 22px);
          border: 1px dashed rgba(255, 255, 255, 0.25);
          box-shadow: inset 0 0 0 9999px rgba(255, 255, 255, 0.02);
        }
        .typewriter {
          font-size: clamp(16px, 2.2vw, 20px);
          line-height: 1.7;
          min-height: 4lh;
          white-space: pre-wrap;
        }

        /* Counter */
        .counter {
          display: grid;
          gap: 6px;
          margin: 12px 0 18px;
        }
        .counter-chip {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border-radius: 999px;
          padding: 10px 14px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.06);
          box-shadow: 0 10px 24px rgba(124, 246, 253, 0.12);
          font-weight: 700;
        }
        .chip-emoji {
          filter: drop-shadow(0 2px 8px rgba(255, 255, 255, 0.25));
        }
        .chip-text {
          opacity: 0.95;
        }
        .chip-num {
          font-size: 22px;
          padding: 0 2px;
          background: linear-gradient(90deg, var(--accent), var(--accent-2));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: 0 10px 30px rgba(124, 246, 253, 0.25);
        }
        .chip-unit {
          opacity: 0.9;
        }
        .since {
          font-size: 12px;
          opacity: 0.7;
        }

        /* Bouquet */
        .bouquet-wrap {
          appearance: none;
          background: transparent;
          border: 0;
          padding: 0;
          cursor: pointer;
          justify-self: center;
        }
        .bouquet {
          width: min(420px, 70vw);
          height: auto;
          filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.45));
          animation: sway 5s ease-in-out infinite;
          transform-origin: bottom center;
        }
        .bouquet :global(.sparkle) {
          animation: twinkle 1.8s ease-in-out infinite;
          transform-origin: center;
        }
        @keyframes sway {
          0%,
          100% {
            transform: rotate(-1deg);
          }
          50% {
            transform: rotate(1.2deg);
          }
        }
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(0.9);
          }
          50% {
            opacity: 1;
            transform: scale(1.06);
          }
        }

        .footer {
          margin-top: 18px;
          opacity: 0.8;
          font-size: 13px;
          text-align: center;
        }

        /* Burst */
        .burst-container {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .burst-item {
          position: absolute;
          left: 0;
          top: 0;
          font-size: 20px;
          filter: drop-shadow(0 6px 14px rgba(255, 255, 255, 0.3));
          animation: burst var(--t) cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes burst {
          from {
            opacity: 0;
            transform: translate(0, 0) rotate(0);
          }
          20% {
            opacity: 1;
          }
          to {
            opacity: 0;
            transform: translate(var(--tx), var(--ty)) rotate(var(--rot));
          }
        }

        /* Responsive tweaks */
        @media (max-width: 520px) {
          .card {
            border-radius: 22px;
          }
          .ribbon {
            top: 12px;
            right: -10px;
            font-size: 12px;
          }
        }
      `}</style>
    </div>
  );
}

/* =========================
   Bouquet SVG Component
   ========================= */
function BouquetSVG() {
  return (
    <svg className="bouquet" viewBox="0 0 300 420" role="img" aria-label="Bó hoa tươi nhiều màu, giấy gói và nơ ruy băng">
      <defs>
        <linearGradient id="petalPink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--petal-2)" />
          <stop offset="100%" stopColor="var(--petal-1)" />
        </linearGradient>
        <linearGradient id="leafGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ff0c2" />
          <stop offset="100%" stopColor="var(--leaf)" />
        </linearGradient>
        <linearGradient id="wrapGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9f5" stopOpacity=".9" />
          <stop offset="100%" stopColor="#ffc7e8" stopOpacity=".9" />
        </linearGradient>
        <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* stems */}
      <g filter="url(#softGlow)">
        <path d="M150 300 C 150 260, 140 220, 120 180" stroke="var(--stem)" strokeWidth="6" fill="none" />
        <path d="M150 300 C 160 250, 180 220, 200 170" stroke="var(--stem)" strokeWidth="6" fill="none" />
        <path d="M150 300 C 140 250, 120 220, 100 170" stroke="var(--stem)" strokeWidth="6" fill="none" />
        <path d="M150 300 C 155 260, 150 220, 150 170" stroke="var(--stem)" strokeWidth="6" fill="none" />
      </g>

      {/* leaves */}
      <g fill="url(#leafGrad)">
        <ellipse cx="128" cy="220" rx="18" ry="8" transform="rotate(-30 128 220)" />
        <ellipse cx="182" cy="220" rx="18" ry="8" transform="rotate(30 182 220)" />
        <ellipse cx="108" cy="200" rx="16" ry="7" transform="rotate(-20 108 200)" />
        <ellipse cx="198" cy="198" rx="16" ry="7" transform="rotate(20 198 198)" />
      </g>

      {/* blossoms */}
      <g>
        {/* center rose */}
        <g transform="translate(150 150)">
          <circle r="26" fill="url(#petalPink)" />
          {new Array(7).fill(0).map((_, i) => (
            <ellipse key={i} rx="12" ry="28" fill="url(#petalPink)" transform={`rotate(${(i * 360) / 7}) translate(0 -22)`} />
          ))}
          <circle r="8" fill="var(--gold)" />
        </g>
        {/* left tulip */}
        <g transform="translate(110 150) rotate(-12)">
          <path d="M0 0 C 10 -18, 24 -18, 34 0 C 20 -6, 14 -4, 0 0" fill="url(#petalPink)" />
          <circle cx="17" cy="-6" r="4" fill="var(--gold)" />
        </g>
        {/* right peony */}
        <g transform="translate(200 145) rotate(10)">
          <circle r="20" fill="url(#petalPink)" />
          {new Array(6).fill(0).map((_, i) => (
            <ellipse key={i} rx="9" ry="22" fill="url(#petalPink)" transform={`rotate(${(i * 360) / 6}) translate(0 -18)`} />
          ))}
          <circle r="6" fill="var(--gold)" />
        </g>
        {/* small fillers */}
        <g className="sparkle" transform="translate(80 140)">
          <circle r="3" fill="#fff" />
        </g>
        <g className="sparkle" transform="translate(230 135)">
          <circle r="3" fill="#fff" />
        </g>
      </g>

      {/* paper wrap */}
      <g>
        <path d="M70 310 L230 310 L210 360 Q150 400 90 360 Z" fill="url(#wrapGrad)" stroke="#ffffff44" />
        {/* ribbon */}
        <g>
          <ellipse cx="150" cy="310" rx="46" ry="14" fill="#ff9ad5" />
          <path d="M150 310 Q 160 335, 190 350 Q 168 336, 155 330 Z" fill="#ff6ec7" />
          <path d="M150 310 Q 140 335, 110 350 Q 132 336, 145 330 Z" fill="#ff6ec7" />
        </g>
      </g>
    </svg>
  );
}
