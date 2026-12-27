"use client";

import { useState, useEffect } from "react";

export default function LoadingScreen() {
  const [isZooming, setIsZooming] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // 1. Let the golden marker sketch the cake & light the flame, then zoom
    const zoomTimer = setTimeout(() => {
      setIsZooming(true);
    }, 2400);

    // 2. Cleanly unmount from memory immediately after transition
    const hideTimer = setTimeout(() => {
      setHidden(true);
    }, 3200);

    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      style={{
        transform: isZooming
          ? "translate3d(0, 0, 0) scale3d(2.4, 2.4, 1)"
          : "translate3d(0, 0, 0) scale3d(1, 1, 1)",
        opacity: isZooming ? 0 : 1,
      }}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#560D0E] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden pointer-events-none will-change-[transform,opacity]"
    >
      {/* Inline Keyframes for GPU-Friendly Stroke Drawing */}
      <style>{`
        @keyframes goldSketch {
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes flameIgnite {
          0% {
            opacity: 0;
            transform: scale3d(0.5, 0.5, 1);
          }
          100% {
            opacity: 1;
            transform: scale3d(1, 1, 1);
          }
        }
        .draw-stroke {
          stroke-dasharray: 450;
          stroke-dashoffset: 450;
          animation: goldSketch 1s cubic-bezier(0.65, 0, 0.35, 1) forwards;
        }
        .delay-1 { animation-delay: 0.05s; }
        .delay-2 { animation-delay: 0.3s; }
        .delay-3 { animation-delay: 0.55s; }
        .delay-4 { animation-delay: 0.8s; }
        .delay-5 { animation-delay: 1.05s; }
        .ignite-flame {
          opacity: 0;
          transform-origin: 100px 43px;
          animation: flameIgnite 0.45s ease-out 1.35s forwards;
        }
      `}</style>

      {/* Zero-Lag Radial Gold Ambience (Replaces heavy blur-3xl) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(212, 175, 55, 0.16) 0%, rgba(86, 13, 14, 0) 60%)",
        }}
      />

      {/* Center Stage */}
      <div className="relative flex flex-col items-center text-center px-4">
        {/* Golden Marker Sketched 2-Tier Cake (No heavy SVG filter) */}
        <div className="relative w-52 h-52 md:w-64 md:h-64 flex items-center justify-center mb-3">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Stage 1: Cake Stand & Platter */}
            <path
              d="M 28 162 Q 100 174 172 162"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeLinecap="round"
              className="draw-stroke delay-1"
            />
            <path
              d="M 75 168 L 70 180 M 125 168 L 130 180 M 58 180 L 142 180"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="draw-stroke delay-1"
            />

            {/* Stage 2: Bottom Tier */}
            <ellipse
              cx="100"
              cy="122"
              rx="54"
              ry="10"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              className="draw-stroke delay-2"
            />
            <path
              d="M 46 122 L 46 154 Q 100 166 154 154 L 154 122"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeLinecap="round"
              className="draw-stroke delay-2"
            />
            <path
              d="M 46 135 Q 60 144 73 137 Q 86 145 100 138 Q 114 145 127 137 Q 140 144 154 135"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.3"
              strokeOpacity="0.85"
              className="draw-stroke delay-3"
            />

            {/* Stage 3: Top Tier */}
            <ellipse
              cx="100"
              cy="86"
              rx="36"
              ry="7.5"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              className="draw-stroke delay-3"
            />
            <path
              d="M 64 86 L 64 118 Q 100 127 136 118 L 136 86"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeLinecap="round"
              className="draw-stroke delay-3"
            />
            <path
              d="M 64 97 Q 76 105 88 98 Q 100 106 112 98 Q 124 105 136 97"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.3"
              strokeOpacity="0.85"
              className="draw-stroke delay-4"
            />

            {/* Stage 4: Slim Candle & Wick */}
            <rect
              x="96.5"
              y="52"
              width="7"
              height="32"
              rx="1.5"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.8"
              className="draw-stroke delay-4"
            />
            <line
              x1="96.5"
              y1="62"
              x2="103.5"
              y2="67"
              stroke="#D4AF37"
              strokeWidth="1.3"
              className="draw-stroke delay-5"
            />
            <line
              x1="96.5"
              y1="72"
              x2="103.5"
              y2="77"
              stroke="#D4AF37"
              strokeWidth="1.3"
              className="draw-stroke delay-5"
            />
            <line
              x1="100"
              y1="52"
              x2="100"
              y2="46"
              stroke="#D4AF37"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="draw-stroke delay-5"
            />

            {/* Stage 5: Flame Ignites After Sketch Finishes */}
            <g className="ignite-flame">
              <g className="animate-pulse">
                <path
                  d="M 100 43 C 107 35 105 25 100 18 C 95 25 93 35 100 43 Z"
                  fill="none"
                  stroke="#FFD700"
                  strokeWidth="1.8"
                />
                <path
                  d="M 100 40 C 103 35 102 29 100 25 C 98 29 97 35 100 40 Z"
                  fill="none"
                  stroke="#FAF4E8"
                  strokeWidth="1.3"
                />
              </g>
            </g>
          </svg>
        </div>

        {/* Top "THE" with Gold Hairline Rules */}
        <div className="flex items-center gap-2.5 w-full justify-center mb-1">
          <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="font-[family-name:var(--font-serif)] text-[11px] font-semibold tracking-[6px] text-[#D4AF37] uppercase">
            THE
          </span>
          <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Main Brand Title */}
        <h1 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl font-bold tracking-[4px] bg-gradient-to-b from-[#FFFDF9] via-[#FAF4E8] to-[#D4AF37] bg-clip-text text-transparent mb-2">
          HEAVEN PALACE
        </h1>

        {/* Minimalist Diamond Flourish */}
        <div className="flex items-center gap-2 w-full justify-center mt-1">
          <span className="h-[0.5px] w-14 bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
          <span className="h-[0.5px] w-14 bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
        </div>
      </div>
    </div>
  );
}