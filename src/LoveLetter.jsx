import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Mail, Sparkles, Music2 } from 'lucide-react'
import './LoveLetter.css'

const letterText = `Hai, Disty! 💗

Hari ini bukan sekadar hari biasa. Hari ini adalah hari ketika seseorang yang istimewa hadir ke dunia, seseorang yang pantas mendapatkan banyak kebahagiaan dan hal-hal indah dalam hidupnya. Dan orang itu adalah kamu. ♡

Happy Birthday, Disty! 🎂✨💗

Selamat bertambah usia, ya! Semoga di perjalanan baru ini, semesta selalu punya banyak cara untuk membuatmu bahagia. Semoga setiap doa yang diam-diam kamu panjatkan menemukan jalannya, setiap impian yang sedang kamu perjuangkan semakin dekat dengan kenyataan, dan setiap langkahmu selalu dipertemukan dengan hal-hal baik.

Aku berharap kamu selalu dikelilingi orang-orang yang tulus menyayangimu, tempat-tempat yang membuatmu nyaman, dan momen-momen sederhana yang mampu menghadirkan senyum di wajahmu.

Kalau suatu hari dunia terasa melelahkan, jangan lupa bahwa kamu tidak harus selalu terlihat kuat. Tidak apa-apa untuk beristirahat, menangis jika memang perlu, atau mengambil waktu untuk dirimu sendiri. Kamu sudah melakukan yang terbaik, dan itu lebih dari cukup.

Teruslah tumbuh menjadi versi terbaik dari dirimu sendiri. Jangan pernah kehilangan senyum indahmu, jangan berhenti bermimpi, dan jangan lupa bahwa dirimu begitu berharga.

Semoga usia yang baru ini menjadi awal dari banyak cerita indah, kejutan manis, kebahagiaan yang tidak terduga, dan kenangan yang kelak akan membuatmu berkata, "Ternyata hidup punya banyak hal seindah ini."

Sekali lagi, selamat ulang tahun, Disty! 💐💖

May your days be filled with love, your heart with peace, and your life with endless happiness.

Tetap bahagia, tetap sehat, dan tetaplah menjadi Disty yang istimewa dengan caramu sendiri.

Aku tidak bisa membayangkan bagaimana rasanya menjalani hari-hari esok tanpa tawa kecilmu, tanpa cerita-ceritamu, atau tanpa kehadiranmu di dekatku. Kamu sudah menjadi bagian yang teramat penting—terlalu berharga untuk dibayangkan jika harus hilang.

Terima kasih ya, Disty... terima kasih sudah bertahan sejauh ini, sudah menjadi hebat dengan caramu sendiri, dan sudah hadir di hidupku.

With warmest wishes and a little surprise,  
Someone who wishes to make your day a little more special. ♡`

const LETTER_MUSIC_TIME_KEY = 'disty_letter_music_time'

export default function LoveLetter() {
  const [displayedText, setDisplayedText] = useState('')
  const [isFinished, setIsFinished] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [waitingInteraction, setWaitingInteraction] = useState(false)
  const [musicError, setMusicError] = useState(false)
  const audioRef = useRef(null)

  // Mengetik surat secara otomatis
  useEffect(() => {
    let index = 0

    const timer = setInterval(() => {
      index += 1
      setDisplayedText(letterText.slice(0, index))

      if (index >= letterText.length) {
        clearInterval(timer)
        setIsFinished(true)
      }
    }, 150)

    return () => clearInterval(timer)
  }, [])

  // Otomatis putar musik saat masuk halaman surat & restore posisi jika di-refresh
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.70

    // Restore posisi detik lagu terakhir jika sebelumnya sedang diputar lalu di-refresh
    const restoreTime = () => {
      try {
        const savedTime = parseFloat(sessionStorage.getItem(LETTER_MUSIC_TIME_KEY) || '0')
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

        // Tangkap sentuhan/klik/scroll pertama di mana saja di layar untuk langsung menyalakan musik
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
            console.log('Retry play error:', e)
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

  const toggleMusic = async (e) => {
    if (e && e.stopPropagation) {
      e.stopPropagation()
    }
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        setMusicError(false)
        setWaitingInteraction(false)
        await audio.play()
        setMusicPlaying(true)
      } catch (error) {
        console.error('Musik gagal diputar:', error)
        setMusicPlaying(false)
        setMusicError(true)
      }
    } else {
      audio.pause()
      setMusicPlaying(false)
      setWaitingInteraction(false)
    }
  }

  return (
    <motion.section
      className="love-letter-page"
      initial={{ opacity: 0, y: 22, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}letter-song2.mp3`}
        loop
        preload="auto"
        onTimeUpdate={() => {
          if (audioRef.current && !audioRef.current.paused) {
            sessionStorage.setItem(LETTER_MUSIC_TIME_KEY, String(audioRef.current.currentTime))
          }
        }}
        onPlay={() => {
          setMusicPlaying(true)
          setWaitingInteraction(false)
        }}
        onPause={() => setMusicPlaying(false)}
        onError={() => {
          setMusicPlaying(false)
          setMusicError(true)
        }}
      />

      {/* Floating Corner Icons */}
      <motion.div
        className="letter-decoration letter-decoration-left"
        animate={{ y: [0, -12, 0], rotate: [-8, 6, -8] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        💗
      </motion.div>

      <motion.div
        className="letter-decoration letter-decoration-right"
        animate={{ y: [0, 12, 0], rotate: [8, -6, 8] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        ✨
      </motion.div>

      {/* The Letter Card */}
      <motion.div
        className="letter-card"
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="letter-top-icon">
          <Mail size={28} />
          <Heart size={18} className="letter-heart-icon" />
        </div>

        <div className="letter-heading">
          <span className="letter-eyebrow">
            <Sparkles size={14} /> A LETTER FOR YOU
          </span>

          <h2>Dear Disty 💌</h2>

          <p className="letter-subtitle">
            A little message, written just for this special day.
          </p>
        </div>

        <div className="letter-divider">
          <span />
          <Heart size={15} fill="currentColor" />
          <span />
        </div>

        <div className="letter-content">
          <p className="letter-typed-text">
            {displayedText}
            {!isFinished && (
              <span className="letter-typing-cursor" aria-hidden="true">
                |
              </span>
            )}
          </p>
        </div>

        {isFinished && (
          <motion.div
            className="letter-signature-heart"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: [0.4, 1.25, 1] }}
            transition={{ duration: 0.6 }}
          >
            💗
          </motion.div>
        )}

        <div className="letter-footer">
          <span>Made with love</span>
          <Heart size={14} fill="currentColor" />
        </div>

        {/* Music Player */}
        <motion.div
          className={`letter-music-card ${musicPlaying ? 'is-playing' : ''} ${waitingInteraction ? 'is-waiting' : ''}`}
          onClick={toggleMusic}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              toggleMusic(e)
            }
          }}
        >
          <button
            type="button"
            className={`letter-music-icon ${musicPlaying ? 'is-playing' : waitingInteraction ? 'is-waiting' : 'is-paused'}`}
            onClick={(e) => {
              e.stopPropagation()
              toggleMusic(e)
            }}
            aria-label={musicPlaying ? 'Pause music' : 'Play music'}
            aria-pressed={musicPlaying}
          >
            <Music2 size={24} />
            {!musicPlaying && !waitingInteraction && <span className="letter-music-slash" />}
            {waitingInteraction && <span className="letter-music-pulse-ring" />}
          </button>

          <div className="letter-music-info">
            <span className="letter-music-label">A LITTLE SONG FOR YOU</span>
            <strong>Dunia Yang Nanti</strong>
            <span className="letter-music-status">
              {musicPlaying
                ? 'Now playing ♡'
                : waitingInteraction
                  ? 'Sentuh di mana saja untuk memutar musik ♡'
                  : musicError
                    ? 'Musik gagal dimuat. Coba lagi ♡'
                    : 'Tap to play music ♡'}
            </span>
          </div>

          <div className="letter-music-equalizer" aria-hidden="true">
            {[1, 2, 3, 4].map((item) => (
              <span key={item} />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
