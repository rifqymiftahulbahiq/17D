import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Music2,
  Pause,
  Play,
  Sparkles,
  BookHeart,
  X,
  Maximize2,
  Camera,
  Image as ImageIcon,
} from 'lucide-react'

import D1 from './assets/photos/D1.jpeg'
import D2 from './assets/photos/D2.jpeg'
import D4 from './assets/photos/D4.jpeg'

import './PhotoGallery.css'

const photos = [
  {
    src: D1,
    title: 'A Little Moment',
    caption: 'A little moment, a lovely memory ♡',
    description:
      'Sometimes the smallest moments become the sweetest memories. A little photo, a little smile, and a memory worth keeping.',
    date: '17 Desember • Special Moment ♡',
    subQuote: 'One of my favorite moments with you.',
  },
  {
    src: D2,
    title: 'A Lovely Smile',
    caption: 'Some smiles are worth remembering.',
    description:
      'There are moments that feel ordinary when they happen, but somehow become special when we remember them.',
    date: 'Sweet Day • Always in My Heart ♡',
    subQuote: 'Senyum manis yang selalu berhasil bikin hari-hari jadi jauh lebih indah. ♡',
  },
  {
    src: D4,
    title: 'A Beautiful Memory',
    caption: 'A beautiful day, a beautiful memory.',
    description:
      'A little collection of moments that deserve a place in this tiny corner of memories.',
    date: 'Cherished Day • Beautiful Memory ♡',
    subQuote: 'Setiap detik bersamamu adalah kenangan manis yang selalu aku syukuri. ✨',
  },
]

const stories = [
  {
    title: 'A Little Smile',
    emoji: '🌷',
    text: `Kadang, hal sederhana bisa menjadi sesuatu yang istimewa.

Seperti melihat seseorang tersenyum, membaca pesan singkat, atau mendengar cerita random yang sebenarnya nggak terlalu penting.

Tapi entah kenapa, hal-hal kecil seperti itu bisa membuat hari terasa sedikit lebih menyenangkan.

Dan mungkin, salah satu hal sederhana yang paling aku suka adalah melihat kamu tersenyum. ♡`,
  },
  {
    title: 'The Random Things',
    emoji: '💌',
    text: `Kalau dipikir-pikir, lucu juga ya.

Ada banyak hal yang sebenarnya biasa saja, tetapi bisa terasa berbeda ketika diceritakan kepada seseorang yang spesial.

Mulai dari cerita hari ini, hal random yang terjadi di sekolah, sampai obrolan yang kadang nggak jelas arahnya.

Ternyata, bukan selalu tentang topik obrolannya.

Kadang, yang membuatnya menyenangkan adalah orang yang diajak ngobrol. 💗`,
  },
  {
    title: 'A Small Wish',
    emoji: '✨',
    text: `Aku nggak tahu akan ada berapa banyak cerita yang bisa kita buat ke depannya.

Tapi aku berharap, semoga akan ada lebih banyak momen sederhana yang bisa kita kenang.

Lebih banyak tawa, lebih banyak cerita, dan lebih banyak hari yang terasa menyenangkan.

Semoga kamu selalu punya alasan untuk tersenyum, bahkan di hari yang terasa biasa saja.

And I hope, someday, this little website becomes one of those memories. ♡`,
  },
]

// 8 Lightweight precomputed burst particles (GPU friendly, zero jank)
const burstParticles = [
  { emoji: '💖', x: 0, y: -72, scale: 1.35, rotate: 0 },
  { emoji: '✨', x: 52, y: -52, scale: 1.15, rotate: 20 },
  { emoji: '💕', x: 72, y: 0, scale: 1.25, rotate: 15 },
  { emoji: '⭐', x: 52, y: 52, scale: 1.1, rotate: -15 },
  { emoji: '🌸', x: 0, y: 72, scale: 1.25, rotate: -25 },
  { emoji: '💗', x: -52, y: 52, scale: 1.3, rotate: -20 },
  { emoji: '🎀', x: -72, y: 0, scale: 1.2, rotate: 10 },
  { emoji: '💫', x: -52, y: -52, scale: 1.15, rotate: 30 },
]


function TypingText({
  text,
  speed = 45,
  className = '',
  onComplete,
}) {
  const [visibleText, setVisibleText] = useState('')
  const [isTyping, setIsTyping] = useState(true)

  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    let index = 0
    let timeout

    setVisibleText('')
    setIsTyping(true)

    function typeNext() {
      index += 1

      setVisibleText(text.slice(0, index))

      if (index < text.length) {
        timeout = setTimeout(typeNext, speed)
      } else {
        setIsTyping(false)
        onCompleteRef.current?.()
      }
    }

    if (!text.length) {
      setIsTyping(false)
      onCompleteRef.current?.()
      return
    }

    timeout = setTimeout(typeNext, 350)

    return () => clearTimeout(timeout)
  }, [text, speed])

  return (
    <span className={`typing-text ${className}`}>
      {visibleText}

      {isTyping && (
        <span className="typing-cursor" aria-hidden="true">
          |
        </span>
      )}
    </span>
  )
}

export default function PhotoGallery() {
  const [page, setPage] = useState('moments')
  const [activePhoto, setActivePhoto] = useState(0)
  const [activeStory, setActiveStory] = useState(0)
  const [storyTypingStep, setStoryTypingStep] = useState(0)

  const [musicPlaying, setMusicPlaying] = useState(false)
  const [waitingInteraction, setWaitingInteraction] = useState(false)
  const [musicError, setMusicError] = useState(false)

  const [likedPhotos, setLikedPhotos] = useState({})
  const [heartAnimation, setHeartAnimation] = useState(0)
  const [showHeartBurst, setShowHeartBurst] = useState(false)
  const burstTimerRef = useRef(null)
  const [showPhoto, setShowPhoto] = useState(false)
  const [typingStep, setTypingStep] = useState(0)

  const audioRef = useRef(null)
  const photoCardRef = useRef(null)

  const currentPhoto = photos[activePhoto]
  const currentLiked = Boolean(likedPhotos[activePhoto])

  useEffect(() => {
    const photoCard = photoCardRef.current

    if (!photoCard) return

    const bounds = photoCard.getBoundingClientRect()

    if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
      photoCard.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [])

  useEffect(() => {
    if (!showPhoto) {
      setTypingStep(0)
      return
    }

    setTypingStep(0)

    const timer1 = setTimeout(() => {
      setTypingStep(1)
    }, currentPhoto.title.length * 35 + 400)

    const timer2 = setTimeout(() => {
      setTypingStep(2)
    }, currentPhoto.title.length * 35 + currentPhoto.caption.length * 35 + 800)

    const timer3 = setTimeout(() => {
      setTypingStep(3)
    }, currentPhoto.title.length * 35 + currentPhoto.caption.length * 35 + currentPhoto.description.length * 25 + 1200)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [showPhoto, activePhoto])

  // =========================================
  // MUSIC (AUTO-PLAY ON ENTER & RESUME ON REFRESH)
  // =========================================

  const MOMENTS_MUSIC_TIME_KEY = 'disty_moments_music_time'

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.60
    audio.loop = true

    // Restore posisi detik lagu terakhir jika sebelumnya sedang diputar lalu di-refresh
    const restoreTime = () => {
      try {
        const savedTime = parseFloat(sessionStorage.getItem(MOMENTS_MUSIC_TIME_KEY) || '0')
        if (savedTime && Number.isFinite(savedTime) && savedTime > 0) {
          if (!audio.duration || savedTime < audio.duration) {
            audio.currentTime = savedTime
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

    const playAudio = async () => {
      try {
        await audio.play()
        if (!isCancelled) {
          setMusicPlaying(true)
          setWaitingInteraction(false)
          setMusicError(false)
        }
      } catch (err) {
        console.log('Autoplay ditunda oleh browser sampai interaksi pertama:', err)
        if (!isCancelled) {
          setMusicPlaying(false)
          setWaitingInteraction(true)
        }

        // Fallback interaksi pertama: begitu layar diklik atau disentuh di mana saja, langsung putar otomatis
        const handleFirstInteraction = async () => {
          if (cleanupListeners) cleanupListeners()
          try {
            await audio.play()
            if (!isCancelled) {
              setMusicPlaying(true)
              setWaitingInteraction(false)
              setMusicError(false)
            }
          } catch (e) {
            // ignore
          }
        }

        const events = ['pointerdown', 'mousedown', 'touchstart', 'touchend', 'click', 'keydown']
        cleanupListeners = () => {
          events.forEach((evt) => {
            window.removeEventListener(evt, handleFirstInteraction, { capture: true })
            document.removeEventListener(evt, handleFirstInteraction, { capture: true })
          })
        }

        events.forEach((evt) => {
          window.addEventListener(evt, handleFirstInteraction, { capture: true, once: true, passive: true })
          document.addEventListener(evt, handleFirstInteraction, { capture: true, once: true, passive: true })
        })
      }
    }

    playAudio()

    return () => {
      isCancelled = true
      if (cleanupListeners) cleanupListeners()
      audio.pause()
    }
  }, [])

  async function toggleMusic(e) {
    if (e && e.stopPropagation) {
      e.stopPropagation()
    }
    const audio = audioRef.current
    if (!audio) return

    try {
      if (audio.paused) {
        audio.volume = 0.60
        setMusicError(false)
        setWaitingInteraction(false)
        await audio.play()
        setMusicPlaying(true)
      } else {
        audio.pause()
        setMusicPlaying(false)
        setWaitingInteraction(false)
      }
    } catch {
      setMusicError(true)
      setMusicPlaying(false)
    }
  }

  // =========================================
  // LIKE
  // =========================================

  function toggleLike(e) {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }

    const nextLiked = !likedPhotos[activePhoto]

    setLikedPhotos((current) => ({
      ...current,
      [activePhoto]: nextLiked,
    }))

    if (nextLiked) {
      setHeartAnimation((current) => current + 1)
      setShowHeartBurst(true)
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current)
      burstTimerRef.current = setTimeout(() => {
        setShowHeartBurst(false)
      }, 1400)
    } else {
      setShowHeartBurst(false)
    }
  }

  useEffect(() => {
    return () => {
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current)
    }
  }, [])

  // =========================================
  // PHOTO NAVIGATION
  // =========================================

  function nextPhoto() {
    setActivePhoto((current) => (current + 1) % photos.length)
  }

  function previousPhoto() {
    setActivePhoto(
      (current) => (current - 1 + photos.length) % photos.length,
    )
  }

  function selectPhoto(index) {
    setActivePhoto(index)
  }

  // =========================================
  // VIEWER
  // =========================================

  function openPhoto() {
    setShowPhoto(true)
  }

  function closePhoto() {
    setShowPhoto(false)
  }

  useEffect(() => {
    if (!showPhoto) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') closePhoto()
      if (event.key === 'ArrowRight') nextPhoto()
      if (event.key === 'ArrowLeft') previousPhoto()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [showPhoto])

  // =========================================
  // STORIES
  // =========================================

  useEffect(() => {
    setStoryTypingStep(0)
  }, [activeStory])

  function openStories() {
    setPage('stories')
  }

  function backToMoments() {
    setPage('moments')
  }

  function nextStory() {
    setActiveStory((current) => (current + 1) % stories.length)
  }

  function previousStory() {
    setActiveStory(
      (current) => (current - 1 + stories.length) % stories.length,
    )
  }

  function selectStory(index) {
    setActiveStory(index)
  }

  // =========================================
  // RENDER
  // =========================================

  return (
    <>
      <main className="moments-page">

        <audio
          ref={audioRef}
          src={`${import.meta.env.BASE_URL}letter-song.mp3`}
          loop
          preload="auto"
          onTimeUpdate={() => {
            if (audioRef.current && !audioRef.current.paused) {
              sessionStorage.setItem(MOMENTS_MUSIC_TIME_KEY, String(audioRef.current.currentTime))
            }
          }}
          onPlay={() => {
            setMusicPlaying(true)
            setWaitingInteraction(false)
            setMusicError(false)
          }}
          onPause={() => setMusicPlaying(false)}
          onError={() => {
            setMusicPlaying(false)
            setMusicError(true)
          }}
        />

        {/* BACKGROUND DECORATION */}
        <div className="moments-background" aria-hidden="true" />

        {/* CONTENT */}
        <AnimatePresence mode="wait">

          {page === 'moments' ? (

            <motion.section
              key="moments"
              className="moments-content"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
            >

              {/* HEADER */}
              <header className="moments-header">

                <span className="moments-eyebrow">
                  <Sparkles size={14} />
                  A COLLECTION OF MEMORIES
                </span>

                <h1>
                  Little Moments <span>♡</span>
                </h1>

                <p>
                  A few little memories of someone who makes
                  ordinary days feel a little more special.
                </p>

              </header>

              {/* GALLERY */}
              <div className="moments-gallery">

                <AnimatePresence mode="wait">

                  <motion.div
                    key={activePhoto}
                    ref={photoCardRef}
                    className="moments-photo-card"
                    initial={{
                      opacity: 0,
                      scale: 0.98,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 1.02,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >

                    <img
                      src={currentPhoto.src}
                      alt={currentPhoto.title}
                      className="moments-photo"
                      draggable="false"
                    />

                    {/* PHOTO LABEL */}
                    <div className="moments-photo-top-label">
                      <span>
                        <Camera size={13} />
                        MEMORY {String(activePhoto + 1).padStart(2, '0')}
                      </span>

                      <span>♡</span>
                    </div>

                    {/* PHOTO OVERLAY */}
                    <div className="moments-photo-overlay">

                      <span className="moments-photo-caption">
                        {currentPhoto.caption}
                      </span>

                      <div className="moments-photo-actions">

                        {/* LIKE ICON ONLY */}
                        <motion.button
                          type="button"
                          className={`moments-like-button ${currentLiked ? 'liked' : ''
                            }`}
                          onClick={toggleLike}
                          whileTap={{ scale: 0.8 }}
                          aria-label={currentLiked ? 'Unlike photo' : 'Like photo'}
                          aria-pressed={currentLiked}
                        >
                          <motion.span
                            key={currentLiked ? 'liked' : 'unliked'}
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                          >
                            <Heart
                              size={22}
                              fill={currentLiked ? 'currentColor' : 'none'}
                            />
                          </motion.span>
                        </motion.button>

                        {/* VIEW */}
                        <motion.button
                          type="button"
                          className="moments-view-button"
                          onClick={openPhoto}
                          whileTap={{ scale: 0.85 }}
                        >
                          <Maximize2 size={16} />
                          <span>View</span>
                        </motion.button>

                      </div>
                    </div>

                    {/* HEART BURST & ROMANTIC CELEBRATION */}
                    <AnimatePresence>
                      {showHeartBurst && (
                        <motion.div
                          key={`heart-burst-${activePhoto}-${heartAnimation}`}
                          className="moments-heart-animation"
                          initial={{ opacity: 1 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0, transition: { duration: 0.25 } }}
                          aria-hidden="true"
                        >
                          {/* Expanding Love Shockwave Ring */}
                          <motion.span
                            className="moments-heart-ripple"
                            initial={{ scale: 0.2, opacity: 0.95 }}
                            animate={{ scale: 2.5, opacity: 0 }}
                            transition={{ duration: 0.75, ease: 'easeOut' }}
                          />

                          {/* Floating Pop-up Badge Toast */}
                          <motion.div
                            className="moments-loved-badge"
                            initial={{ opacity: 0, y: 15, scale: 0.8 }}
                            animate={{
                              opacity: [0, 1, 1, 0],
                              y: [15, -12, -26, -46],
                              scale: [0.8, 1.06, 1, 0.9],
                            }}
                            transition={{ duration: 1.15, ease: 'easeOut' }}
                          >
                            <span>💖 Loved this moment! ✨</span>
                          </motion.div>

                          {/* Center Giant Luminous Heart */}
                          <motion.span
                            className="moments-heart-center"
                            initial={{
                              opacity: 0,
                              scale: 0.2,
                              y: 0,
                            }}
                            animate={{
                              opacity: [0, 1, 1, 0],
                              scale: [0.2, 1.5, 1.1, 0.7],
                              y: [0, -15, -40, -70],
                            }}
                            transition={{ duration: 0.95, ease: 'easeOut' }}
                          >
                            💖
                          </motion.span>

                          {/* 8 Multi-Emoji Festive Burst */}
                          {burstParticles.map((item, index) => (
                            <motion.span
                              key={`burst-${heartAnimation}-${index}`}
                              className="moments-heart-particle"
                              initial={{
                                opacity: 0,
                                scale: 0.2,
                                x: 0,
                                y: 0,
                              }}
                              animate={{
                                opacity: [0, 1, 1, 0],
                                scale: [0.2, item.scale, item.scale * 0.9, 0.3],
                                x: item.x,
                                y: item.y,
                                rotate: item.rotate,
                              }}
                              transition={{
                                duration: 0.9,
                                ease: 'easeOut',
                              }}
                            >
                              {item.emoji}
                            </motion.span>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </motion.div>

                </AnimatePresence>

                {/* PHOTO SUBQUOTE & DATE (POLAROID CAPTION) */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`caption-note-${activePhoto}`}
                    className="moments-photo-polaroid-note"
                    initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8, filter: 'blur(4px)', transition: { duration: 0.3 } }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                  >
                    <p className="moments-photo-short-quote">
                      "{currentPhoto.subQuote || 'One of my favorite moments with you.'}"
                    </p>
                    <div className="moments-photo-date-row">
                      <Sparkles size={13} className="date-icon" />
                      <span className="moments-photo-date-text">{currentPhoto.date}</span>
                      <Heart size={12} fill="currentColor" className="date-heart" />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* PHOTO CONTROLS */}
                <div className="moments-photo-controls">

                  <button
                    type="button"
                    onClick={previousPhoto}
                    aria-label="Foto sebelumnya"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <div className="moments-photo-indicators">
                    {photos.map((photo, index) => (
                      <button
                        key={photo.src}
                        type="button"
                        className={activePhoto === index ? 'active' : ''}
                        onClick={() => selectPhoto(index)}
                        aria-label={`Buka foto ${index + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Foto berikutnya"
                  >
                    <ArrowRight size={18} />
                  </button>

                </div>

                {/* THUMBNAILS */}
                <div className="moments-thumbnails">
                  {photos.map((photo, index) => (
                    <motion.button
                      key={photo.src}
                      type="button"
                      className={`moments-thumbnail ${activePhoto === index ? 'active' : ''
                        }`}
                      onClick={() => selectPhoto(index)}
                      whileTap={{ scale: 0.92 }}
                      aria-label={`Pilih foto ${index + 1}`}
                    >
                      <img src={photo.src} alt="" />

                      {activePhoto === index && (
                        <span className="moments-thumbnail-check">
                          <Heart size={12} fill="currentColor" />
                        </span>
                      )}
                    </motion.button>
                  ))}
                </div>

              </div>

              {/* MUSIC */}
              <motion.div
                className={`moments-music-card ${musicPlaying ? 'is-playing' : ''} ${waitingInteraction ? 'is-waiting' : ''}`}
                onClick={toggleMusic}
                whileHover={{ y: -3 }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleMusic(e)
                  }
                }}
              >

                <motion.button
                  type="button"
                  className="moments-music-button"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleMusic(e)
                  }}
                  whileTap={{ scale: 0.85 }}
                  aria-label={musicPlaying ? 'Pause music' : 'Play music'}
                >
                  {musicPlaying ? (
                    <Pause size={20} fill="currentColor" />
                  ) : (
                    <Play size={20} fill="currentColor" />
                  )}
                </motion.button>

                <div className="moments-music-info">
                  <span className="moments-music-label">
                    A LITTLE SONG FOR YOU
                  </span>

                  <strong>Merry Christmas, i miss you</strong>

                  <span className="moments-music-status">
                    {musicPlaying
                      ? 'Now playing ♡'
                      : waitingInteraction
                        ? 'Sentuh di mana saja untuk memutar musik ♡'
                        : musicError
                          ? 'Tap to start music ♡'
                          : 'Tap to play'}
                  </span>
                </div>

                <div className="moments-equalizer" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <span key={item} />
                  ))}
                </div>

                <Music2 size={22} className="moments-music-decoration" />

              </motion.div>

              {/* STORIES BUTTON */}
              <motion.button
                type="button"
                className="moments-story-button"
                onClick={openStories}
                whileHover={{ scale: 1.025, y: -3 }}
                whileTap={{ scale: 0.97 }}
              >

                <span className="moments-story-button-icon">
                  <BookHeart size={21} />
                </span>

                <span className="moments-story-button-text">
                  <strong>Little Stories</strong>
                  <small>A few words I wanted to tell you...</small>
                </span>

                <ArrowRight size={19} />

              </motion.button>

              <p className="moments-footer">
                Some moments are small, but the memories are beautiful.
                <Heart size={13} fill="currentColor" />
              </p>

            </motion.section>

          ) : (

            /* LITTLE STORIES */
            <motion.section
              key="stories"
              className="moments-content moments-stories-page"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >

              <button
                type="button"
                className="moments-back-button"
                onClick={backToMoments}
              >
                <ArrowLeft size={17} />
                Back to Little Moments
              </button>

              <header className="moments-header">
                <span className="moments-eyebrow">
                  <Sparkles size={14} />
                  A FEW WORDS FOR YOU
                </span>

                <h1>
                  Little Stories <span>♡</span>
                </h1>

                <p>
                  Bukan cerita yang besar, hanya beberapa
                  hal kecil yang ingin aku sampaikan.
                </p>
              </header>

              <AnimatePresence mode="wait">

                <motion.article
                  key={activeStory}
                  className="moments-story-card"
                  initial={{
                    opacity: 0,
                    y: 18,
                    scale: 0.97,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -18,
                    scale: 0.97,
                  }}
                  transition={{ duration: 0.38 }}
                >

                  <div className="moments-story-emoji">
                    {stories[activeStory].emoji}
                  </div>

                  <span className="moments-story-number">
                    STORY {String(activeStory + 1).padStart(2, '0')}
                  </span>


                  {/* STORY TITLE */}
                  <h2>
                    <TypingText
                      text={stories[activeStory].title}
                      speed={65}
                      onComplete={() => setStoryTypingStep(1)}
                    />
                  </h2>

                  {/* DIVIDER - AFTER TITLE */}
                  {storyTypingStep >= 1 && (
                    <motion.div
                      className="moments-story-divider"
                      initial={{ opacity: 0, scaleX: 0 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <span />
                      <Heart size={15} fill="currentColor" />
                      <span />
                    </motion.div>
                  )}

                  {/* STORY TEXT - AFTER TITLE */}
                  {storyTypingStep >= 1 && (
                    <p className="moments-story-typing">
                      <TypingText
                        text={stories[activeStory].text}
                        speed={55}
                      />
                    </p>
                  )}

                  <div className="moments-story-bottom-heart">♡</div>

                </motion.article>

              </AnimatePresence>

              {/* STORY CONTROLS */}
              <div className="moments-story-controls">

                <button
                  type="button"
                  className="moments-story-nav"
                  onClick={previousStory}
                >
                  <ArrowLeft size={17} />
                  Previous
                </button>

                <div className="moments-story-indicators">
                  {stories.map((story, index) => (
                    <button
                      key={story.title}
                      type="button"
                      className={activeStory === index ? 'active' : ''}
                      onClick={() => selectStory(index)}
                      aria-label={`Buka cerita ${index + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="moments-story-nav moments-story-nav-primary"
                  onClick={nextStory}
                >
                  Next
                  <ArrowRight size={17} />
                </button>

              </div>

            </motion.section>

          )}

        </AnimatePresence>

      </main>

      {/* PHOTO VIEWER */}
      <AnimatePresence>

        {showPhoto && (

          <motion.div
            className="moments-photo-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePhoto}
          >

            <motion.div
              className="moments-photo-modal-content"
              role="dialog"
              aria-modal="true"
              aria-label="Photo viewer"
              initial={{
                scale: 0.85,
                y: 30,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                y: 0,
                opacity: 1,
              }}
              exit={{
                scale: 0.85,
                y: 30,
                opacity: 0,
              }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 25,
              }}
              onClick={(event) => event.stopPropagation()}
            >

              {/* TOPBAR */}
              <div className="moments-modal-topbar">

                <div className="moments-modal-photo-info">
                  <span>
                    <ImageIcon size={13} />
                    MEMORY
                  </span>

                  <strong>
                    {String(activePhoto + 1).padStart(2, '0')}
                    {' / '}
                    {String(photos.length).padStart(2, '0')}
                  </strong>
                </div>

                <button
                  type="button"
                  className="moments-photo-modal-close"
                  onClick={closePhoto}
                  aria-label="Tutup foto"
                >
                  <X size={22} />
                </button>

              </div>

              {/* IMAGE */}
              <div className="moments-modal-image-area">

                <button
                  type="button"
                  className="moments-modal-nav moments-modal-prev"
                  onClick={previousPhoto}
                  aria-label="Foto sebelumnya"
                >
                  <ArrowLeft size={22} />
                </button>

                <AnimatePresence mode="wait">

                  <motion.img
                    key={activePhoto}
                    src={currentPhoto.src}
                    alt={currentPhoto.title}
                    className="moments-modal-image"
                    initial={{
                      opacity: 0,
                      scale: 0.96,
                      x: 15,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.96,
                      x: -15,
                    }}
                    transition={{ duration: 0.25 }}
                    draggable="false"
                  />

                </AnimatePresence>

                <button
                  type="button"
                  className="moments-modal-nav moments-modal-next"
                  onClick={nextPhoto}
                  aria-label="Foto berikutnya"
                >
                  <ArrowRight size={22} />
                </button>

                {/* LOVE ANIMATION (OPTIMIZED 60FPS) */}
                <AnimatePresence>
                  {showHeartBurst && (
                    <motion.div
                      key={`modal-love-${activePhoto}-${heartAnimation}`}
                      className="moments-modal-love-overlay"
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.25 } }}
                      aria-hidden="true"
                    >
                      <motion.span
                        className="moments-heart-ripple"
                        initial={{ scale: 0.2, opacity: 0.95 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        transition={{ duration: 0.75, ease: 'easeOut' }}
                      />

                      <motion.span
                        className="moments-heart-center"
                        initial={{
                          opacity: 0,
                          scale: 0.3,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          scale: [0.3, 1.5, 0.8],
                          y: [0, -30, -65],
                        }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                      >
                        💖
                      </motion.span>

                      {burstParticles.map((item, index) => (
                        <motion.span
                          key={index}
                          className="moments-modal-heart-particle"
                          initial={{
                            opacity: 0,
                            scale: 0.3,
                            x: 0,
                            y: 0,
                          }}
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0.3, item.scale, 0.5],
                            x: item.x * 0.9,
                            y: item.y * 0.9,
                          }}
                          transition={{
                            duration: 0.85,
                            ease: 'easeOut',
                          }}
                        >
                          {item.emoji}
                        </motion.span>
                      ))}

                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* DETAILS */}
              <div className="moments-modal-details">

                {/* JUDUL - KETIK PERTAMA */}
                <div className="moments-modal-caption">
                  <Sparkles size={15} />

                  <div>
                    <strong>
                      <TypingText
                        text={currentPhoto.title}
                        speed={35}
                      />
                    </strong>

                    {/* CAPTION - KETIK SETELAH JUDUL */}
                    {typingStep >= 1 && (
                      <p>
                        <TypingText
                          text={currentPhoto.caption}
                          speed={35}
                        />
                      </p>
                    )}
                  </div>
                </div>

                {/* DESKRIPSI - KETIK SETELAH CAPTION */}
                {typingStep >= 2 && (
                  <p className="moments-modal-description">
                    <TypingText
                      text={currentPhoto.description}
                      speed={25}
                    />
                  </p>
                )}

                {/* TANGGAL / MEMORI - KETIK TERAKHIR */}
                {typingStep >= 3 && (
                  <div className="moments-modal-date">
                    <span>♡</span>

                    <TypingText
                      text={currentPhoto.date}
                      speed={25}
                    />
                  </div>
                )}

                {/* ACTIONS */}
                <div className="moments-modal-actions">

                  <motion.button
                    type="button"
                    className={`moments-modal-like ${currentLiked ? 'liked' : ''
                      }`}
                    onClick={toggleLike}
                    whileTap={{
                      scale: 0.75,
                      rotate: -10,
                    }}
                    aria-label="Love foto"
                    aria-pressed={currentLiked}
                  >
                    <Heart
                      size={21}
                      fill={currentLiked ? 'currentColor' : 'none'}
                    />
                  </motion.button>

                  <div className="moments-modal-indicators">
                    {photos.map((photo, index) => (
                      <button
                        key={photo.src}
                        type="button"
                        className={activePhoto === index ? 'active' : ''}
                        onClick={() => selectPhoto(index)}
                        aria-label={`Foto ${index + 1}`}
                      />
                    ))}
                  </div>

                  <span className="moments-modal-counter">
                    {activePhoto + 1} of {photos.length}
                  </span>

                </div>

              </div>

              {/* FOOTER */}
              <div className="moments-modal-footer">
                <Heart size={13} fill="currentColor" />
                <span>A little memory to keep ♡</span>
              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </>
  )
}
