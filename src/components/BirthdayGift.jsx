import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./BirthdayGift.css";

// Optimized stars: 28 stars, GPU-friendly (zero CPU blur recalculation)
const stars = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  delay: `${(i % 9) * 0.35}s`,
  duration: `${2.4 + (i % 5) * 0.6}s`,
  size: `${1.8 + (i % 3) * 0.9}px`,
  opacity: 0.4 + (i % 4) * 0.18,
}));

// Floating stardust motes
const stardust = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: `${(i * 31 + 6) % 94}%`,
  bottom: `${(i * 23) % 90}%`,
  delay: `${(i % 7) * 0.7}s`,
  duration: `${8 + (i % 4) * 2.5}s`,
  symbol: i % 3 === 0 ? "✦" : i % 5 === 0 ? "✧" : "•",
  size: i % 3 === 0 ? "11px" : i % 5 === 0 ? "9px" : "5px",
}));

// Dynamic shooting stars / meteors
const meteors = [
  { id: 1, top: "10%", left: "14%", duration: "5.5s", delay: "0s", angle: -36, length: 180, bright: false },
  { id: 2, top: "24%", right: "12%", duration: "6.8s", delay: "2.2s", angle: -38, length: 230, bright: true },
  { id: 3, top: "45%", left: "8%", duration: "6.2s", delay: "4.5s", angle: -34, length: 170, bright: false },
];

const heartStars = [
  [150, 35], [180, 48], [210, 35],
  [235, 55], [250, 85], [245, 115],
  [220, 145], [190, 170], [165, 190],
  [140, 170], [110, 145], [85, 115],
  [80, 85], [95, 55], [150, 105],
  [120, 85], [180, 85], [150, 145],
];

// Precalculate orbit ring positions for the swirling opening phase
const CX = 165;
const CY = 112;
const starData = heartStars.map(([targetX, targetY], i) => {
  const total = heartStars.length;
  const angle = (i / total) * 2 * Math.PI - Math.PI / 2;
  const orbitR = 52 + (i % 4) * 14;
  const orbitX = Math.round(CX + orbitR * Math.cos(angle));
  const orbitY = Math.round(CY + orbitR * Math.sin(angle));

  return {
    id: i,
    targetX,
    targetY,
    orbitX,
    orbitY,
    dx: orbitX - targetX,
    dy: orbitY - targetY,
    size: i % 4 === 0 ? 4 : 2.7,
  };
});

export default function BirthdayGift({ onContinue, onBack }) {
  const [revealed, setRevealed] = useState(false);
  // phases: 'swirl' -> 'morph' -> 'connect' -> 'complete'
  const [phase, setPhase] = useState("swirl");
  // textSteps: 0 (gathering) -> 1 (whisper) -> 2 (title illuminate) -> 3 (divider/tag) -> 4 (Disty celestial bloom & gift)
  const [textStep, setTextStep] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  // Interaktivitas Planet Disty
  const [planetBouncing, setPlanetBouncing] = useState(false);
  const [showPlanetTooltip, setShowPlanetTooltip] = useState(false);

  // Sentuhan bintang interaktif (tap stardust)
  const [tapBursts, setTapBursts] = useState([]);

  useEffect(() => {
    setPhase("swirl");
    setTextStep(0);

    // t0: Whisper emerges from the cosmos (1.0s)
    const t0 = setTimeout(() => {
      setTextStep(1);
    }, 1000);

    // t1: Morph phase begins -> Main title illuminates (2.0s)
    const t1 = setTimeout(() => {
      setPhase("morph");
      setTextStep(2);
    }, 2000);

    // t2: Connect phase -> Divider light beams outward & birthday label shines (3.2s)
    const t2 = setTimeout(() => {
      setPhase("connect");
      setTextStep(3);
    }, 3200);

    // t3: Complete phase -> Celestial heart connects, Disty's name blooms in full glow (4.2s)
    const t3 = setTimeout(() => {
      setPhase("complete");
      setTextStep(4);
    }, 4200);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [replayKey]);

  const handleSkip = (e) => {
    e.stopPropagation();
    setPhase("complete");
    setTextStep(4);
  };

  const handleReplay = (e) => {
    e.stopPropagation();
    setReplayKey((k) => k + 1);
  };

  const handlePlanetClick = (e) => {
    e.stopPropagation();
    setPlanetBouncing(true);
    setShowPlanetTooltip(true);
    setTimeout(() => setPlanetBouncing(false), 900);
    setTimeout(() => setShowPlanetTooltip(false), 3500);
  };

  const handleUniverseClick = (e) => {
    if (e.target.closest("button") || e.target.closest(".universe-planet-disty") || e.target.closest(".universe-mascot")) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newBurst = {
      id: Date.now() + Math.random(),
      x,
      y,
      symbol: ["✨", "✦", "💫", "⭐", "♡"][Math.floor(Math.random() * 5)],
    };

    setTapBursts((prev) => [...prev.slice(-6), newBurst]);
    setTimeout(() => {
      setTapBursts((prev) => prev.filter((b) => b.id !== newBurst.id));
    }, 1100);
  };

  const getStatusLabel = () => {
    switch (phase) {
      case "swirl":
        return "✦ GATHERING STARS ACROSS THE COSMOS... ✦";
      case "morph":
        return "✦ FORMING YOUR CELESTIAL HEART... ✦";
      case "connect":
        return "✦ CONNECTING THE CONSTELLATION... ✦";
      case "complete":
      default:
        return "✦ A LITTLE UNIVERSE FOR YOU ✦";
    }
  };

  return createPortal(
    <main className="universe-page" onClick={handleUniverseClick}>
      {/* Dynamic Nebulae (Hardware Accelerated Gradients, Zero Blur Lag) */}
      <div className="universe-nebula nebula-one" />
      <div className="universe-nebula nebula-two" />
      <div className="universe-nebula nebula-three" />
      <div className="universe-nebula nebula-center-glow" />

      {/* Twinkling Background Stars */}
      <div className="universe-stars" aria-hidden="true">
        {stars.map((star) => (
          <span
            key={star.id}
            className="universe-star"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
              animationDuration: star.duration,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Floating Stardust Particles */}
      <div className="universe-stardust-layer" aria-hidden="true">
        {stardust.map((item) => (
          <span
            key={item.id}
            className="universe-stardust"
            style={{
              left: item.left,
              bottom: item.bottom,
              animationDelay: item.delay,
              animationDuration: item.duration,
              fontSize: item.size,
            }}
          >
            {item.symbol}
          </span>
        ))}
      </div>

      {/* Shooting Stars / Meteors */}
      <div className="universe-meteors" aria-hidden="true">
        {meteors.map((m) => (
          <div
            key={m.id}
            className={`universe-meteor ${m.bright ? "meteor-bright" : ""}`}
            style={{
              top: m.top,
              left: m.left,
              right: m.right,
              animationDuration: m.duration,
              animationDelay: m.delay,
              transform: `rotate(${m.angle}deg)`,
            }}
          >
            <div className="meteor-head" />
            <div className="meteor-tail" style={{ width: `${m.length}px` }} />
          </div>
        ))}
      </div>

      {/* Interactive Starlight Tap Bursts */}
      <div className="universe-tap-layer" aria-hidden="true">
        {tapBursts.map((b) => (
          <span
            key={b.id}
            className="universe-tap-star"
            style={{ left: b.x, top: b.y }}
          >
            {b.symbol}
          </span>
        ))}
      </div>

      {/* Back button */}
      {onBack && (
        <button
          type="button"
          className="universe-back-pill"
          onClick={onBack}
          aria-label="Kembali ke halaman sebelumnya"
        >
          ← Kembali
        </button>
      )}

      {/* Header Actions: Replay / Skip */}
      <div className="universe-top-actions">
        {phase === "complete" ? (
          <button
            type="button"
            className="universe-replay-pill"
            onClick={handleReplay}
            title="Putar ulang animasi bintang"
          >
            ↺ Putar Ulang Bintang
          </button>
        ) : (
          <button
            type="button"
            className="universe-skip-pill"
            onClick={handleSkip}
            title="Lewati animasi"
          >
            Lewati ❯
          </button>
        )}
      </div>

      {/* CUTE 3D GLOWING PLANET DISTY (WITH SATURN-STYLE RING & MOON) */}
      <div
        className={`universe-planet-disty ${planetBouncing ? "is-bouncing" : ""}`}
        onClick={handlePlanetClick}
        title="Klik Planet Disty ♡"
      >
        <div className="planet-ambient-glow" />
        <div className="planet-body">
          <span className="planet-ring" />
          <span className="planet-heart-mark">♡</span>
          <span className="planet-orbit-moon">✦</span>
        </div>
        <div className="planet-badge">
          <span className="planet-badge-dot" />
          <span>Planet Disty · 17 🪐</span>
        </div>
        {showPlanetTooltip && (
          <div className="planet-tooltip">
            ✨ Tempat di mana kamu selalu jadi yang paling bersinar ♡
          </div>
        )}
      </div>

      {/* ADORABLE ZERO-G SPACE MASCOT (BUNNY ASTRONAUT UFO) */}
      <div className="universe-mascot" title="Little Starlight Explorer">
        <div className="mascot-ufo">
          <span className="mascot-emoji">🐰🛸</span>
        </div>
        <div className="mascot-badge">Orbiting Disty ♡</div>
      </div>

      {/* FLOATING COSMIC INFO CHIPS (LEFT & RIGHT) */}
      <div className="universe-cosmic-chips chips-left" aria-hidden="true">
        <div className="cosmic-chip">
          <span className="chip-icon">🌌</span>
          <span className="chip-text">Galaksi Cinta · No. 17</span>
        </div>
        <div className="cosmic-chip">
          <span className="chip-icon">📅</span>
          <span className="chip-text">Koordinat: 17.12.2009</span>
        </div>
      </div>

      <div className="universe-cosmic-chips chips-right" aria-hidden="true">
        <div className="cosmic-chip">
          <span className="chip-icon">✨</span>
          <span className="chip-text">1 dari 8 Miliar Bintang</span>
        </div>
        <div className="cosmic-chip">
          <span className="chip-icon">💖</span>
          <span className="chip-text">Status: 100% Paling Bersinar</span>
        </div>
      </div>

      {/* Main Celestial Content */}
      <div className="universe-content">
        <div className={`universe-label ${phase !== "complete" ? "universe-label-forming" : ""}`}>
          {getStatusLabel()}
        </div>

        <div className="universe-moon">☾</div>

        {/* Heart Constellation with Swirling & Morphing Animation */}
        <div className={`constellation-wrapper is-${phase}`}>
          <svg
            className="heart-constellation"
            viewBox="0 0 330 230"
            role="img"
            aria-label="Heart made of stars"
          >
            {/* Galaxy Swirl Group: spins during swirl, then resolves to 0deg */}
            <g className={`galaxy-swirl-group is-${phase}`}>
              {/* Subtle orbital guide rings during swirl */}
              {phase === "swirl" && (
                <>
                  <circle cx={CX} cy={CY} r={46} className="vortex-ring ring-inner" />
                  <circle cx={CX} cy={CY} r={76} className="vortex-ring ring-outer" />
                </>
              )}

              {/* Constellation connecting lines (active on connect & complete) */}
              {heartStars.map(([x, y], i) => {
                const next = heartStars[(i + 1) % heartStars.length];
                return (
                  <line
                    key={`line-${i}`}
                    x1={x}
                    y1={y}
                    x2={next[0]}
                    y2={next[1]}
                    className="constellation-line"
                    style={{
                      transitionDelay: `${i * 0.05}s`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                );
              })}

              {/* Outer Heart Outline (drawn when complete) */}
              <path
                d="M 85 72 C 85 20, 150 15, 165 65 C 180 15, 245 20, 245 72 C 245 125, 165 190, 165 190 C 165 190, 85 125, 85 72 Z"
                className="heart-outline"
              />

              {/* Moving Stars: GPU-composited transform from orbit circle -> heart coords */}
              {starData.map((star) => {
                const isSwirling = phase === "swirl";

                return (
                  <g
                    key={`star-${star.id}`}
                    className="constellation-star-mover"
                    style={{
                      transform: isSwirling
                        ? `translate3d(${star.dx}px, ${star.dy}px, 0)`
                        : "translate3d(0px, 0px, 0)",
                      transitionDelay: `${star.id * 0.025}s`,
                    }}
                  >
                    {/* Soft halo glow behind dot */}
                    <circle
                      cx={star.targetX}
                      cy={star.targetY}
                      r={phase === "complete" ? 8.5 : 5.5}
                      className="constellation-glow"
                    />
                    {/* The star dot itself */}
                    <circle
                      cx={star.targetX}
                      cy={star.targetY}
                      r={phase === "complete" ? star.size : 3.2}
                      className="constellation-dot"
                    />
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Floating Orbit Charms around Heart */}
          <div className="orbit orbit-one">✧</div>
          <div className="orbit orbit-two">♡</div>
          <div className="orbit orbit-three">✦</div>
        </div>

        {/* Universe Message (Orchestrated Celestial Reveal) */}
        <div className={`universe-message is-${phase} text-step-${textStep}`}>
          <p className={`universe-subtitle ${textStep >= 1 ? "is-visible" : ""}`}>
            <span className="cosmic-sparkle">✧</span>
            Somewhere in this endless universe...
            <span className="cosmic-sparkle">✧</span>
          </p>

          <h1 className={`universe-title ${textStep >= 2 ? "is-visible" : ""}`}>
            <span className="title-line-1">You make my</span>
            <br />
            <span className="title-line-2">universe brighter.</span>
          </h1>

          <div className={`universe-divider ${textStep >= 3 ? "is-visible" : ""}`}>
            <span className="divider-sparkle">✧</span>
            <span className="divider-line" />
            <span className="divider-heart">♡</span>
            <span className="divider-line" />
            <span className="divider-sparkle">✧</span>
          </div>

          <p className={`universe-birthday ${textStep >= 3 ? "is-visible" : ""}`}>
            ✦ Happy Birthday, ✦
          </p>

          <h2 className={`universe-name ${textStep >= 4 ? "is-visible" : ""}`}>
            <span className="universe-name-text">Disty</span>
            <span className="universe-name-heart">♡</span>
          </h2>

          <p className={`universe-description ${textStep >= 4 ? "is-visible" : ""}`}>
            Among billions of stars, you are one of
            the most beautiful things in my universe.
          </p>
        </div>

        {/* Action Button */}
        <div className={`universe-button-container ${textStep >= 4 ? "is-visible" : ""}`}>
          {!revealed ? (
            <button
              type="button"
              className="universe-button universe-button-pulse"
              onClick={() => setRevealed(true)}
            >
              <span>Open Your Surprise</span>
              <span className="button-arrow">→</span>
            </button>
          ) : (
            <button
              type="button"
              className="universe-button universe-button-open universe-button-pulse"
              onClick={() => onContinue?.()}
            >
              <span>Buka Kado Kejutanmu 🎁✨</span>
              <span className="button-arrow">♡</span>
            </button>
          )}
        </div>

        <p className="universe-footer">
          MADE WITH LOVE, JUST FOR YOU
        </p>
      </div>

      <div className="universe-bottom-glow" />

      <div className="universe-corner universe-corner-left">
        ✧
      </div>
      <div className="universe-corner universe-corner-right">
        ✧
      </div>
    </main>,
    document.body
  );
}
