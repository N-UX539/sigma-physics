import React from "react";

export default function PhysicsSection() {
  return (
    <section className="relative w-full h-full overflow-hidden bg-cyan-white text-primary font-hind">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_5%,rgba(46,116,125,0.10),transparent_55%),radial-gradient(ellipse_at_78%_65%,rgba(46,116,125,0.09),transparent_38%),radial-gradient(ellipse_at_20%_75%,rgba(46,116,125,0.06),transparent_40%)]" />

      {/* Soft atmospheric light */}
      <div className="absolute inset-0 bg-linear-to-b from-white/30 via-transparent to-white/40" />

      {/* LEFT CIRCULAR DIAGRAM */}
      <div className="absolute left-[9.9%] top-[15%] w-92.5 h-92.5">
        <svg viewBox="0 0 370 370" className="w-full h-full">
          {/* Rotating outer circle */}
          <g className="orbit-slow">
            <circle
              cx="185"
              cy="185"
              r="183"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="2"
              strokeDasharray="9 12"
              opacity="0.25"
            />
          </g>

          {/* Counter rotating middle circle */}
          <g className="orbit-reverse">
            <circle
              cx="185"
              cy="185"
              r="115"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="1.8"
              opacity="0.20"
              strokeDasharray="360 363"
            />
          </g>

          {/* Animated semicircle drawing */}
          <path
            d="M93 185 A92 92 0 0 1 277 185"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2.2"
            opacity="0.45"
            pathLength="580"
            className="orbit-draw"
          />

          {/* Static axes */}
          <path
            d="M185 2 V368 M2 185 H368"
            stroke="var(--color-cyan)"
            strokeWidth="1.8"
            strokeDasharray="5 7"
            opacity="0.22"
          />
        </svg>
      </div>

      {/* LEFT SYMBOLS */}
      <span className="absolute left-[11.9%] top-1/8 text-[40px] font-noto font-bold text-cyan/50">
        Σ
      </span>

      <span className="absolute left-[5.8%] top-[53%] text-[34px] font-serif text-cyan/50">
        ∫
      </span>

      <span className="absolute left-[17.8%] top-[78%] text-[28px] font-sans text-primary/40">
        ħ
      </span>

      {/* VELOCITY LABEL */}
      <div className="absolute left-[60.5%] top-[18%] rounded-full border border-cyan/20 bg-white/75 px-4.25 py-1.25 font-mono text-base font-semibold tracking-widest text-cyan">
        v = ds/dt
      </div>

      {/* RIGHT ORBITAL DIAGRAM */}
      {/* RIGHT ORBITAL DIAGRAM */}
      <div className="absolute right-[11.5%] top-[33.8%] w-116.25 h-116.25">
        <svg viewBox="0 0 465 465" className="w-full h-full">
          {/* Rotating dashed outer circle */}
          <g className="orbit-reverse">
            <circle
              cx="232"
              cy="232"
              r="229"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="1.8"
              strokeDasharray="9 12"
              opacity="0.15"
            />
          </g>

          {/* Diagonal axis */}
          <path
            d="M70 70 L395 395"
            stroke="var(--color-cyan)"
            strokeWidth="1.3"
            strokeDasharray="5 9"
            opacity="0.13"
          />

          {/* Rotating orbital ellipse */}
          <g className="orbit-slow">
            <ellipse
              cx="232"
              cy="232"
              rx="205"
              ry="88"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="2"
              opacity="0.20"
            />
          </g>

          {/* Pulsating center particle */}
          <circle
            cx="232"
            cy="232"
            r="14"
            fill="var(--color-cyan)"
            opacity="0.20"
            className="particle-pulse"
          />
        </svg>
      </div>

      {/* RIGHT SYMBOLS */}
      <span className="absolute right-[15.8%] top-[27.5%] text-[32px] font-serif text-cyan/50">
        λ
      </span>

      <span className="absolute right-[22.5%] bottom-[12%] text-[27px] font-bold text-primary/30">
        Δt
      </span>
    </section>
  );
}
