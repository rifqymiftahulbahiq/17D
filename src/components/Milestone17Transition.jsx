import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import './Milestone17Transition.css'

const cosmicStars = Array.from({ length: 58 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 5) % 98}%`,
  top: `${(i * 53 + 7) % 96}%`,
  size: `${1.4 + (i % 4) * 0.85}px`,
  delay: `${-(i * 0.35)}s`,
  duration: `${2 + (i % 5) * 0.65}s`,
  tint: i % 5 === 0 ? 'gold' : i % 3 === 0 ? 'violet' : 'white',
}))

const shootingMeteors = [
  { id: 1, top: '12%', left: '10%', duration: '6.2s', delay: '0.8s', length: 150 },
  { id: 2, top: '22%', left: '64%', duration: '7.4s', delay: '2.6s', length: 175 },
  { id: 3, top: '68%', left: '16%', duration: '8.1s', delay: '4.4s', length: 135 },
  { id: 4, top: '38%', left: '72%', duration: '9.0s', delay: '5.8s', length: 160 },
]

const cornerTwinkles = [
  { id: 1, cx: 212, cy: 76, size: 12, delay: 1.8 },
  { id: 2, cx: 500, cy: 82, size: 14, delay: 2.1 },
  { id: 3, cx: 344, cy: 312, size: 10, delay: 2.4 },
]

const thrusterSparks = [
  { id: 1, x: 534, y: 152, r: 2.6, delay: 2.2 },
  { id: 2, x: 510, y: 178, r: 2.1, delay: 2.45 },
  { id: 3, x: 550, y: 134, r: 2.4, delay: 2.65 },
  { id: 4, x: 484, y: 204, r: 1.9, delay: 2.85 },
  { id: 5, x: 454, y: 226, r: 1.7, delay: 3.0 },
]

export default function Milestone17Transition({ onComplete, onBack }) {
  const [exitMode, setExitMode] = useState(null) // null | 'next' | 'back'
  const [ready, setReady] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [tapBursts, setTapBursts] = useState([])
  const onCompleteRef = useRef(onComplete)
  const onBackRef = useRef(onBack)

  const exiting = exitMode !== null

  useEffect(() => {
    onCompleteRef.current = onComplete
    onBackRef.current = onBack
  }, [onComplete, onBack])

  useEffect(() => {
    setExitMode(null)
    setReady(false)

    const readyTimer = setTimeout(() => {
      setReady(true)
    }, 3900)

    return () => {
      clearTimeout(readyTimer)
    }
  }, [replayKey])

  const handleContinue = (e) => {
    e?.stopPropagation()
    if (exiting) return
    setExitMode('next')
    setTimeout(() => {
      onCompleteRef.current?.()
    }, 820)
  }

  const handleBack = (e) => {
    e?.stopPropagation()
    if (exiting || !onBackRef.current) return
    setExitMode('back')
    setTimeout(() => {
      onBackRef.current?.()
    }, 620)
  }

  const handleReplay = (e) => {
    e?.stopPropagation()
    if (exiting) return
    setReplayKey((k) => k + 1)
  }

  const handleSpaceTap = (e) => {
    if (e.target.closest('button') || exiting) return
    const rect = e.currentTarget.getBoundingClientRect()
    const burst = {
      id: Date.now() + Math.random(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      symbol: ['✦', '✨', '💫', '⭐'][Math.floor(Math.random() * 4)],
    }
    setTapBursts((prev) => [...prev.slice(-6), burst])
    setTimeout(() => {
      setTapBursts((prev) => prev.filter((b) => b.id !== burst.id))
    }, 1050)
  }

  return createPortal(
    <motion.div
      className={`milestone17-screen ${exitMode ? `is-exiting-${exitMode}` : ''}`}
      onClick={handleSpaceTap}
      initial={{ opacity: 0 }}
      animate={{ opacity: exitMode === 'back' ? 0 : 1 }}
      transition={{
        duration: exitMode === 'back' ? 0.62 : 1.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      role="presentation"
    >
      {/* Entrance & Exit Cosmic Portals */}
      <div className="milestone17-entrance-veil" aria-hidden="true" />
      {exitMode === 'next' && <div className="milestone17-exit-warp" aria-hidden="true" />}

      {/* Seamless Fullscreen Deep-Space Nebulae (No clipped oval borders!) */}
      <div className="milestone17-nebula-layer" aria-hidden="true">
        <div className="m17-nebula-core" />
        <div className="m17-nebula-accent-left" />
        <div className="m17-nebula-accent-right" />
      </div>

      {/* Multi-Depth Twinkling Starfield */}
      <div className="milestone17-stars" aria-hidden="true">
        {cosmicStars.map((star) => (
          <span
            key={star.id}
            className={`milestone17-star is-${star.tint}`}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* Animated Shooting Stars */}
      <div className="milestone17-meteors" aria-hidden="true">
        {shootingMeteors.map((m) => (
          <div
            key={m.id}
            className="milestone17-meteor"
            style={{
              top: m.top,
              left: m.left,
              animationDuration: m.duration,
              animationDelay: m.delay,
            }}
          >
            <div className="m17-meteor-head" />
            <div className="m17-meteor-tail" style={{ width: `${m.length}px` }} />
          </div>
        ))}
      </div>

      {/* Interactive Space Tap Starbursts */}
      <div className="milestone17-tap-layer" aria-hidden="true">
        {tapBursts.map((b) => (
          <span
            key={b.id}
            className="milestone17-tap-star"
            style={{ left: b.x, top: b.y }}
          >
            {b.symbol}
          </span>
        ))}
      </div>

      {/* Subtle Glassmorphic Top Navigation */}
      <motion.div
        className="milestone17-top-nav"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: exiting ? 0 : 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.7 }}
      >
        {onBack && (
          <button
            type="button"
            className="milestone17-pill"
            onClick={handleBack}
            aria-label="Kembali ke halaman Happy Birthday"
          >
            ← Kembali
          </button>
        )}

        <button
          type="button"
          className="milestone17-pill"
          onClick={handleReplay}
          aria-label="Putar ulang animasi roket 17"
        >
          ↺ Putar Ulang
        </button>
      </motion.div>

      {/* Main Cosmic Stage: Giant Sleek "17" + Moon + Ringed Planet + Rocket */}
      <motion.div
        key={replayKey}
        className="milestone17-stage"
        initial={{ scale: 1.08, opacity: 0.2 }}
        animate={{
          scale: exiting ? 1.12 : 1,
          opacity: exiting ? 0.15 : 1,
        }}
        transition={{ duration: exiting ? 0.88 : 1.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Expanding Shockwave Halo when Rocket Ignition Completes */}
        <motion.div
          className="milestone17-shockwave"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 0.55, 0], scale: [0.4, 1.5, 2.05] }}
          transition={{ delay: 2.2, duration: 2.2, ease: 'easeOut' }}
          aria-hidden="true"
        />

        <svg
          className="milestone17-svg"
          viewBox="0 0 680 390"
          aria-label="17 Cosmic Rocket Celebration"
        >
          <defs>
            {/* Electric Violet -> Pink -> Indigo Neon Gradients */}
            <linearGradient id="m17OneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="35%" stopColor="#8b5cf6" />
              <stop offset="70%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.25" />
            </linearGradient>

            <linearGradient id="m17OneBaseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4c1d95" stopOpacity="0" />
              <stop offset="28%" stopColor="#8b5cf6" />
              <stop offset="72%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#4c1d95" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="m17SevenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="32%" stopColor="#c084fc" />
              <stop offset="68%" stopColor="#7c3aed" />
              <stop offset="94%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#312e81" stopOpacity="0.15" />
            </linearGradient>

            {/* White-to-Violet Rocket Plume Trail */}
            <linearGradient id="m17TrailGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4c1d95" stopOpacity="0" />
              <stop offset="28%" stopColor="#8b5cf6" stopOpacity="0.55" />
              <stop offset="68%" stopColor="#e9d5ff" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>

            {/* Bright Crescent Moon Mask & Gradient */}
            <radialGradient id="m17MoonGrad" cx="30%" cy="60%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </radialGradient>
            <mask id="m17MoonMask">
              <rect x="0" y="0" width="680" height="390" fill="black" />
              <circle cx="136" cy="212" r="24" fill="white" />
              <circle cx="148" cy="202" r="21" fill="black" />
            </mask>

            {/* Shaded Teal-Emerald & Warm Amber Crescent Planet Mask */}
            <radialGradient id="m17PlanetGrad" cx="72%" cy="74%" r="72%">
              <stop offset="0%" stopColor="#5eead4" />
              <stop offset="40%" stopColor="#14b8a6" />
              <stop offset="72%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#c084fc" />
            </radialGradient>
            <mask id="m17PlanetMask">
              <rect x="0" y="0" width="680" height="390" fill="black" />
              <circle cx="386" cy="186" r="38" fill="white" />
              <circle cx="372" cy="168" r="34" fill="black" opacity="0.9" />
            </mask>

            <linearGradient id="m17SaturnRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#f0abfc" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#5eead4" stopOpacity="0.2" />
            </linearGradient>

            {/* Rocket Fuselage Gradient */}
            <linearGradient id="m17RocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ddd6fe" />
              <stop offset="48%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>

            {/* Soft Glow Filter */}
            <filter id="m17SoftGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left Luminous Crescent Moon beside "1" */}
          <motion.g
            initial={{ opacity: 0, scale: 0.45 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.05, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '136px 212px' }}
          >
            <circle cx="136" cy="212" r="36" fill="rgba(226, 232, 240, 0.08)" />
            <circle
              cx="136"
              cy="212"
              r="24"
              fill="url(#m17MoonGrad)"
              mask="url(#m17MoonMask)"
              filter="url(#m17SoftGlow)"
            />
          </motion.g>

          {/* Shaded Teal-Amber Crescent Planet + Tilted Ring nestled cleanly under "7" */}
          <motion.g
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.35, duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '386px 186px' }}
          >
            <circle cx="386" cy="186" r="54" fill="rgba(45, 212, 191, 0.09)" />
            <circle
              cx="386"
              cy="186"
              r="38"
              fill="url(#m17PlanetGrad)"
              mask="url(#m17PlanetMask)"
              filter="url(#m17SoftGlow)"
            />
            <ellipse
              cx="386"
              cy="186"
              rx="62"
              ry="17"
              fill="none"
              stroke="url(#m17SaturnRingGrad)"
              strokeWidth="2.4"
              transform="rotate(-22 386 186)"
            />
          </motion.g>

          {/* ============================
              ICONIC NEON DIGIT "1"
             ============================ */}
          {/* Outer Neon Bloom */}
          <motion.path
            d="M 150 132 Q 186 116 212 78 L 212 292"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.22"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Crisp Neon Core */}
          <motion.path
            d="M 150 132 Q 186 116 212 78 L 212 292"
            fill="none"
            stroke="url(#m17OneGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Traveling Energy Shimmer Pulse on "1" */}
          <motion.path
            d="M 150 132 Q 186 116 212 78 L 212 292"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="36 280"
            initial={{ strokeDashoffset: 316, opacity: 0 }}
            animate={{ strokeDashoffset: [316, 0], opacity: [0, 0.85, 0] }}
            transition={{ delay: 2.2, duration: 2.4, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
          />

          {/* Base Line of "1" */}
          <motion.path
            d="M 158 292 L 266 292"
            fill="none"
            stroke="url(#m17OneBaseGrad)"
            strokeWidth="4.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* ============================
              ICONIC NEON DIGIT "7" (NO circle slashing through it!)
             ============================ */}
          {/* Outer Neon Bloom */}
          <motion.path
            d="M 302 82 L 502 82 C 470 140 404 226 344 312"
            fill="none"
            stroke="#a855f7"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.22"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.7, duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Crisp Neon Core */}
          <motion.path
            d="M 302 82 L 502 82 C 470 140 404 226 344 312"
            fill="none"
            stroke="url(#m17SevenGrad)"
            strokeWidth="5.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.7, duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Traveling Energy Shimmer Pulse on "7" */}
          <motion.path
            d="M 302 82 L 502 82 C 470 140 404 226 344 312"
            fill="none"
            stroke="#fdf4ff"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="45 480"
            initial={{ strokeDashoffset: 525, opacity: 0 }}
            animate={{ strokeDashoffset: [525, 0], opacity: [0, 0.9, 0] }}
            transition={{ delay: 2.5, duration: 2.8, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
          />

          {/* Subtle Corner Sparkle Stars on the Tips of "17" */}
          {cornerTwinkles.map((tw) => (
            <motion.g
              key={tw.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0.5, 1], scale: [0, 1.2, 0.85, 1.1] }}
              transition={{ delay: tw.delay, duration: 2.4, repeat: Infinity, repeatType: 'reverse' }}
              style={{ transformOrigin: `${tw.cx}px ${tw.cy}px` }}
            >
              <path
                d={`M ${tw.cx} ${tw.cy - tw.size} Q ${tw.cx} ${tw.cy} ${tw.cx + tw.size} ${tw.cy} Q ${tw.cx} ${tw.cy} ${tw.cx} ${tw.cy + tw.size} Q ${tw.cx} ${tw.cy} ${tw.cx - tw.size} ${tw.cy} Q ${tw.cx} ${tw.cy} ${tw.cx} ${tw.cy - tw.size} Z`}
                fill="#ffffff"
                filter="url(#m17SoftGlow)"
              />
            </motion.g>
          ))}

          {/* Rocket Exhaust Trail Sweeping Beside "7" */}
          <motion.path
            d="M 382 268 Q 502 222 566 116"
            fill="none"
            stroke="url(#m17TrailGrad)"
            strokeWidth="5.8"
            strokeLinecap="round"
            filter="url(#m17SoftGlow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 1.95, duration: 1.85, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Launching Purple Rocket */}
          <motion.g
            initial={{ x: -186, y: 152, opacity: 0, scale: 0.45, rotate: 26 }}
            animate={{
              x: exiting ? 145 : 0,
              y: exiting ? -185 : 0,
              opacity: exiting ? 0 : 1,
              scale: exiting ? 0.92 : 1,
              rotate: exiting ? -10 : 0,
            }}
            transition={{
              delay: exiting ? 0 : 1.95,
              duration: exiting ? 0.8 : 1.85,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <g className={ready && !exiting ? 'milestone17-rocket-hover' : ''}>
              <g transform="translate(570, 110) rotate(35)">
                <ellipse
                  cx="0"
                  cy="26"
                  rx="4.8"
                  ry="13"
                  fill="#ffffff"
                  filter="url(#m17SoftGlow)"
                  className="milestone-rocket-flame"
                />
                <path d="M -8 4 L -19 18 L -7 14 Z" fill="#6d28d9" />
                <path d="M 8 4 L 19 18 L 7 14 Z" fill="#6d28d9" />
                <path
                  d="M 0 -25 C 10 -11, 11 4, 8 16 L -8 16 C -11 4, -10 -11, 0 -25 Z"
                  fill="url(#m17RocketBody)"
                  stroke="#e9d5ff"
                  strokeWidth="1.4"
                />
                <circle
                  cx="0"
                  cy="-3"
                  r="4.5"
                  fill="#ffffff"
                  filter="url(#m17SoftGlow)"
                />
              </g>
            </g>
          </motion.g>

          {/* Twinkling Thruster Sparks */}
          {thrusterSparks.map((sp) => (
            <motion.circle
              key={sp.id}
              cx={sp.x}
              cy={sp.y}
              r={sp.r}
              fill="#f3e8ff"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0.2, 0.95], scale: [0, 1.4, 0.75, 1.15] }}
              transition={{ delay: sp.delay, duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
            />
          ))}
        </svg>

        {/* Minimal Poetic Cosmic Subtitle beneath 17 */}
        <motion.p
          className="milestone17-caption"
          initial={{ opacity: 0, y: 12, letterSpacing: '3px' }}
          animate={{ opacity: exiting ? 0 : 0.85, y: 0, letterSpacing: '6px' }}
          transition={{ delay: 2.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          ✦ CHAPTER SEVENTEEN · FOR DISTY ✦
        </motion.p>
      </motion.div>

      {/* Bottom Action Pill */}
      {ready && !exiting && (
        <motion.div
          className="milestone17-bottom-nav"
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="milestone17-next-pill"
            onClick={handleContinue}
          >
            <span>Selanjutnya</span>
            <span aria-hidden="true">❯</span>
          </button>
        </motion.div>
      )}
    </motion.div>,
    document.body,
  )
}
