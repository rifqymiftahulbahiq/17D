
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Heart,
  MailOpen,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Home,
  Compass,
  MessageCircle,
  Music2,
} from 'lucide-react'
import catBirthdayImg from '../assets/cat-birthday-17th.png'
import './LoveProposal.css'

const PROPOSAL_MUSIC_TIME_KEY = 'dear_disty_proposal_music_time'

const WHATSAPP_NUMBER = '6288223816387'

const letterText = `Hai, Disty. 💗

Pernah nggak kamu merasa kalau ada seseorang yang awalnya cuma kamu kenal biasa saja, tetapi lama-lama kehadirannya terasa berbeda?

Seseorang yang bisa membuat hari biasa jadi terasa lebih menyenangkan, hanya lewat obrolan sederhana atau cerita random.

Mungkin dia nggak selalu punya alasan untuk menghubungimu, tetapi terkadang selalu menemukan hal kecil yang ingin diceritakan kepadamu.

Lucunya, mungkin orang itu nggak sadar kalau hal-hal sederhana tentang dirimu ternyata bisa membuat seseorang tersenyum sendiri.

Dan sepertinya, ada seseorang yang belakangan ini ingin mengenalmu lebih dekat.

Kira-kira, kamu bisa menebak siapa orangnya?`

const storyLines = [
  'Katanya, di luar sana banyak cerita cinta yang terlihat sempurna... penuh bunga, pujian, dan hal-hal megah yang sering bikin orang lain iri melihatnya.',
  'Sampai kadang orang lupa, bahwa kisah yang paling membahagiakan bukan yang selalu terlihat paling indah di mata dunia...',
  'Melainkan cerita yang nyata, sederhana, dan membuat dua orang tetap nyaman menjadi diri mereka sendiri.',
  'Sejak mengenalmu, Disty, aku sadar bahwa aku tidak pernah butuh cerita yang serba sempurna. Denganmu, hal-hal kecil saja sudah cukup membuatku bersyukur.',
  'Tawa yang muncul tiba-tiba, obrolan sederhana sampai lupa waktu, dan caramu membuat hari biasa terasa lebih hangat—semuanya terasa jauh lebih berharga.',
  'Mungkin kisah kita bukan dongeng paling megah, dan aku pun masih punya banyak kekurangan yang sedang terus aku perbaiki.',
  'Tapi ada satu hal yang paling aku yakini: perasaan ini tulus, bukan untuk dipamerkan ke siapa-siapa, melainkan untuk dijaga bersama.',
  'Dan seandainya aku diberi kesempatan untuk mengulang waktu, jatuh cinta lagi dari awal, bahkan sampai 1000 kali sekalipun...',
  'Di antara seribu pilihan dan seribu kemungkinan, jawabanku tetap sama—aku akan selalu memilih kamu, lagi dan lagi. ♡',
]

const storyText = storyLines.join('\n\n')

const questionTitle = 'Disty, Will You Be My Girlfriend?'

const questionDescription =
  'Aku tidak menjanjikan cerita yang sempurna di mata dunia, tapi aku berjanji akan selalu menghargai setiap hal kecil bersamamu dan memilih kamu sampai 1000x lagi.'

// Soft glowing aurora gradients (zero blur filter = silky smooth 60fps)
const proposalAuroraOrbs = [
  { id: 'one', className: 'aurora-one' },
  { id: 'two', className: 'aurora-two' },
  { id: 'three', className: 'aurora-three' },
  { id: 'four', className: 'aurora-four' },
]

// Luminous romantic bokeh circles framing left & right sides
const proposalBokeh = [
  { id: 1, left: '6%', top: '14%', size: 110, delay: '0s', duration: '9s', variant: 'rose' },
  { id: 2, left: '16%', top: '38%', size: 64, delay: '-2.5s', duration: '7.5s', variant: 'gold' },
  { id: 3, left: '8%', top: '68%', size: 130, delay: '-4s', duration: '11s', variant: 'pearl' },
  { id: 4, left: '21%', top: '84%', size: 54, delay: '-1.2s', duration: '8s', variant: 'rose' },
  { id: 5, left: '84%', top: '16%', size: 120, delay: '-3s', duration: '10s', variant: 'pearl' },
  { id: 6, left: '78%', top: '44%', size: 70, delay: '-5.5s', duration: '8.5s', variant: 'gold' },
  { id: 7, left: '86%', top: '72%', size: 105, delay: '-1.8s', duration: '9.5s', variant: 'rose' },
  { id: 8, left: '73%', top: '86%', size: 58, delay: '-4.2s', duration: '7.8s', variant: 'pearl' },
]

// Twinkling stars & golden sparkles across the backdrop
const proposalSparkles = [
  { id: 1, left: '5%', top: '12%', symbol: '✦', size: 18, delay: '0s', duration: '3.2s' },
  { id: 2, left: '14%', top: '28%', symbol: '✨', size: 19, delay: '1.1s', duration: '3.6s' },
  { id: 3, left: '9%', top: '52%', symbol: '✧', size: 22, delay: '0.5s', duration: '2.9s' },
  { id: 4, left: '19%', top: '72%', symbol: '✦', size: 15, delay: '1.8s', duration: '3.4s' },
  { id: 5, left: '7%', top: '88%', symbol: '✨', size: 18, delay: '0.8s', duration: '3.8s' },
  { id: 6, left: '91%', top: '13%', symbol: '✨', size: 20, delay: '1.4s', duration: '3.5s' },
  { id: 7, left: '83%', top: '31%', symbol: '✦', size: 16, delay: '0.3s', duration: '3.1s' },
  { id: 8, left: '92%', top: '56%', symbol: '✧', size: 22, delay: '2.0s', duration: '3.9s' },
  { id: 9, left: '81%', top: '75%', symbol: '✨', size: 17, delay: '0.9s', duration: '3.3s' },
  { id: 10, left: '90%', top: '90%', symbol: '✦', size: 18, delay: '1.6s', duration: '3.7s' },
  { id: 11, left: '28%', top: '8%', symbol: '✧', size: 15, delay: '2.2s', duration: '3.4s' },
  { id: 12, left: '71%', top: '8%', symbol: '✦', size: 15, delay: '0.6s', duration: '3.0s' },
]

// Graceful floating hearts, sakura petals & shimmer motes
const proposalFloatingElements = [
  { id: 1, symbol: '💗', size: 24, left: '5%', duration: '12s', delay: '0s', opacity: 0.8 },
  { id: 2, symbol: '🌸', size: 22, left: '11%', duration: '15s', delay: '-3s', opacity: 0.78 },
  { id: 3, symbol: '✨', size: 19, left: '17%', duration: '13.5s', delay: '-7s', opacity: 0.85 },
  { id: 4, symbol: '💖', size: 25, left: '23%', duration: '16s', delay: '-5s', opacity: 0.72 },
  { id: 5, symbol: '♡', size: 23, left: '31%', duration: '14s', delay: '-10s', opacity: 0.65 },
  { id: 6, symbol: '🌸', size: 20, left: '69%', duration: '14.5s', delay: '-2s', opacity: 0.75 },
  { id: 7, symbol: '💗', size: 26, left: '76%', duration: '12.5s', delay: '-8s', opacity: 0.8 },
  { id: 8, symbol: '🎀', size: 22, left: '82%', duration: '17s', delay: '-4s', opacity: 0.7 },
  { id: 9, symbol: '✨', size: 20, left: '88%', duration: '13s', delay: '-9s', opacity: 0.85 },
  { id: 10, symbol: '🌸', size: 23, left: '94%', duration: '15.5s', delay: '-6s', opacity: 0.78 },
  { id: 11, symbol: '💕', size: 22, left: '14%', duration: '18s', delay: '-12s', opacity: 0.7 },
  { id: 12, symbol: '♡', size: 24, left: '85%', duration: '16.5s', delay: '-11s', opacity: 0.7 },
]

// Soft rising luminous dust particles
const proposalLightMotes = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 29 + 5) % 95}%`,
  top: `${(i * 41 + 9) % 92}%`,
  size: `${4 + (i % 3) * 3}px`,
  delay: `${-(i * 0.9)}s`,
  duration: `${5 + (i % 4) * 1.6}s`,
}))

// Fairytale Twilight Sky: twinkling stars (zero blur lag)
const proposalFairyStars = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 9) % 97}%`,
  top: `${(i * 47 + 6) % 92}%`,
  size: `${2 + (i % 3) * 1.2}px`,
  delay: `${-(i * 0.45)}s`,
  duration: `${2.2 + (i % 4) * 0.7}s`,
  gold: i % 3 === 0,
}))

// Fairytale Golden Shooting Stars
const proposalFairyMeteors = [
  { id: 1, top: '12%', left: '10%', duration: '6.5s', delay: '0.5s', angle: -24, length: 145 },
  { id: 2, top: '20%', left: '68%', duration: '7.8s', delay: '3.2s', angle: -28, length: 165 },
  { id: 3, top: '34%', left: '16%', duration: '8.5s', delay: '5.5s', angle: -22, length: 130 },
]

// Warm Amber-Gold Fairy Fireflies
const proposalFairyFireflies = [
  { id: 1, left: '7%', top: '22%', size: 8, delay: '0s', duration: '7s' },
  { id: 2, left: '14%', top: '48%', size: 10, delay: '-2s', duration: '8.5s' },
  { id: 3, left: '9%', top: '74%', size: 7, delay: '-4s', duration: '6.5s' },
  { id: 4, left: '21%', top: '36%', size: 6, delay: '-1.5s', duration: '9s' },
  { id: 5, left: '19%', top: '86%', size: 9, delay: '-3.5s', duration: '7.5s' },
  { id: 6, left: '89%', top: '19%', size: 9, delay: '-1s', duration: '8s' },
  { id: 7, left: '83%', top: '42%', size: 7, delay: '-5s', duration: '7.2s' },
  { id: 8, left: '91%', top: '66%', size: 10, delay: '-2.8s', duration: '8.8s' },
  { id: 9, left: '79%', top: '82%', size: 8, delay: '-4.2s', duration: '6.8s' },
  { id: 10, left: '76%', top: '24%', size: 6, delay: '-0.8s', duration: '9.2s' },
]

// Drifting Royal Fairytale Motifs framing the storybook
const proposalFairyMotifs = [
  { id: 1, symbol: '✨', size: 22, left: '6%', duration: '12s', delay: '0s', opacity: 0.85 },
  { id: 2, symbol: '🦋', size: 22, left: '12%', duration: '15.5s', delay: '-3s', opacity: 0.8 },
  { id: 3, symbol: '👑', size: 20, left: '18%', duration: '17s', delay: '-7s', opacity: 0.72 },
  { id: 4, symbol: '🌸', size: 21, left: '24%', duration: '14s', delay: '-11s', opacity: 0.76 },
  { id: 5, symbol: '💫', size: 22, left: '9%', duration: '16s', delay: '-5s', opacity: 0.82 },
  { id: 6, symbol: '✨', size: 23, left: '76%', duration: '13.5s', delay: '-2s', opacity: 0.85 },
  { id: 7, symbol: '🦋', size: 22, left: '83%', duration: '15s', delay: '-6s', opacity: 0.8 },
  { id: 8, symbol: '💖', size: 22, left: '89%', duration: '14.5s', delay: '-9s', opacity: 0.78 },
  { id: 9, symbol: '👑', size: 20, left: '93%', duration: '16.5s', delay: '-4s', opacity: 0.72 },
  { id: 10, symbol: '✧', size: 24, left: '80%', duration: '18s', delay: '-12s', opacity: 0.75 },
]

export default function LoveProposal({
  onBackToHello,
  onExploreAgain,
  onBack,
  initialPage = 'intro',
  onPageChange,
}) {
  const [page, setPage] = useState(initialPage)
  const [whatsappOpened, setWhatsappOpened] = useState(false)
  const [clickHearts, setClickHearts] = useState([])
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [showFairytaleEntrance, setShowFairytaleEntrance] = useState(false)
  const audioRef = useRef(null)

  const isFairytale = page === 'question' || page === 'closing'
  const shouldPlayMusic = page === 'question'

  const [typedLetter, setTypedLetter] = useState('')
  const [typedStory, setTypedStory] = useState('')
  const [typedQuestion, setTypedQuestion] = useState('')

  const [showEkhem, setShowEkhem] = useState(false)
  const [showFirstMystery, setShowFirstMystery] = useState(false)
  const [suspenseStep, setSuspenseStep] = useState(0)

  const typingTimerRef = useRef(null)

  useEffect(() => {
    onPageChange?.(page)
  }, [page, onPageChange])

  // Putar letter-song3.mp3 HANYA di halaman cerita '1000x' ('question'); hentikan di 'intro', 'letter', & 'closing'
  useEffect(() => {
    const audio = audioRef.current

    if (!shouldPlayMusic) {
      document.querySelectorAll('audio').forEach((audioEl) => {
        audioEl.pause()
      })
      if (audio) {
        audio.pause()
        audio.currentTime = 0
      }
      setMusicPlaying(false)
      try {
        sessionStorage.removeItem(PROPOSAL_MUSIC_TIME_KEY)
      } catch {
        // ignore
      }
      return
    }

    if (!audio) return
    audio.volume = 0.6

    // Restore posisi lagu jika halaman di-refresh saat berada di question
    const restoreTime = () => {
      try {
        const saved = parseFloat(sessionStorage.getItem(PROPOSAL_MUSIC_TIME_KEY) || '0')
        if (saved && Number.isFinite(saved) && saved > 0) {
          if (!audio.duration || saved < audio.duration) {
            audio.currentTime = saved
          }
        }
      } catch {
        // ignore
      }
    }

    if (audio.readyState >= 1) {
      restoreTime()
    } else {
      audio.addEventListener('loadedmetadata', restoreTime, { once: true })
    }

    let isCancelled = false
    let cleanupListeners = null

    const tryPlay = async () => {
      try {
        await audio.play()
        if (!isCancelled) setMusicPlaying(true)
      } catch {
        if (!isCancelled) setMusicPlaying(false)
        const handleGesture = async () => {
          if (cleanupListeners) cleanupListeners()
          if (isCancelled) return
          try {
            await audio.play()
            if (!isCancelled) setMusicPlaying(true)
          } catch {
            // ignore
          }
        }

        const events = ['pointerdown', 'touchstart', 'click', 'keydown']
        cleanupListeners = () => {
          events.forEach((evt) => {
            window.removeEventListener(evt, handleGesture, { capture: true })
          })
        }
        events.forEach((evt) => {
          window.addEventListener(evt, handleGesture, { capture: true, once: true, passive: true })
        })
      }
    }

    tryPlay()

    return () => {
      isCancelled = true
      if (cleanupListeners) cleanupListeners()
    }
  }, [shouldPlayMusic])

  // Pastikan audio berhenti saat komponen unmount
  useEffect(() => {
    const audio = audioRef.current
    return () => {
      if (audio) audio.pause()
    }
  }, [])

  // Efek tirai transisi ke halaman Fairytale
  useEffect(() => {
    if (page !== 'question') return
    setShowFairytaleEntrance(true)
    const timer = setTimeout(() => setShowFairytaleEntrance(false), 1400)
    return () => clearTimeout(timer)
  }, [page])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play().then(() => setMusicPlaying(true)).catch(() => {})
    } else {
      audio.pause()
      setMusicPlaying(false)
    }
  }

  const handleEnterFairytale = () => {
    setPage('question')
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.6
      audio.play().then(() => setMusicPlaying(true)).catch(() => {})
    }
  }

  // Efek klik/sentuh romantis di layar (micro-interaction delight)
  const handlePageClick = (e) => {
    if (e.target.closest('button') || e.target.closest('a') || e.target.closest('.proposal-music-pill')) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const symbols = isFairytale
      ? ['✨', '💫', '👑', '💖', '🦋']
      : ['💗', '💖', '✨', '💕', '🌸']

    const newHeart = {
      id: Date.now() + Math.random(),
      x,
      y,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
    }

    setClickHearts((prev) => [...prev.slice(-6), newHeart])

    setTimeout(() => {
      setClickHearts((prev) => prev.filter((h) => h.id !== newHeart.id))
    }, 1100)
  }

  // MENGETIK SURAT
  useEffect(() => {
    if (page !== 'letter') return

    setTypedLetter('')
    let index = 0

    const timer = setInterval(() => {
      index += 1
      setTypedLetter(letterText.slice(0, index))

      if (index >= letterText.length) {
        clearInterval(timer)
      }
    }, 85)

    return () => clearInterval(timer)
  }, [page])

  // MENGETIK DONGENG DAN JEDA ANTAR-CARD
  useEffect(() => {
    if (page !== 'question') return

    setTypedStory('')
    setTypedQuestion('')
    setShowEkhem(false)
    setShowFirstMystery(false)
    setSuspenseStep(0)

    let storyIndex = 0
    let ekhemDelay = null
    let mysteryDelay = null

    const storyTimer = setInterval(() => {
      storyIndex += 1
      setTypedStory(storyText.slice(0, storyIndex))

      if (storyIndex >= storyText.length) {
        clearInterval(storyTimer)

        ekhemDelay = setTimeout(() => {
          setShowEkhem(true)

          mysteryDelay = setTimeout(() => {
            setShowFirstMystery(true)
          }, 2000)
        }, 900)
      }
    }, 150)

    return () => {
      clearInterval(storyTimer)
      clearTimeout(ekhemDelay)
      clearTimeout(mysteryDelay)

      if (typingTimerRef.current) {
        clearInterval(typingTimerRef.current)
        typingTimerRef.current = null
      }
    }
  }, [page])

  // MEMBUKA PERTANYAAN TERAKHIR
  function revealQuestion() {
    setSuspenseStep(3)
    setTypedQuestion('')

    let questionIndex = 0

    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current)
    }

    typingTimerRef.current = setInterval(() => {
      questionIndex += 1
      setTypedQuestion(questionTitle.slice(0, questionIndex))

      if (questionIndex >= questionTitle.length) {
        clearInterval(typingTimerRef.current)
        typingTimerRef.current = null
      }
    }, 150)
  }

  // MEMBUKA WHATSAPP PEMILIK LINK
  function contactOwner() {
    const message = [
      'Hai, aku Disty. ❤️',
      '',
      'Aku sudah membaca pertanyaanmu:',
      '',
      `"${questionTitle}"`,
      '',
      'Dan ini jawabanku:',
      '',
      'Iya, aku mau! ❤️✨',
      '',
      'Terima kasih sudah membuat kejutan manis ini untukku. ♡',
    ].join('\n')

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`

    // Buka WhatsApp di tab baru.
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    // Tampilkan tombol Selanjutnya.
    setWhatsappOpened(true)
  }

  function resetProposal() {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current)
      typingTimerRef.current = null
    }

    setPage('intro')
    setTypedLetter('')
    setTypedStory('')
    setTypedQuestion('')
    setShowEkhem(false)
    setShowFirstMystery(false)
    setSuspenseStep(0)
  }

  function continueToClosing() {
    setPage('closing')
  }

  function goToHello() {
    if (onBackToHello) {
      onBackToHello()
    } else {
      resetProposal()
    }
  }

  function exploreAgain() {
    if (onExploreAgain) {
      onExploreAgain()
    } else {
      resetProposal()
    }
  }

  const pageContent = {
    intro: (
      <motion.section
        key="intro"
        className="proposal-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.7 }}
      >
        {onBack && (
          <button
            type="button"
            className="proposal-back-button"
            onClick={onBack}
            aria-label="Kembali ke halaman sebelumnya"
          >
            <ArrowLeft size={16} />
            Kembali
          </button>
        )}

        <div className="proposal-date">
          <Sparkles size={14} />
          DECEMBER 17 · A LITTLE SURPRISE
        </div>

        <motion.div
          className="proposal-envelope"
          animate={{ y: [0, -8, 0], rotate: [0, 2, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <MailOpen size={54} strokeWidth={1.3} />
          <Heart className="proposal-envelope-heart" size={23} />
        </motion.div>

        <p className="proposal-eyebrow">ONE LAST SURPRISE</p>

        <h1>
          There's Something
          <br />
          I Want to Tell You
        </h1>

        <p className="proposal-description">
          Sebelum semuanya selesai, ada satu hal kecil
          yang ingin aku sampaikan kepadamu.
        </p>

        <button
          className="proposal-button proposal-button-primary"
          onClick={() => setPage('letter')}
        >
          Buka suratnya
          <ArrowRight size={17} />
        </button>

        <p className="proposal-footnote">
          Made with a little courage and lots of care ♡
        </p>
      </motion.section>
    ),

    letter: (
      <motion.section
        key="letter"
        className="proposal-content proposal-letter"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.7 }}
      >
        <button
          className="proposal-back-button"
          onClick={() => setPage('intro')}
        >
          <ArrowLeft size={16} />
          Kembali
        </button>

        <motion.div
          className="proposal-mini-icon"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart size={26} fill="currentColor" />
          </motion.div>
          <span className="proposal-mini-icon-ring" aria-hidden="true" />
        </motion.div>

        <p className="proposal-eyebrow">
          <Sparkles size={13} /> A LITTLE HINT FOR YOU <Sparkles size={13} />
        </p>

        <h1 className="proposal-disty-heading">Dear Disty, 💌</h1>

        <div className="proposal-letter-text proposal-letter-typed">
          <span className="proposal-letter-corner-sparkle" aria-hidden="true">✦</span>
          <span>{typedLetter}</span>
          {typedLetter.length < letterText.length && (
            <span className="proposal-typing-cursor">|</span>
          )}
        </div>

        {typedLetter.length >= letterText.length && (
          <motion.button
            className="proposal-button proposal-button-primary proposal-button-pulse"
            onClick={handleEnterFairytale}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            Penasaran...
            <Heart size={18} fill="currentColor" />
          </motion.button>
        )}
      </motion.section>
    ),

    question: (
      <motion.section
        key="question"
        className="proposal-content proposal-question-page"
        initial={{ opacity: 0, scale: 0.8, y: 48, rotateX: 14, filter: 'blur(6px)' }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.92, y: -24, filter: 'blur(4px)' }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="proposal-floating-hearts" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, index) => (
            <motion.span
              key={index}
              style={{ left: `${(index * 37) % 100}%` }}
              initial={{ opacity: 0, y: 50, scale: 0.5 }}
              animate={{
                opacity: [0, 0.85, 0],
                y: -480,
                x: [0, 25, -20, 0],
                rotate: [0, 20, -20, 0],
              }}
              transition={{
                duration: 5 + (index % 4),
                delay: index * 0.25,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {index % 2 === 0 ? '♥' : '♡'}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="proposal-big-heart"
          initial={{ scale: 0, rotate: -35 }}
          animate={{ scale: [0, 1.2, 1], rotate: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: 'backOut' }}
        >
          <motion.div
            animate={{ scale: [1, 1.13, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart size={52} fill="currentColor" />
          </motion.div>
        </motion.div>

        <motion.p
          className="proposal-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          IF I COULD CHOOSE 1000X · FOR DISTY
        </motion.p>

        <div className="proposal-story-frame">
          <div className="proposal-story-heading">
            <span>📖</span>
            <span>Kalau Diberi 1000x Kesempatan...</span>
            <span>✨</span>
          </div>

          <div className="proposal-story-text">
            <span className="proposal-story-typed">
              {typedStory}
              {typedStory.length < storyText.length && (
                <span className="proposal-typing-cursor">|</span>
              )}
            </span>
          </div>
        </div>

        {showFirstMystery && suspenseStep === 0 && (
          <motion.div
            className="proposal-suspense"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="proposal-mystery-icon">🤫</span>

            <p className="proposal-mystery-title">
              Sebentar... ada satu hal lagi!
            </p>

            <span className="proposal-mystery-description">
              Seperti lagu &ldquo;1000x&rdquo; yang lagi berputar sekarang,
              ada satu alasan kenapa dari tadi aku terus bilang ingin
              memilih kamu lagi dan lagi...
            </span>

            <motion.button
              className="proposal-button proposal-button-primary proposal-mystery-button"
              onClick={() => setSuspenseStep(1)}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              Memangnya apa alasannya? 👀
              <ArrowRight size={17} />
            </motion.button>
          </motion.div>
        )}

        {suspenseStep === 1 && (
          <motion.div
            className="proposal-suspense proposal-mystery-card"
            initial={{ opacity: 0, y: 35, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
          >
            <motion.div
              className="proposal-mystery-seal"
              animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🔐
            </motion.div>

            <p className="proposal-mystery-title">
              Satu pilihan yang nggak pernah berubah...
            </p>

            <span className="proposal-mystery-description">
              Cinta yang paling tulus bukan yang terlihat paling sempurna
              di mata orang lain—melainkan yang tetap bertahan memilih orang
              yang sama, bahkan setelah 1000 hari berganti. Dan nama orang itu
              terdiri dari lima huruf. 💌
            </span>

            <motion.div
              className="proposal-mystery-dots"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ✦ ✦ ✦
            </motion.div>

            <motion.button
              className="proposal-button proposal-button-primary proposal-mystery-button"
              onClick={() => setSuspenseStep(2)}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              Buka pilihannya...
              <Sparkles size={17} />
            </motion.button>
          </motion.div>
        )}

        {suspenseStep === 2 && (
          <motion.div
            className="proposal-suspense proposal-mystery-card"
            initial={{ opacity: 0, scale: 0.7, rotateX: 15 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 0.9, type: 'spring' }}
          >
            <motion.div
              className="proposal-mystery-seal"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💗
            </motion.div>

            <p className="proposal-mystery-title">
              Disty, dengar baik-baik ya...
            </p>

            <span className="proposal-mystery-description">
              Aku nggak butuh kisah sempurna untuk dipamerkan ke dunia.
              Aku cuma ingin memulai cerita nyata kita sendiri—dan memilih
              kamu bahkan sampai 1000x lagi. 🤍
            </span>

            <motion.button
              className="proposal-button proposal-button-primary proposal-mystery-button"
              onClick={revealQuestion}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              Aku siap mendengarnya 💌
              <ArrowRight size={17} />
            </motion.button>
          </motion.div>
        )}

        {suspenseStep === 3 && (
          <motion.div
            className="proposal-final-question"
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, type: 'spring' }}
          >
            <span className="proposal-question-sparkle">✦</span>

            <motion.p
              className="proposal-question-reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              AND FINALLY...
            </motion.p>

            <motion.h1
              className="proposal-question-title"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {typedQuestion}
              {typedQuestion.length < questionTitle.length && (
                <span className="proposal-typing-cursor">|</span>
              )}
            </motion.h1>

            {typedQuestion.length === questionTitle.length && (
              <>
                <motion.p
                  className="proposal-description"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9 }}
                >
                  {questionDescription}
                </motion.p>

                <motion.div
                  className="proposal-choice-list"
                  initial={{ opacity: 0, y: 35, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 1.2,
                    type: 'spring',
                  }}
                >
                  <p className="proposal-description proposal-answer-invitation">
                    Apa pun jawabanmu, aku ingin mendengarnya langsung darimu.
                  </p>

                  <button
                    className="proposal-button proposal-button-primary"
                    onClick={contactOwner}
                  >
                    <MessageCircle size={18} />
                    Jawab Langsung kepada Pemilik Link
                    <ArrowRight size={17} />
                  </button>
                  {whatsappOpened && (
                    <motion.button
                      className="proposal-button proposal-button-primary"
                      onClick={continueToClosing}
                      initial={{ opacity: 0, y: 15, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      Selanjutnya
                      <ArrowRight size={17} />
                    </motion.button>
                  )}
                </motion.div>
              </>
            )}
          </motion.div>
        )}
      </motion.section>
    ),

    closing: (
      <motion.section
        key="closing"
        className="proposal-content proposal-closing-page"
        initial={{ opacity: 0, y: 34, scale: 0.92, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Animated 17th Birthday Cat Entrance */}
        <motion.div
          className="proposal-closing-cat-stage"
          initial={{ opacity: 0, x: -95, y: 14, scale: 0.76, rotate: -7 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.18 }}
        >
          <span className="cat-sparkle cat-sparkle-left" aria-hidden="true">✨</span>
          <span className="cat-sparkle cat-sparkle-right" aria-hidden="true">🎉</span>
          <span className="cat-sparkle cat-sparkle-bottom" aria-hidden="true">💗</span>

          <motion.div
            className="proposal-closing-cat-card"
            animate={{ y: [0, -6, 0], rotate: [-1.2, 1.4, -1.2] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.04, rotate: 1 }}
          >
            <img
              src={catBirthdayImg}
              alt="Kucing lucu membawa kue ulang tahun ke-17 untuk Disty"
              className="proposal-closing-cat-img"
            />
          </motion.div>

          <motion.div
            className="proposal-closing-cat-badge"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            🎂 Special 17th Cake Delivery! 🐾
          </motion.div>
        </motion.div>

        <motion.p
          className="proposal-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          THE END, BUT A SWEET MEMORY
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.65 }}
        >
          Thank You, Disty 💌
        </motion.h1>

        <motion.p
          className="proposal-description"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.65 }}
        >
          Terima kasih sudah membaca semuanya, Disty.
          Kita bisa membicarakannya langsung saat kamu siap.
          Apa pun jawabanmu nanti, aku akan menghargainya.
        </motion.p>

        <motion.p
          className="proposal-description"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.65 }}
        >
          Selamat ulang tahun yang ke-17 sekali lagi. Semoga banyak
          hal indah datang ke hidupmu. Jangan lupa bahagia, ya. 🎀
        </motion.p>

        <motion.div
          className="proposal-closing-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.65 }}
        >
          <button
            className="proposal-button proposal-button-primary"
            onClick={goToHello}
          >
            <Home size={17} />
            Kembali ke Utama
          </button>

          <button
            className="proposal-button proposal-button-secondary"
            onClick={exploreAgain}
          >
            <Compass size={17} />
            Explore Again
          </button>

          <button
            className="proposal-button proposal-button-secondary"
            onClick={resetProposal}
          >
            <RotateCcw size={16} />
            Baca lagi
          </button>
        </motion.div>
      </motion.section>
    ),
  }

  return (
    <main className={`proposal-page ${isFairytale ? 'is-fairytale' : ''}`} onClick={handlePageClick}>
      {/* BACKGROUND AUDIO (Khusus halaman Fairytale & Closing: letter-song3.mp3) */}
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}letter-song3.mp3`}
        loop
        preload="auto"
        onTimeUpdate={() => {
          if (shouldPlayMusic && audioRef.current && !audioRef.current.paused) {
            try {
              sessionStorage.setItem(PROPOSAL_MUSIC_TIME_KEY, String(audioRef.current.currentTime))
            } catch {
              // ignore
            }
          }
        }}
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />

      {/* FLOATING MUSIC PILL (Tampil hanya di halaman cerita '1000x' / 'question') */}
      {shouldPlayMusic && (
        <motion.button
          type="button"
          className={`proposal-music-pill is-fairytale ${musicPlaying ? 'is-playing' : ''}`}
          onClick={toggleMusic}
          initial={{ opacity: 0, y: -14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={musicPlaying ? 'Jeda musik dongeng' : 'Putar musik dongeng'}
        >
          <Music2 size={15} />
          <span>{musicPlaying ? '1000x — Ghea Indrawari ♡' : 'Putar 1000x ♡'}</span>
          {musicPlaying && (
            <div className="proposal-music-mini-eq" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          )}
        </motion.button>
      )}

      {/* TIRAI TRANSISI MASUK HALAMAN FAIRYTALE */}
      {showFairytaleEntrance && (
        <div className="proposal-fairytale-curtain" aria-hidden="true" />
      )}

      {/* BACKGROUND 1: DAYLIGHT ROSE-GOLD AURORA & BOKEH (Untuk 'intro' & 'letter') */}
      <div className={`proposal-daylight-backdrop ${isFairytale ? 'is-hidden' : ''}`} aria-hidden="true">
        <div className="proposal-aurora-layer">
          {proposalAuroraOrbs.map((orb) => (
            <div key={orb.id} className={`proposal-aurora-orb ${orb.className}`} />
          ))}
          <div className="proposal-mist-glow mist-one" />
          <div className="proposal-mist-glow mist-two" />
        </div>

        <div className="proposal-bokeh-layer">
          {proposalBokeh.map((b) => (
            <span
              key={b.id}
              className={`proposal-bokeh bokeh-${b.variant}`}
              style={{
                left: b.left,
                top: b.top,
                width: `${b.size}px`,
                height: `${b.size}px`,
                animationDelay: b.delay,
                animationDuration: b.duration,
              }}
            />
          ))}
        </div>

        <div className="proposal-motes-layer">
          {proposalLightMotes.map((mote) => (
            <span
              key={mote.id}
              className="proposal-light-mote"
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
                animationDelay: mote.delay,
                animationDuration: mote.duration,
              }}
            />
          ))}
        </div>

        <div className="proposal-sparkles-container">
          {proposalSparkles.map((sparkle) => (
            <span
              key={sparkle.id}
              className="proposal-celestial-sparkle"
              style={{
                left: sparkle.left,
                top: sparkle.top,
                fontSize: sparkle.size,
                animationDelay: sparkle.delay,
                animationDuration: sparkle.duration,
              }}
            >
              {sparkle.symbol}
            </span>
          ))}
        </div>

        <div className="proposal-floating">
          {proposalFloatingElements.map((item) => (
            <span
              key={item.id}
              className="proposal-floating-item"
              style={{
                left: item.left,
                fontSize: `${item.size}px`,
                animationDuration: item.duration,
                animationDelay: item.delay,
                '--float-opacity': item.opacity,
              }}
            >
              {item.symbol}
            </span>
          ))}
        </div>
      </div>

      {/* BACKGROUND 2: ENCHANTED ROYAL FAIRYTALE TWILIGHT (Khusus 'question' & 'closing') */}
      <div className={`proposal-fairytale-backdrop ${isFairytale ? 'is-active' : ''}`} aria-hidden="true">
        <div className="fairytale-nebula nebula-left" />
        <div className="fairytale-nebula nebula-right" />
        <div className="fairytale-nebula nebula-horizon" />

        {/* Delicate Rotating Golden Stardust Rings */}
        <div className="fairytale-orbital-arc arc-left" />
        <div className="fairytale-orbital-arc arc-right" />

        {/* Glowing Crescent Moon */}
        <div className="fairytale-moon">
          <span className="fairytale-moon-halo" />
          <span className="fairytale-moon-glyph">☾</span>
        </div>

        {/* Twinkling Royal Night Stars */}
        <div className="fairytale-stars-layer">
          {proposalFairyStars.map((star) => (
            <span
              key={star.id}
              className={`fairytale-star ${star.gold ? 'is-gold' : ''}`}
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

        {/* Golden Shooting Stars */}
        <div className="fairytale-meteors-layer">
          {proposalFairyMeteors.map((m) => (
            <div
              key={m.id}
              className="fairytale-meteor"
              style={{
                top: m.top,
                left: m.left,
                animationDuration: m.duration,
                animationDelay: m.delay,
                transform: `rotate(${m.angle}deg)`,
              }}
            >
              <div className="fairytale-meteor-head" />
              <div className="fairytale-meteor-tail" style={{ width: `${m.length}px` }} />
            </div>
          ))}
        </div>

        {/* Warm Amber-Gold Fairy Fireflies */}
        <div className="fairytale-fireflies-layer">
          {proposalFairyFireflies.map((f) => (
            <span
              key={f.id}
              className="fairytale-firefly"
              style={{
                left: f.left,
                top: f.top,
                width: `${f.size}px`,
                height: `${f.size}px`,
                animationDelay: f.delay,
                animationDuration: f.duration,
              }}
            />
          ))}
        </div>

        {/* Floating Royal Motifs */}
        <div className="fairytale-motifs-layer">
          {proposalFairyMotifs.map((item) => (
            <span
              key={item.id}
              className="fairytale-motif-item"
              style={{
                left: item.left,
                fontSize: `${item.size}px`,
                animationDuration: item.duration,
                animationDelay: item.delay,
                '--motif-opacity': item.opacity,
              }}
            >
              {item.symbol}
            </span>
          ))}
        </div>
      </div>

      {/* CLICK / TAP HEARTS DELIGHT */}
      <div className="proposal-click-sparks" aria-hidden="true">
        {clickHearts.map((h) => (
          <motion.span
            key={h.id}
            className="proposal-click-heart"
            style={{ left: h.x, top: h.y }}
            initial={{ opacity: 1, scale: 0.6, y: 0 }}
            animate={{ opacity: 0, scale: 1.4, y: -45 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            {h.symbol}
          </motion.span>
        ))}
      </div>

      {/* MAIN PREMIUM CARD */}
      <motion.div
        className={`proposal-card ${isFairytale ? 'is-fairytale' : ''}`}
        initial={{ opacity: 0, y: 35, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence mode="wait">
          {pageContent[page]}
        </AnimatePresence>
      </motion.div>

      <footer className={`proposal-footer ${isFairytale ? 'is-fairytale' : ''}`}>
        DEAR DISTY <span>♥</span> DECEMBER 17
      </footer>
    </main>
  )
}
