
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import BirthdayGift from './components/BirthdayGift'
import {
  Heart,
  Sparkles,
  Mail,
  Camera,
  Gift,
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
} from 'lucide-react'
import './App.css'
import LoveLetter from './LoveLetter'
import PhotoGallery from './PhotoGallery'
import LoveProposal from './components/LoveProposal'
import Milestone17Transition from './components/Milestone17Transition'


const BIRTHDAY = new Date('2026-12-17T00:00:00+07:00').getTime()
const REQUIRED_CLICKS = 10
const LOADING_DURATION = 1 * 60 * 1000
const birthdayTitle = 'Happy Birthday, Disty ♡'
const birthdayMessages = [
  'Selamat ulang tahun, Disty! 🎂🎈',

  'Di hari yang istimewa ini, aku ingin mengucapkan doa terbaik untukmu. Semoga setiap langkah yang kamu ambil ke depan selalu dipenuhi kebahagiaan yang tulus, tawa yang menyejukkan hati, serta hal-hal indah yang tak terduga datang menyapa hidupmu.',

  'Semoga tahun ini membawa berkah yang melimpah, kesehatan yang senantiasa menyertai, kesuksesan di setiap usaha yang kamu jalani, dan kebahagiaan yang tak pernah pudar. Tetaplah menjadi dirimu yang luar biasa, yang selalu menyinari orang-orang di sekitarmu dengan kebaikan dan senyummu.',

  'Semoga semua impian yang sedang kamu kejar perlahan namun pasti menjadi kenyataan, dan setiap harimu terasa berharga penuh cinta, kasih sayang, serta momen-momen manis bersama orang-orang yang kamu sayangi. Sehat selalu, bahagia selalu, dan teruslah bersinar terang, Disty! Selamat menikmati hari istimewamu! 💫🤍',
]

const floatingPhotos = [
  '/images/disty-1.jpg',
  '/images/disty-2.jpg',
  '/images/disty-3.jpg',
  '/images/disty-4.jpg',
]


const annoyingTexts = [
  'Klik di sini',
  'Lho, kok diklik lagi? 🙄',
  'Sebentar... klik lagi aja',
  'Kamu nggak punya kerjaan lain? 😭',
  'Tombolnya masih di sini, kok.',
  'Yakin banget mau lanjut?',
  'Oke, aku kasih kesempatan...',
  'Eh, bercanda. Klik lagi 😌',
  'Kok masih sabar sih?',
  'Yaudah deh... satu lagi kali ya?',
]

const annoyingMessages = [
  'Hmm... sepertinya belum terjadi apa-apa.',
  'Kamu yakin tombol ini bisa dipercaya? 🤨',
  'Aku tadi mau kasih tahu sesuatu, tapi lupa.',
  'Lho, kok kamu masih di sini?',
  'Sebentar, aku sedang mempertimbangkan keputusanmu.',
  'Kamu boleh berhenti kapan saja. Tapi penasaran, kan? 👀',
  'Oke, aku serius sekarang. Eh, nggak jadi.',
  'Sistem sedang sibuk mengurus rasa penasaranmu...',
  'Wah, ternyata kamu orangnya gigih juga.',
  'Baiklah... sepertinya kamu memang harus melihat ini.',
]

const loadingMessages = [
  'Sebentar ya, lagi disiapkan... ⏳',
  'Tunggu ya, jangan pergi dulu 👀',
  'Hmm, kok lama banget, ya? 🤔',
  'Kayaknya jaringan lagi kurang bersahabat...',
  'Yang sabar ya !!!',
  'Coba hubungi yang ngirim link ini deh 😭',
  'Sabar ya, orang spesial memang harus menunggu sedikit...',
  'Memastikan semua kupu-kupu di sini siap terbang 🦋',
  'Oke, sepertinya kamu cukup sabar juga!',
  'Masih menunggu? Kamu hebat banget 😭',
  'Sedikit lagi... atau mungkin sedikit lama lagi 👀',
]

const gombalQuestions = [
  {
    question: 'Coba tulis apa yang pas di sini...',
    prompt: 'Kamu tahu gak bedanya kamu sama dompetku?...',
    answers: ['kosong', 'kosong', 'penuh'],
    answer: 'Kalau dompetku sering kosong, tapi kalau soal kamu… hatiku selalu penuh banget!" 😂💖 EAAAA! 😭💗 ahahahahaha',
    reaction: '🌟🥹💖',
  },
  {
    question: 'Coba yang ini:',
    prompt: 'Kamu itu kayak WiFi ya? ...',
    answers: ['jauh dikit', 'sinyal', 'penuh'],
    answer: 'Jauh dikit langsung rindu, deket-deket sinyalnya penuh banget, dan aku gak mau lepas koneksinya!" 📶🥰💗',
    reaction: '📅💗🤭',
  },
  {
    question: 'Pertanyaan penting!',
    prompt: 'Kamu tahu gak kenapa aku gak mau beli HP mahal?',
    answers: ['hp', 'senyum', 'hemat'],
    answer: 'Soalnya layar HP mana pun gak bisa ngalahin senyum kamu, hemat kan aku?" 😏✨🎉',
    reaction: '🥳🎊',
  },
  {
    question: 'Sekarang jawab dari hati',
    prompt: 'Tinta apa yang tidak bisa luntur?...',
    answers: ['tinta', 'mu', 'ku', 'pada'],
    answer: 'Tintaku padamu 💖',
    reaction: '🎁💖🫶',
  },
  {
    question: 'Terakhir, nih kayanya!',
    prompt: 'Aku ada di sela-sela doa yang aku panjatkan setiap malam. Siapakah aku?',
    answers: ['aku', 'aku', 'aku'],
    answer: 'YAAAAA Kamu lah siapa lagi! Talita Disty Awaliyah 👑🎀',
    reaction: '👑🎀💖',
  },
]

const clickReactions = [
  'Hmm, kayaknya belum bisa... 🤔',
  'Tunggu dulu, sabar ya! 🥺',
  'Eh, jangan buru-buru dong 😅',
  'Aku lagi mikir nih... 💭',
  'Bentar bentar bentar 😩',
  'Woah, santai kali! 😭',
  'Masih loading kesabaranmu... ⏳',
  'Aduh, slow down bestie 😮‍💨',
  'Hampir bisa, tapi belum 🙈',
  'Oke oke, sebentar lagi 💗',
]

const floatingCelebrationItems = [
  { symbol: '💗', left: 8, size: 25, duration: 8, delay: 0 },
  { symbol: '✨', left: 20, size: 22, duration: 9, delay: 0.7 },
  { symbol: '💕', left: 34, size: 28, duration: 8, delay: 1.3 },
  { symbol: '🌸', left: 48, size: 23, duration: 9, delay: 0.4 },
  { symbol: '💖', left: 62, size: 30, duration: 8, delay: 1.8 },
  { symbol: '✨', left: 75, size: 22, duration: 9, delay: 0.9 },
  { symbol: '💗', left: 89, size: 26, duration: 8, delay: 1.5 },
  { symbol: '🎀', left: 15, size: 24, duration: 10, delay: 2.2 },
  { symbol: '💞', left: 82, size: 27, duration: 9, delay: 2.7 },
  { symbol: '⭐', left: 42, size: 21, duration: 8, delay: 3 },
]

const birthdayBalloons = [
  { left: 5, color: '#f08ba8', size: 42, duration: 14, delay: 0, drift: -24 },
  { left: 17, color: '#f7c5d5', size: 34, duration: 16, delay: 1.8, drift: 18 },
  { left: 31, color: '#d97498', size: 47, duration: 15, delay: 3.2, drift: -20 },
  { left: 68, color: '#f4c46d', size: 36, duration: 17, delay: 0.8, drift: 23 },
  { left: 81, color: '#f3a5bd', size: 46, duration: 14, delay: 2.5, drift: -17 },
  { left: 92, color: '#e982a3', size: 33, duration: 16, delay: 4, drift: 20 },
]

// Iridescent Champagne, Sunlit Peach & Pastel Sky Backdrop (khusus halaman Happy Birthday)
const birthdayAuroraOrbs = [
  { id: 1, className: 'bday-orb-gold' },
  { id: 2, className: 'bday-orb-sky' },
  { id: 3, className: 'bday-orb-lilac' },
  { id: 4, className: 'bday-orb-peach' },
]

const birthdayPartyBokeh = [
  { id: 1, left: '5%', top: '18%', size: 96, variant: 'gold', delay: '0s', duration: '9s' },
  { id: 2, left: '14%', top: '45%', size: 62, variant: 'sky', delay: '-2.5s', duration: '8s' },
  { id: 3, left: '7%', top: '72%', size: 118, variant: 'lilac', delay: '-4s', duration: '10.5s' },
  { id: 4, left: '20%', top: '86%', size: 54, variant: 'gold', delay: '-1.5s', duration: '7.5s' },
  { id: 5, left: '84%', top: '20%', size: 112, variant: 'sky', delay: '-3s', duration: '9.5s' },
  { id: 6, left: '79%', top: '48%', size: 68, variant: 'gold', delay: '-5s', duration: '8.2s' },
  { id: 7, left: '87%', top: '74%', size: 102, variant: 'lilac', delay: '-2s', duration: '10s' },
  { id: 8, left: '75%', top: '87%', size: 58, variant: 'sky', delay: '-4.5s', duration: '7.8s' },
]

const birthdayGlitterStars = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 33 + 6) % 94}%`,
  top: `${(i * 43 + 8) % 90}%`,
  symbol: i % 4 === 0 ? '✦' : i % 4 === 1 ? '✨' : i % 4 === 2 ? '⭐' : '✧',
  size: `${14 + (i % 3) * 4}px`,
  delay: `${-(i * 0.4)}s`,
  duration: `${2.4 + (i % 4) * 0.6}s`,
}))

const birthdayBuntingColors = ['#fbbf24', '#fb7185', '#38bdf8', '#c084fc', '#f472b6', '#34d399', '#f59e0b']

// Glowing bokeh hearts for full-screen letter theme
const letterFloatingHearts = [
  { id: 1, size: 56, left: 3, duration: 11, delay: 0, drift: 24, rotate: 12, opacity: 0.88, glow: '#f472b6' },
  { id: 2, size: 92, left: 7, duration: 14, delay: 2.5, drift: -20, rotate: -15, opacity: 0.78, glow: '#ec4899' },
  { id: 3, size: 44, left: 13, duration: 9.5, delay: 4.8, drift: 18, rotate: 8, opacity: 0.9, glow: '#f43f5e' },
  { id: 4, size: 115, left: 5, duration: 16, delay: 1.2, drift: 25, rotate: -10, opacity: 0.68, glow: '#e879f9' },
  { id: 5, size: 36, left: 17, duration: 8.5, delay: 6.2, drift: -15, rotate: 14, opacity: 0.85, glow: '#f472b6' },
  { id: 6, size: 72, left: 10, duration: 13, delay: 3.6, drift: 22, rotate: -8, opacity: 0.82, glow: '#ec4899' },
  { id: 7, size: 48, left: 19, duration: 10.5, delay: 7.5, drift: -18, rotate: 10, opacity: 0.88, glow: '#e879f9' },
  { id: 8, size: 58, left: 81, duration: 11.5, delay: 0.8, drift: -22, rotate: -12, opacity: 0.88, glow: '#f472b6' },
  { id: 9, size: 98, left: 86, duration: 15, delay: 3.2, drift: 20, rotate: 14, opacity: 0.74, glow: '#ec4899' },
  { id: 10, size: 40, left: 93, duration: 9, delay: 5.4, drift: -16, rotate: -8, opacity: 0.9, glow: '#f43f5e' },
  { id: 11, size: 122, left: 88, duration: 17, delay: 1.8, drift: -24, rotate: 10, opacity: 0.64, glow: '#e879f9' },
  { id: 12, size: 34, left: 78, duration: 8, delay: 6.8, drift: 18, rotate: -14, opacity: 0.85, glow: '#f472b6' },
  { id: 13, size: 78, left: 84, duration: 13.5, delay: 4.2, drift: -20, rotate: 8, opacity: 0.82, glow: '#ec4899' },
  { id: 14, size: 52, left: 91, duration: 10, delay: 8.2, drift: 16, rotate: -10, opacity: 0.88, glow: '#e879f9' },
  { id: 15, size: 140, left: 28, duration: 18, delay: 1.5, drift: 30, rotate: 15, opacity: 0.48, glow: '#e879f9' },
  { id: 16, size: 165, left: 62, duration: 19, delay: 4, drift: -28, rotate: -12, opacity: 0.42, glow: '#f472b6' },
  { id: 17, size: 108, left: 45, duration: 16.5, delay: 6, drift: 22, rotate: 8, opacity: 0.48, glow: '#ec4899' },
  { id: 18, size: 88, left: 35, duration: 14, delay: 2, drift: -25, rotate: -14, opacity: 0.52, glow: '#f43f5e' },
  { id: 19, size: 92, left: 55, duration: 15.5, delay: 5.5, drift: 26, rotate: 10, opacity: 0.52, glow: '#e879f9' },
  { id: 20, size: 44, left: 25, duration: 10, delay: 7.2, drift: -18, rotate: -6, opacity: 0.78, glow: '#f472b6' },
  { id: 21, size: 46, left: 72, duration: 10.5, delay: 8.8, drift: 19, rotate: 12, opacity: 0.78, glow: '#ec4899' },
  { id: 22, size: 68, left: 50, duration: 12.5, delay: 9.5, drift: -15, rotate: -8, opacity: 0.68, glow: '#f472b6' },
]

const letterBokehOrbs = [
  { id: 1, size: 280, left: '2%', top: '15%', bg: 'radial-gradient(circle, rgba(236, 72, 153, 0.34) 0%, rgba(236, 72, 153, 0.08) 45%, transparent 70%)', delay: 0, duration: 10 },
  { id: 2, size: 320, right: '3%', top: '10%', bg: 'radial-gradient(circle, rgba(168, 85, 247, 0.36) 0%, rgba(168, 85, 247, 0.1) 45%, transparent 70%)', delay: 2, duration: 12 },
  { id: 3, size: 250, left: '6%', bottom: '18%', bg: 'radial-gradient(circle, rgba(244, 63, 94, 0.28) 0%, rgba(244, 63, 94, 0.08) 45%, transparent 70%)', delay: 1.5, duration: 11 },
  { id: 4, size: 290, right: '5%', bottom: '12%', bg: 'radial-gradient(circle, rgba(219, 39, 119, 0.32) 0%, rgba(219, 39, 119, 0.08) 45%, transparent 70%)', delay: 3, duration: 13 },
  { id: 5, size: 360, left: '50%', top: '35%', bg: 'radial-gradient(circle, rgba(192, 132, 252, 0.24) 0%, rgba(192, 132, 252, 0.06) 45%, transparent 70%)', delay: 4, duration: 14, translateX: '-50%' },
]

const letterStardust = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  left: (i * 29 + 7) % 98,
  top: (i * 37 + 11) % 96,
  size: 2 + (i % 4) * 1.5,
  delay: (i % 13) * 0.35,
  duration: 2.2 + (i % 5) * 0.6,
  symbol: i % 3 === 0 ? '✦' : i % 5 === 0 ? '✧' : '•',
}))

// Glowing bokeh orbs for gallery memories theme (warm sunset rose, champagne, soft amber)
const galleryBokehOrbs = [
  { id: 1, size: 360, left: '-4%', top: '10%', bg: 'radial-gradient(circle, rgba(251, 146, 60, 0.32) 0%, rgba(251, 146, 60, 0.1) 45%, transparent 70%)', delay: 0, duration: 11 },
  { id: 2, size: 380, right: '-4%', top: '6%', bg: 'radial-gradient(circle, rgba(244, 114, 182, 0.36) 0%, rgba(244, 114, 182, 0.12) 45%, transparent 70%)', delay: 2.2, duration: 13 },
  { id: 3, size: 320, left: '2%', bottom: '12%', bg: 'radial-gradient(circle, rgba(244, 63, 94, 0.3) 0%, rgba(244, 63, 94, 0.08) 45%, transparent 70%)', delay: 1.2, duration: 10 },
  { id: 4, size: 340, right: '2%', bottom: '8%', bg: 'radial-gradient(circle, rgba(217, 70, 239, 0.28) 0%, rgba(217, 70, 239, 0.08) 45%, transparent 70%)', delay: 3.5, duration: 12 },
  { id: 5, size: 400, left: '50%', top: '28%', bg: 'radial-gradient(circle, rgba(254, 215, 170, 0.22) 0%, rgba(254, 215, 170, 0.06) 45%, transparent 70%)', delay: 4.5, duration: 15, translateX: '-50%' },
]

// Nostalgic memory particles & sparkles
const galleryMemorySparkles = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  left: (i * 31 + 9) % 96,
  top: (i * 41 + 13) % 94,
  size: 2.5 + (i % 4) * 1.8,
  delay: (i % 11) * 0.4,
  duration: 2.4 + (i % 5) * 0.7,
  symbol: i % 4 === 0 ? '✦' : i % 4 === 1 ? '✨' : i % 4 === 2 ? '✧' : '⭐',
}))

// Floating Luminous Hearts for gallery theme
const galleryFloatingElements = [
  { id: 1, size: 54, left: 4, duration: 12, delay: 0, drift: 20, rotate: 14, glow: '#f472b6', opacity: 0.8 },
  { id: 2, size: 85, left: 8, duration: 15, delay: 3, drift: -18, rotate: -12, glow: '#fb923c', opacity: 0.75 },
  { id: 3, size: 45, left: 14, duration: 10, delay: 5.5, drift: 16, rotate: 8, glow: '#f43f5e', opacity: 0.85 },
  { id: 4, size: 58, left: 82, duration: 11.5, delay: 1, drift: -20, rotate: -15, glow: '#fb923c', opacity: 0.8 },
  { id: 5, size: 92, left: 88, duration: 16, delay: 3.8, drift: 22, rotate: 12, glow: '#f472b6', opacity: 0.72 },
  { id: 6, size: 48, left: 93, duration: 9.5, delay: 6.2, drift: -15, rotate: -8, glow: '#f43f5e', opacity: 0.85 },
  { id: 7, size: 130, left: 30, duration: 18, delay: 2, drift: 28, rotate: 15, glow: '#f472b6', opacity: 0.38 },
  { id: 8, size: 145, left: 65, duration: 19, delay: 4.5, drift: -26, rotate: -12, glow: '#fb923c', opacity: 0.34 },
  { id: 9, size: 65, left: 48, duration: 13, delay: 7, drift: 18, rotate: 10, glow: '#e879f9', opacity: 0.45 },
]

function normalizeAnswer(value) {
  return value
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,!?'"’]/g, '')
    .replace(/\s+/g, ' ')
}

function isCorrectBirthday(value) {
  const normalized = normalizeAnswer(value)

  return [
    '17 desember 2009',
    '17-12-2009',
    '17/12/2009',
    '17 desember',
    '17 desember 09',
  ].includes(normalized)
}

function calculateTimeLeft() {
  const difference = BIRTHDAY - Date.now()

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

const STORAGE_KEY = 'disty-birthday-progress'

function isPageReload() {
  try {
    const navEntries = performance.getEntriesByType('navigation')
    if (navEntries && navEntries.length > 0) {
      return navEntries[0].type === 'reload'
    }
    if (window.performance && window.performance.navigation) {
      return window.performance.navigation.type === 1
    }
  } catch {
    // fallback
  }
  return false
}

function getSavedProgress() {
  try {
    // Bersihkan legacy localStorage agar tidak bypass PIN secara permanen saat buka link baru
    localStorage.removeItem(STORAGE_KEY)

    // Jika BUKAN reload/refresh (artinya baru buka link, buka tab baru, dll.):
    // Harus mulai dari awal (layar PIN), hapus sesi sebelumnya
    if (!isPageReload()) {
      sessionStorage.removeItem(STORAGE_KEY)
      return null
    }

    // Jika merupakan REFRESH halaman (F5 / reload browser):
    // Pertahankan halaman terakhir agar tidak terlempar kembali ke layar PIN
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (!saved) return null

    const parsed = JSON.parse(saved)
    if (!parsed || typeof parsed !== 'object') return null

    return parsed
  } catch {
    return null
  }
}

function saveProgress(data) {
  try {
    const serialized = JSON.stringify(data)
    // Simpan ke sessionStorage sehingga bertahan saat refresh, tapi reset saat buka link baru
    sessionStorage.setItem(STORAGE_KEY, serialized)
  } catch {
    // Abaikan jika penyimpanan browser tidak tersedia.
  }
}

function launchInitialCelebration() {
  const settings = {
    colors: ['#ff75ad', '#ffb6d5', '#ffd166', '#ffffff', '#c77dff', '#ff5c8a', '#f43f5e', '#a78bfa'],
    zIndex: 9999,
    ticks: 200,
    gravity: 0.82,
    startVelocity: 34,
    scalar: 1.15,
  }

  // Ledakan pembuka yang megah, ceria & meriah
  confetti({
    ...settings,
    particleCount: 85,
    spread: 95,
    origin: { x: 0.5, y: 0.4 },
  })

  confetti({
    ...settings,
    particleCount: 40,
    angle: 60,
    spread: 70,
    origin: { x: 0.04, y: 0.65 },
  })

  confetti({
    ...settings,
    particleCount: 40,
    angle: 120,
    spread: 70,
    origin: { x: 0.96, y: 0.65 },
  })
}

function launchPeriodicConfetti(step = 0) {
  const settings = {
    colors: ['#ff75ad', '#ffb6d5', '#ffd166', '#ffffff', '#c77dff', '#ff5c8a', '#f43f5e', '#a78bfa'],
    zIndex: 9999,
    ticks: 160,
    gravity: 0.84,
    startVelocity: 30,
    scalar: 1.1,
  }

  const mode = step % 3

  if (mode === 0) {
    // Sisi kiri & guyuran tengah
    confetti({
      ...settings,
      particleCount: 45,
      angle: 60,
      spread: 72,
      origin: { x: 0.04, y: 0.68 },
    })
    confetti({
      ...settings,
      particleCount: 35,
      spread: 85,
      origin: { x: 0.45, y: 0.4 },
    })
  } else if (mode === 1) {
    // Sisi kanan & guyuran tengah
    confetti({
      ...settings,
      particleCount: 45,
      angle: 120,
      spread: 72,
      origin: { x: 0.96, y: 0.68 },
    })
    confetti({
      ...settings,
      particleCount: 35,
      spread: 85,
      origin: { x: 0.55, y: 0.4 },
    })
  } else {
    // Ledakan ganda tengah & kiri-kanan
    confetti({
      ...settings,
      particleCount: 50,
      spread: 90,
      origin: { x: 0.5, y: 0.45 },
    })
    confetti({
      ...settings,
      particleCount: 25,
      angle: 60,
      spread: 55,
      origin: { x: 0.08, y: 0.7 },
    })
    confetti({
      ...settings,
      particleCount: 25,
      angle: 120,
      spread: 55,
      origin: { x: 0.92, y: 0.7 },
    })
  }
}

export default function App() {
  const savedProgress = getSavedProgress()
  const [isUnlocked, setIsUnlocked] = useState(
    () => Boolean(savedProgress?.isUnlocked),
  )
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState('')

  const CORRECT_PIN = '171209'
  const PIN_LENGTH = 6

  function handlePinDigit(digit) {
    if (pin.length >= PIN_LENGTH) return

    setPin((current) => current + digit)
    setPinError('')
  }

  function handlePinDelete() {
    setPin((current) => current.slice(0, -1))
    setPinError('')
  }

  function handleUnlock() {
    if (pin.length !== PIN_LENGTH) {
      setPinError('Masukkan 6 digit PIN terlebih dahulu. 💗')
      return
    }

    if (pin === CORRECT_PIN) {
      setIsUnlocked(true)
      if (typeof savedProgress?.stage !== 'number') {
        setStage(0)
      }
      setPin('')
      setPinError('')
    } else {
      setPinError('PIN yang kamu masukkan belum tepat. Coba lagi ya! 💗')
      setPin('')
    }
  }

  const [stage, setStage] = useState(
    () => (typeof savedProgress?.stage === 'number' ? savedProgress.stage : 0),
  )
  const [clicks, setClicks] = useState(0)
  const [answer, setAnswer] = useState('')
  const [error, setError] = useState('')
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft)
  const [typedTitle, setTypedTitle] = useState('')
  const [typedMessages, setTypedMessages] = useState([])
  const [typingFinished, setTypingFinished] = useState(false)
  const [giftPage, setGiftPage] = useState(
    () => savedProgress?.giftPage ?? 'surprise',
  )
  const [showGiftMenu, setShowGiftMenu] = useState(
    () => Boolean(savedProgress?.showGiftMenu),
  )
  const [journeyFinished, setJourneyFinished] = useState(
    () => Boolean(savedProgress?.journeyFinished),
  )
  const [visitedGiftPages, setVisitedGiftPages] = useState(
    () => (Array.isArray(savedProgress?.visitedGiftPages) ? savedProgress.visitedGiftPages : []),
  )
  const [showBirthday, setShowBirthday] = useState(
    () => Boolean(savedProgress?.showBirthday),
  )
  const [surpriseConfettiActive, setSurpriseConfettiActive] = useState(false)
  const [countdown, setCountdown] = useState(3)
  const [buttonLoading, setButtonLoading] = useState(false)
  const [annoyance, setAnnoyance] = useState(0)
  const [buttonText, setButtonText] = useState(annoyingTexts[0])
  const [buttonMessage, setButtonMessage] = useState('')
  const [clickLocked, setClickLocked] = useState(false)
  const [clickReaction, setClickReaction] = useState('')

  const [gombalIndex, setGombalIndex] = useState(
    () => (typeof savedProgress?.gombalIndex === 'number' ? savedProgress.gombalIndex : 0),
  )
  const [gombalAttempts, setGombalAttempts] = useState(0)
  const [showGombalAnswer, setShowGombalAnswer] = useState(false)
  const [gombalError, setGombalError] = useState('')
  const [gombalInput, setGombalInput] = useState('')
  const [typedGombalAnswer, setTypedGombalAnswer] = useState('')

  const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0])
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [envelopeOpened, setEnvelopeOpened] = useState(false)

  // State untuk menampilkan halaman proposal sebagai kejutan terakhir.
  const [showLoveProposal, setShowLoveProposal] = useState(
    () => Boolean(savedProgress?.showLoveProposal),
  )
  const [proposalPage, setProposalPage] = useState(
    () => savedProgress?.proposalPage ?? 'intro',
  )

  const startGiftBox = () => {
    setEnvelopeOpened(false)
    openGiftPage('milestone17')
  }
  const handleOpenEnvelope = () => {
    if (envelopeOpened) return

    setEnvelopeOpened(true)
    confetti({
      particleCount: 70,
      spread: 75,
      startVelocity: 32,
      origin: { x: 0.5, y: 0.65 },
      colors: ['#a51d24', '#e84a5f', '#ffffff', '#ffb3c1'],
    })
  }

  useEffect(() => {
    if (isUnlocked) {
      saveProgress({
        isUnlocked: true,
        stage,
        gombalIndex,
        giftPage,
        showGiftMenu,
        showBirthday,
        journeyFinished,
        visitedGiftPages,
        showLoveProposal,
        proposalPage,
      })
    }
  }, [
    isUnlocked,
    stage,
    gombalIndex,
    giftPage,
    showGiftMenu,
    showBirthday,
    journeyFinished,
    visitedGiftPages,
    showLoveProposal,
    proposalPage,
  ])

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (stage !== 9 || giftPage !== 'surprise') {
      return
    }

    const typingSpeed = 120
    let currentIndex = 0
    let currentMessageIndex = -1
    let timer = null
    let cancelled = false

    setTypedTitle('')
    setTypedMessages([])
    setTypingFinished(false)

    // Judul diketik terlebih dahulu.
    function typeTitle() {
      if (cancelled) return

      currentIndex++

      setTypedTitle(birthdayTitle.slice(0, currentIndex))

      if (currentIndex < birthdayTitle.length) {
        timer = setTimeout(typeTitle, typingSpeed)
      } else {
        // Setelah judul selesai, lanjut ke paragraf pertama.
        currentMessageIndex = 0
        currentIndex = 0
        timer = setTimeout(typeMessage, typingSpeed)
      }
    }

    // Mengetik paragraf satu per satu.
    function typeMessage() {
      if (cancelled) return

      const currentMessage = birthdayMessages[currentMessageIndex]

      currentIndex++

      const visibleText = currentMessage.slice(0, currentIndex)

      setTypedMessages((previous) => {
        const updated = [...previous]
        updated[currentMessageIndex] = visibleText
        return updated
      })

      if (currentIndex < currentMessage.length) {
        timer = setTimeout(typeMessage, typingSpeed)
      } else {
        // Jika masih ada paragraf berikutnya.
        if (currentMessageIndex < birthdayMessages.length - 1) {
          currentMessageIndex++
          currentIndex = 0

          timer = setTimeout(typeMessage, typingSpeed)
        } else {
          // Semua teks selesai diketik.
          setTypingFinished(true)
        }
      }
    }

    typeTitle()

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [stage, giftPage])


  useEffect(() => {
    if (!showGombalAnswer) return

    const fullText = gombalQuestions[gombalIndex].answer
    setTypedGombalAnswer('')

    let index = 0
    const timer = setInterval(() => {
      index += 1
      setTypedGombalAnswer(fullText.slice(0, index))

      if (index >= fullText.length) {
        clearInterval(timer)
      }
    }, 45)

    return () => clearInterval(timer)
  }, [showGombalAnswer, gombalIndex])

  useEffect(() => {
    if (stage !== 9 || giftPage !== 'surprise') {
      return
    }

    // Tembakkan konfeti ceria saat halaman dibuka / direfresh
    launchInitialCelebration()

    let step = 0
    // Muncul setiap 2.2 detik sekali secara cepat & beruntun tanpa jeda lama
    const timer = setInterval(() => {
      step++
      launchPeriodicConfetti(step)
    }, 2200)

    return () => clearInterval(timer)
  }, [stage, giftPage])

  useEffect(() => {
    if (stage !== 1 || !buttonLoading) return

    const startedAt = Date.now()

    const updateLoading = () => {
      const elapsed = Date.now() - startedAt
      const progress = Math.min((elapsed / LOADING_DURATION) * 100, 100)

      setLoadingProgress(progress)

      const messageIndex = Math.min(
        Math.floor((elapsed / LOADING_DURATION) * loadingMessages.length),
        loadingMessages.length - 1,
      )

      setLoadingMessage(loadingMessages[messageIndex])

      if (elapsed >= LOADING_DURATION) {
        setButtonLoading(false)
        setStage(2)
        setLoadingProgress(0)
      }
    }

    updateLoading()

    const timer = setInterval(updateLoading, 1000)
    return () => clearInterval(timer)
  }, [stage, buttonLoading])

  function handleAnnoyingButton() {
    if (buttonLoading || clickLocked) return

    const nextClicks = clicks + 1
    setClicks(nextClicks)
    setAnnoyance(nextClicks)
    setButtonMessage(
      annoyingMessages[Math.min(nextClicks - 1, annoyingMessages.length - 1)],
    )

    if (nextClicks >= REQUIRED_CLICKS) {
      setButtonLoading(true)
      setLoadingMessage(loadingMessages[0])
      setLoadingProgress(0)
      return
    }

    const reaction = clickReactions[
      Math.min(nextClicks - 1, clickReactions.length - 1)
    ]

    setClickReaction(reaction)
    setClickLocked(true)

    setTimeout(() => {
      setClickLocked(false)
      setClickReaction('')
      setButtonText(annoyingTexts[Math.min(nextClicks, annoyingTexts.length - 1)])
    }, 1200)
  }

  function checkGombalAnswer() {
    if (showGombalAnswer) return

    const current = gombalQuestions[gombalIndex]
    const normalizedInput = normalizeAnswer(gombalInput)

    if (!normalizedInput) {
      setGombalError('Isi jawabannya dulu, dong 😭')
      return
    }

    const correct = current.answers.some(
      (item) => normalizeAnswer(item) === normalizedInput,
    )

    if (correct) {
      setShowGombalAnswer(true)
      setGombalError('')
      return
    }

    const attempts = gombalAttempts + 1
    setGombalAttempts(attempts)
    setGombalError(
      attempts >= 3
        ? 'Yahhh, tiga kali salah! Masih mau coba? 😏'
        : `Belum tepat, coba lagi! Kesempatan tersisa ${3 - attempts} 💗`,
    )
  }

  function revealGombalAnswer() {
    setShowGombalAnswer(true)
    setGombalError('')
  }

  function nextGombal() {
    if (gombalIndex >= gombalQuestions.length - 1) {
      setGombalIndex(0)
      setGombalAttempts(0)
      setShowGombalAnswer(false)
      setTypedGombalAnswer('')
      setGombalInput('')
      setGombalError('')
      setStage(3)
      return
    }

    setGombalIndex((current) => current + 1)
    setGombalAttempts(0)
    setShowGombalAnswer(false)
    setTypedGombalAnswer('')
    setGombalInput('')
    setGombalError('')
  }

  function retryGombal() {
    setGombalAttempts(0)
    setGombalError('')
    setGombalInput('')
  }

  function checkAnswer(correctAnswer, nextStage) {
    if (normalizeAnswer(answer) === normalizeAnswer(correctAnswer)) {
      setError('')
      setAnswer('')
      setStage(nextStage)
    } else {
      setError('Hmm, belum tepat. Coba sekali lagi ya! 💗')
    }
  }

  function checkBirthdayAnswer() {
    if (isCorrectBirthday(answer)) {
      setError('')
      setAnswer('')
      setStage(7)
    } else {
      setError('Ingat lagi tanggal spesialnya, ya! 🎂')
    }
  }

  function openBirthdaySurprise() {
    setGiftPage('surprise')
    setShowGiftMenu(false)
    setShowBirthday(true)
    setSurpriseConfettiActive(true)
    setVisitedGiftPages((current) =>
      current.includes('surprise') ? current : [...current, 'surprise'],
    )
    setStage(9)
  }

  function openGiftPage(page) {
    setSurpriseConfettiActive(false)
    setGiftPage(page)
    setShowGiftMenu(false)

    if (page === 'surprise') {
      setShowBirthday(true)
    }

    setVisitedGiftPages((current) =>
      current.includes(page) ? current : [...current, page],
    )
  }

  function finishJourney() {
    setSurpriseConfettiActive(false)
    setJourneyFinished(true)
    setShowGiftMenu(true)
    setGiftPage('menu')
  }

  function goBack() {
    if (stage === 9) {
      if (showGiftMenu || giftPage === 'menu') {
        setShowGiftMenu(false)
        setGiftPage('thankyou')
        return
      }

      if (giftPage === 'thankyou') {
        setGiftPage('gallery')
        return
      }

      if (giftPage === 'gallery') {
        setGiftPage('letter')
        return
      }

      if (giftPage === 'giftbox' || giftPage === 'milestone17') {
        setGiftPage('surprise')
        return
      }

      if (giftPage === 'letter') {
        setGiftPage('milestone17')
        return
      }

      return
    }

    if (stage === 8) {
      setStage(7)
      return
    }

    setStage((current) => Math.max(0, current - 1))
    setAnswer('')
    setError('')
  }

  const currentGombal = gombalQuestions[gombalIndex]

  const countdownItems = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ]


  // Navigasi dari halaman proposal ke halaman utama.
  if (showLoveProposal) {
    return (
      <LoveProposal
        initialPage={proposalPage}
        onPageChange={setProposalPage}
        onBack={() => {
          setShowLoveProposal(false)
          setProposalPage('intro')
          setStage(9)
          setGiftPage('thankyou')
        }}
        onBackToHello={() => {
          setShowLoveProposal(false)
          setProposalPage('intro')
          setStage(0)
          setClicks(0)
          setAnswer('')
          setError('')
          setButtonLoading(false)
          setButtonText(annoyingTexts[0])
          setButtonMessage('')
          setClickLocked(false)
          setClickReaction('')
          setGombalIndex(0)
          setGombalAttempts(0)
          setShowGombalAnswer(false)
          setGombalError('')
          setGombalInput('')
          setTypedGombalAnswer('')
          setJourneyFinished(false)
          setShowGiftMenu(false)
          setShowBirthday(false)
          setSurpriseConfettiActive(false)
        }}
        onExploreAgain={() => {
          setShowLoveProposal(false)
          setProposalPage('intro')
          setStage(9)
          setGiftPage('menu')
          setShowGiftMenu(true)
          setShowBirthday(false)
          setSurpriseConfettiActive(false)
          setJourneyFinished(true)
        }}
      />
    )
  }

  if (!isUnlocked) {
    const pinNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

    return (
      <main className="app-container pin-screen">
        <div className="background-glow glow-one" />
        <div className="background-glow glow-two" />

        <AnimatePresence mode="wait">
          <motion.section
            className="content-card pin-card"
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="pin-hero-icon"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <LockKeyhole size={38} />
            </motion.div>

            <p className="pin-eyebrow">ENTER YOUR PIN</p>

            <h1 className="pin-title">Enter Your PIN</h1>

            <p className="pin-subtitle">
              Masukkan kode untuk membuka halaman lainnya.
            </p>
            {pinError && (
              <motion.p
                className="pin-error"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {pinError}
              </motion.p>
            )}

            {/* Indikator 6 digit PIN */}
            <div
              className="pin-dots"
              aria-label={`${pin.length} dari 6 digit telah dimasukkan`}
            >
              {Array.from({ length: PIN_LENGTH }).map((_, index) => (
                <motion.span
                  key={index}
                  className={`pin-dot ${index < pin.length ? 'filled' : ''}`}
                  animate={
                    index < pin.length
                      ? { scale: [1, 1.2, 1] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.2 }}
                />
              ))}
            </div>

            {/* Tombol angka PIN */}
            <div className="pin-keypad">
              {pinNumbers.map((number) => (
                <motion.button
                  key={number}
                  type="button"
                  className="pin-key"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => handlePinDigit(number)}
                  aria-label={`Angka ${number}`}
                >
                  {number}
                </motion.button>
              ))}

              {/* Hapus angka terakhir */}
              <motion.button
                type="button"
                className="pin-key pin-action-key"
                whileTap={{ scale: 0.94 }}
                onClick={handlePinDelete}
                aria-label="Hapus angka terakhir"
              >
                ⌫
              </motion.button>

              {/* Angka nol */}
              <motion.button
                type="button"
                className="pin-key"
                whileTap={{ scale: 0.94 }}
                onClick={() => handlePinDigit('0')}
                aria-label="Angka nol"
              >
                0
              </motion.button>

              {/* Periksa PIN */}
              <motion.button
                type="button"
                className="pin-key pin-submit-key"
                whileTap={{ scale: 0.94 }}
                onClick={handleUnlock}
                aria-label="Periksa PIN"
              >
                ✓
              </motion.button>
            </div>

            <p className="pin-footer">Made with love ♡</p>
          </motion.section>
        </AnimatePresence>
      </main>
    )
  }

  return (
    <main
      className={`app-container ${stage === 8 ? 'birthday-sequence-container' : ''} ${
        stage === 9 && (giftPage === 'surprise' || giftPage === 'milestone17') && showBirthday
          ? 'birthday-theme-container'
          : ''
      } ${
        stage === 9 && giftPage === 'letter' ? 'letter-theme-container' : ''
      } ${
        stage === 9 && giftPage === 'gallery' ? 'gallery-theme-container' : ''
      }`}
    >
      {stage === 9 && giftPage === 'milestone17' && (
        <Milestone17Transition
          onComplete={() => openGiftPage('letter')}
          onBack={() => openGiftPage('surprise')}
        />
      )}
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      {stage === 9 && (giftPage === 'surprise' || giftPage === 'milestone17') && showBirthday && (
        <div className="fullscreen-birthday-backdrop" aria-hidden="true">
          <div className="birthday-entrance-sunburst" />
          <div className="birthday-sunburst-halo" />

          {birthdayAuroraOrbs.map((orb) => (
            <div key={orb.id} className={`birthday-aurora-orb ${orb.className}`} />
          ))}

          {/* Festive Party Bunting Garlands (Left & Right Corners) */}
          <div className="birthday-bunting bunting-left">
            {birthdayBuntingColors.map((color, idx) => (
              <span
                key={`bl-${idx}`}
                className="bunting-flag"
                style={{ '--flag-color': color, animationDelay: `${idx * 0.12}s` }}
              />
            ))}
          </div>
          <div className="birthday-bunting bunting-right">
            {birthdayBuntingColors.map((color, idx) => (
              <span
                key={`br-${idx}`}
                className="bunting-flag"
                style={{ '--flag-color': color, animationDelay: `${idx * 0.12}s` }}
              />
            ))}
          </div>

          {/* Glossy Iridescent Party Bokeh */}
          <div className="birthday-bokeh-layer">
            {birthdayPartyBokeh.map((b) => (
              <span
                key={`bday-bokeh-${b.id}`}
                className={`birthday-bokeh-circle bokeh-${b.variant}`}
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

          {/* Twinkling Golden & Pastel Glitter Stars */}
          <div className="birthday-glitter-layer">
            {birthdayGlitterStars.map((star) => (
              <span
                key={`bday-glitter-${star.id}`}
                className="birthday-glitter-star"
                style={{
                  left: star.left,
                  top: star.top,
                  fontSize: star.size,
                  animationDelay: star.delay,
                  animationDuration: star.duration,
                }}
              >
                {star.symbol}
              </span>
            ))}
          </div>
        </div>
      )}

      {stage === 9 && (giftPage === 'surprise' || giftPage === 'milestone17') && showBirthday && (
        <div className="floating-celebration" aria-hidden="true">
          {floatingCelebrationItems.map((item, index) => (
            <motion.span
              key={`${item.symbol}-${index}`}
              className="floating-item"
              style={{
                left: `${item.left}%`,
                fontSize: `${item.size}px`,
              }}
              initial={{ y: '110vh', opacity: 0 }}
              animate={{ y: '-15vh', opacity: [0, 1, 1, 0.8] }}
              transition={{
                duration: item.duration,
                delay: item.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {item.symbol}
            </motion.span>
          ))}

          {floatingPhotos.map((photo, index) => (
            <motion.img
              key={photo}
              src={photo}
              alt=""
              className="floating-photo"
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
              style={{
                left: `${12 + index * 23}%`,
                width: '64px',
                height: '76px',
                objectFit: 'cover',
                borderRadius: '12px',
                position: 'absolute',
                bottom: '-100px',
                boxShadow: '0 4px 18px rgba(255, 105, 180, 0.3)',
              }}
              initial={{ y: 0, opacity: 0, rotate: -12 }}
              animate={{
                y: '-115vh',
                opacity: [0, 1, 1, 0],
                rotate: [-12, 10, -8, 12],
              }}
              transition={{
                duration: 12 + index * 2,
                delay: index * 1.8,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}

          {birthdayBalloons.map((balloon, index) => (
            <motion.div
              key={`balloon-${index}`}
              className="birthday-balloon"
              style={{
                left: `${balloon.left}%`,
                width: `${balloon.size}px`,
                height: `${balloon.size * 1.28}px`,
                '--balloon-color': balloon.color,
                transformOrigin: 'center bottom',
              }}
              initial={{ y: '110vh', x: 0, opacity: 0, rotate: -5 }}
              animate={{
                y: '-115vh',
                x: [0, balloon.drift, -balloon.drift * 0.6, 0],
                opacity: [0, 0.9, 0.85, 0],
                rotate: [-5, 5, -4, 3],
              }}
              transition={{
                duration: balloon.duration,
                delay: balloon.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <span className="birthday-balloon-highlight" />
            </motion.div>
          ))}
        </div>
      )}

      {stage === 9 && giftPage === 'letter' && (
        <div className="fullscreen-letter-backdrop" aria-hidden="true">
          {/* Glowing Bokeh Orbs */}
          {letterBokehOrbs.map((orb) => (
            <div
              key={`orb-${orb.id}`}
              className="letter-bokeh-orb"
              style={{
                width: `${orb.size}px`,
                height: `${orb.size}px`,
                left: orb.left,
                right: orb.right,
                top: orb.top,
                bottom: orb.bottom,
                transform: orb.translateX ? `translateX(${orb.translateX})` : undefined,
                background: orb.bg || orb.color,
                animationDuration: `${orb.duration}s`,
                animationDelay: `${orb.delay}s`,
              }}
            />
          ))}

          {/* Twinkling Stardust */}
          {letterStardust.map((star) => (
            <span
              key={`star-${star.id}`}
              className="letter-bg-stardust"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                fontSize: `${star.size * 5}px`,
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`,
              }}
            >
              {star.symbol}
            </span>
          ))}

          {/* Floating Luminous Hearts */}
          {letterFloatingHearts.map((item) => (
            <motion.div
              key={`letter-heart-${item.id}`}
              className="fullscreen-floating-heart"
              style={{
                left: `${item.left}%`,
                width: `${item.size}px`,
                height: `${item.size}px`,
                bottom: '-140px',
              }}
              initial={{ y: 0, opacity: 0, rotate: 0 }}
              animate={{
                y: '-125vh',
                x: [0, item.drift, -item.drift * 0.7, 0],
                opacity: [0, item.opacity, item.opacity, 0],
                rotate: [0, item.rotate, -item.rotate * 0.5, item.rotate],
              }}
              transition={{
                duration: item.duration,
                delay: item.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <svg
                viewBox="0 0 32 32"
                className="glowing-heart-svg"
                style={{
                  filter: `drop-shadow(0 0 ${Math.round(item.size * 0.28)}px ${item.glow})`,
                }}
              >
                <defs>
                  <radialGradient id={`heartRadial-${item.id}`} cx="50%" cy="38%" r="60%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="35%" stopColor="#ffb3d9" stopOpacity="0.85" />
                    <stop offset="70%" stopColor={item.glow} stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.3" />
                  </radialGradient>
                </defs>
                <path
                  d="M16 28.5C16 28.5 3 20.5 3 11.5C3 6.5 7 2.5 12 2.5C14.5 2.5 15.5 4 16 4C16.5 4 17.5 2.5 20 2.5C25 2.5 29 6.5 29 11.5C29 20.5 16 28.5 16 28.5Z"
                  fill={`url(#heartRadial-${item.id})`}
                />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      {stage === 9 && giftPage === 'gallery' && (
        <div className="fullscreen-gallery-backdrop" aria-hidden="true">
          {/* Glowing Warm Bokeh Orbs */}
          {galleryBokehOrbs.map((orb) => (
            <div
              key={`gallery-orb-${orb.id}`}
              className="gallery-bokeh-orb"
              style={{
                width: `${orb.size}px`,
                height: `${orb.size}px`,
                left: orb.left,
                right: orb.right,
                top: orb.top,
                bottom: orb.bottom,
                transform: orb.translateX ? `translateX(${orb.translateX})` : undefined,
                background: orb.bg || orb.color,
                animationDuration: `${orb.duration}s`,
                animationDelay: `${orb.delay}s`,
              }}
            />
          ))}

          {/* Twinkling Camera / Memory Sparkles */}
          {galleryMemorySparkles.map((star) => (
            <span
              key={`gallery-star-${star.id}`}
              className="gallery-bg-sparkle"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                fontSize: `${star.size * 4.5}px`,
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`,
              }}
            >
              {star.symbol}
            </span>
          ))}

          {/* Floating Luminous Hearts & Memory Motes */}
          {galleryFloatingElements.map((item) => (
            <motion.div
              key={`gallery-float-${item.id}`}
              className="fullscreen-floating-heart"
              style={{
                left: `${item.left}%`,
                width: `${item.size}px`,
                height: `${item.size}px`,
                bottom: '-140px',
              }}
              initial={{ y: 0, opacity: 0, rotate: 0 }}
              animate={{
                y: '-125vh',
                x: [0, item.drift, -item.drift * 0.7, 0],
                opacity: [0, item.opacity || 0.82, item.opacity || 0.82, 0],
                rotate: [0, item.rotate, -item.rotate * 0.5, item.rotate],
              }}
              transition={{
                duration: item.duration,
                delay: item.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <svg
                viewBox="0 0 32 32"
                className="glowing-heart-svg"
                style={{
                  filter: `drop-shadow(0 0 ${Math.round(item.size * 0.28)}px ${item.glow})`,
                }}
              >
                <defs>
                  <radialGradient id={`galleryHeartRadial-${item.id}`} cx="50%" cy="38%" r="60%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="35%" stopColor="#ffc5d9" stopOpacity="0.85" />
                    <stop offset="70%" stopColor={item.glow} stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.3" />
                  </radialGradient>
                </defs>
                <path
                  d="M16 28.5C16 28.5 3 20.5 3 11.5C3 6.5 7 2.5 12 2.5C14.5 2.5 15.5 4 16 4C16.5 4 17.5 2.5 20 2.5C25 2.5 29 6.5 29 11.5C29 20.5 16 28.5 16 28.5Z"
                  fill={`url(#galleryHeartRadial-${item.id})`}
                />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.section
          key={`${stage}-${stage === 9 ? (giftPage === 'milestone17' ? 'surprise' : giftPage) : 'main'}`}
          className={`content-card ${stage === 8 ? 'birthday-sequence-card' : ''} ${
            stage === 9 && (giftPage === 'surprise' || giftPage === 'milestone17') && showBirthday
              ? 'birthday-theme-card'
              : ''
          } ${
            stage === 9 && giftPage === 'letter' ? 'letter-theme-card' : ''
          } ${
            stage === 9 && giftPage === 'gallery' ? 'gallery-theme-card' : ''
          }`}
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.96 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {stage > 0 && stage < 8 && (
            <button className="back-button" onClick={goBack} aria-label="Kembali">
              <ArrowLeft size={18} />
            </button>
          )}

          {stage === 0 && (
            <div className="stage-content">
              <motion.div
                className="hero-icon"
                animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <Heart size={44} fill="currentColor" />
              </motion.div>

              <p className="eyebrow">A little something for you</p>
              <h1>Selamat datang! 💖</h1>
              <p className="subtitle">
                Pastii Kamuuu Penasarann Yaaaaa.
              </p>

              <button className="primary-button" onClick={() => setStage(1)}>
                Apa itu? <ArrowRight size={18} />
              </button>
            </div>
          )}

          {stage === 1 && (
            <div className="stage-content">
              <div className="hero-icon">
                {buttonLoading ? <LockKeyhole size={42} /> : <Sparkles size={42} />}
              </div>

              <p className="eyebrow">Sesuatu sedang terjadi...</p>
              <h1>{buttonLoading ? 'Loading... ⏳' : 'Wait a Second!'}</h1>

              {buttonLoading ? (
                <div className="loading-content">
                  <span className="loading-spinner" />
                  <p className="subtitle">{loadingMessage}</p>
                  <p className="small-text">
                    Lagi menyiapkan sesuatu buat kamu... 💗
                  </p>
                </div>
              ) : (
                <>
                  <p className="subtitle">
                    {buttonMessage ||
                      'Ada sesuatu di balik tombol ini. Coba klik dan lihat apa yang terjadi.'}
                  </p>

                  <AnimatePresence mode="wait">
                    {clickLocked && clickReaction ? (
                      <motion.p
                        key={clickReaction}
                        className="click-reaction-text"
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25 }}
                      >
                        {clickReaction}
                      </motion.p>
                    ) : (
                      <motion.div
                        key="button"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.button
                          className="primary-button annoying-button"
                          whileTap={{ scale: 0.93 }}
                          onClick={handleAnnoyingButton}
                          disabled={clickLocked}
                        >
                          {buttonText}
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <p className="small-text">
                    {clicks === 0
                      ? 'Mungkin ada kejutan... mungkin tidak. 🤔'
                      : clicks < 4
                        ? 'Hmm, terus coba aja... 😏'
                        : clicks < 7
                          ? 'Kamu orangnya penasaran ya, bagus! 😌'
                          : 'Hampir sampai... kayaknya. 👀'}
                  </p>
                </>
              )}
            </div>
          )}

          {stage === 2 && (
            <div className="stage-content">
              <div className="hero-icon">
                <Heart size={42} fill="currentColor" />
              </div>

              <p className="eyebrow">
                {gombalIndex + 1} dari {gombalQuestions.length}
              </p>

              <h1>{currentGombal.question}</h1>
              <p className="subtitle">{currentGombal.prompt}</p>

              {!showGombalAnswer ? (
                <>
                  <form
                    className="answer-form"
                    onSubmit={(event) => {
                      event.preventDefault()
                      checkGombalAnswer()
                    }}
                  >
                    <input
                      className="answer-input"
                      value={gombalInput}
                      onChange={(event) => {
                        setGombalInput(event.target.value)
                        setGombalError('')
                      }}
                      placeholder="Tulis jawabanmu di sini..."
                      autoComplete="off"
                    />

                    <button className="primary-button" type="submit">
                      Jawab <Heart size={17} />
                    </button>
                  </form>

                  {gombalError && (
                    <p className="error-message">{gombalError}</p>
                  )}

                  {gombalAttempts >= 3 && (
                    <motion.div
                      className="give-up-panel"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <h3>NYERAH?? 😏</h3>
                      <p>Tenang, aku nggak akan nge-judge kok. Hehe.</p>

                      <div className="button-row">
                        <button
                          className="secondary-button"
                          onClick={revealGombalAnswer}
                        >
                          Iya, nyerah 😭
                        </button>

                        <button
                          className="primary-button"
                          onClick={retryGombal}
                        >
                          Coba lagi 💪
                        </button>
                      </div>
                    </motion.div>
                  )}
                </>
              ) : (
                <motion.div
                  className="answer-reveal"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <motion.div
                    style={{ fontSize: 38, margin: '16px 0' }}
                    initial={{ scale: 0, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', duration: 0.5 }}
                  >
                    {currentGombal.reaction}
                  </motion.div>

                  <p className="gombal-typed-answer">
                    {typedGombalAnswer}
                    {typedGombalAnswer.length < currentGombal.answer.length && (
                      <span className="typing-cursor">|</span>
                    )}
                  </p>

                  {typedGombalAnswer.length >= currentGombal.answer.length && (
                    <motion.button
                      className="primary-button"
                      onClick={nextGombal}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      {gombalIndex === gombalQuestions.length - 1
                        ? 'Lanjut ke teka-teki 💗'
                        : 'Berikutnya'}
                      <ArrowRight size={18} />
                    </motion.button>
                  )}
                </motion.div>
              )}
            </div>
          )}

          {stage === 3 && (
            <div className="stage-content">
              <div className="hero-icon">
                <Sparkles size={42} />
              </div>
              <p className="eyebrow">1</p>
              <h1>Bulan apa yang spesial? 🌙</h1>
              <p className="subtitle">
                Aku adalah bulan yang paling ditunggu di ujung tahun. Aku berjumlah 8 huruf. Siapakah aku?
              </p>

              <form
                className="answer-form"
                onSubmit={(event) => {
                  event.preventDefault()
                  checkAnswer('Desember', 4)
                }}
              >
                <input
                  className="answer-input"
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value)
                    setError('')
                  }}
                  placeholder="Nama bulan..."
                  autoComplete="off"
                />
                <button className="primary-button" type="submit">
                  Jawab <ArrowRight size={18} />
                </button>
              </form>
              {error && <p className="error-message">{error}</p>}
            </div>
          )}

          {stage === 4 && (
            <div className="stage-content">
              <div className="hero-icon">
                <Heart size={42} fill="currentColor" />
              </div>
              <p className="eyebrow">2</p>
              <h1>Ada berapa bulan dalam setahun? 💗</h1>
              <p className="subtitle">
                Berapa yaaa
              </p>

              <form
                className="answer-form"
                onSubmit={(event) => {
                  event.preventDefault()
                  const value = normalizeAnswer(answer)

                  if (['12', 'dua belas', 'duabelas'].includes(value)) {
                    setAnswer('')
                    setError('')
                    setStage(5)
                  } else {
                    setError('Coba hitung lagi, ya! 😊')
                  }
                }}
              >
                <input
                  className="answer-input"
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value)
                    setError('')
                  }}
                  placeholder="Jawabanmu..."
                  autoComplete="off"
                />
                <button className="primary-button" type="submit">
                  Jawab <ArrowRight size={18} />
                </button>
              </form>
              {error && <p className="error-message">{error}</p>}
            </div>
          )}

          {stage === 5 && (
            <div className="stage-content">
              <div className="hero-icon">
                <Heart size={42} fill="currentColor" />
              </div>
              <p className="eyebrow">3</p>
              <h1>Siapa namaku? 🎀</h1>
              <p className="subtitle">
                Aku adalah nama yang paling indah yang pernah aku kenal. Aku terdiri dari 19 huruf. Siapakah aku?
              </p>

              <form
                className="answer-form"
                onSubmit={(event) => {
                  event.preventDefault()
                  checkAnswer('Talita Disty Awaliyah', 6)
                }}
              >
                <input
                  className="answer-input"
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value)
                    setError('')
                  }}
                  placeholder="Nama orangnya..."
                  autoComplete="off"
                />
                <button className="primary-button" type="submit">
                  Jawab <ArrowRight size={18} />
                </button>
              </form>
              {error && <p className="error-message">{error}</p>}
            </div>
          )}

          {stage === 6 && (
            <div className="stage-content">
              <div className="hero-icon">
                <Gift size={42} />
              </div>
              <p className="eyebrow">Teka-teki Terakhir 🎂</p>
              <h1>Sekarang</h1>
              <p className="subtitle">
                Kamu tau ga tanggal berapa, bulan apa / berapa dan tahun berapa yang paling spesial?
              </p>

              <form
                className="answer-form"
                onSubmit={(event) => {
                  event.preventDefault()
                  checkBirthdayAnswer()
                }}
              >
                <input
                  className="answer-input"
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value)
                    setError('')
                  }}
                  placeholder="Masukkan tanggal, bulan dan tahun 2009"
                  autoComplete="off"
                />
                <button className="primary-button" type="submit">
                  Periksa <ArrowRight size={18} />
                </button>
              </form>
              {error && <p className="error-message">{error}</p>}
            </div>
          )}

          {stage === 7 && (
            <div className="stage-content teaser-stage-content">
              <motion.div
                className="hero-icon teaser-hero-icon"
                animate={{
                  scale: [1, 1.15, 1],
                  rotate: [0, 6, -6, 0],
                }}
                transition={{ duration: 2.2, repeat: Infinity }}
              >
                <Sparkles size={46} />
              </motion.div>

              <p className="eyebrow">TEBAKANMU BENAR SEMUA! 🎉</p>
              <h1>Penasaran yaa? 🙈💖</h1>
              <p className="subtitle">
                Wah, hebat banget... kamu beneran ingat semua tanggal dan bulan spesial 🥹✨
              </p>

              <div className="teaser-box">
                <p className="teaser-quote">
                  "Sebelum kamu lanjut... tarik napas dulu yaa, tutup mata sebentar kalau perlu. Soalnya di balik ini, ada sebuah semesta kecil yang sengaja diciptakan khusus hanya untukmu." 🌌✨
                </p>
                <p className="teaser-hint">
                  Udah siap melihat semesta kecilmu? 👀
                </p>
              </div>

              <motion.button
                className="primary-button teaser-action-button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setStage(8)}
              >
                Buka Semesta Kamu <Sparkles size={18} />
              </motion.button>
            </div>
          )}

          {stage === 8 && (
            <BirthdayGift
              onContinue={openBirthdaySurprise}
              onBack={() => setStage(7)}
            />
          )}

          {stage === 9 && (
            <div className="gift-content">
              {(giftPage === 'surprise' || giftPage === 'milestone17') && (

                <div className="stage-content birthday-surprise">
                  <motion.div
                    className="hero-icon"
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 6, -6, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    <Gift size={46} />
                  </motion.div>

                  <p className="eyebrow">Today is all about you</p>

                  {/* JUDUL BIRTHDAY */}
                  <h1 className="birthday-title">
                    {typedTitle}
                  </h1>

                  {/* PARAGRAF UCAPAN */}
                  <div className="birthday-messages">
                    {typedMessages.map((message, index) => (
                      <p
                        className={`birthday-paragraph ${index === 0 ? 'birthday-greeting' : ''
                          }`}
                        key={index}
                      >
                        {message}

                        {/* Kursor hanya muncul pada paragraf yang sedang diketik */}
                        {!typingFinished &&
                          index === typedMessages.length - 1 && (
                            <span className="typing-cursor">|</span>
                          )}
                      </p>
                    ))}
                  </div>

                  {/* COUNTDOWN */}
                  <div className="countdown-grid">
                    {countdownItems.map((item) => (
                      <div className="countdown-item" key={item.label}>
                        <strong>{item.value}</strong>
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>

                  <p className="small-text birthday-message">
                    Dibuat dengan sepenuh hati, khusus buat kamu. 💌
                  </p>

                  {/* TOMBOL MUNCUL SETELAH TYPING SELESAI */}
                  {typingFinished && (
                    <motion.div
                      className="gift-navigation"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <button
                        className="primary-button"
                        onClick={startGiftBox}
                      >
                        Next <Mail size={18} />
                      </button>
                    </motion.div>
                  )}
                </div>
              )}

              {giftPage === 'letter' && (
                <div className="stage-content letter-stage-content">
                  <div className="letter-nav-header">
                    <button className="back-button" onClick={goBack}>
                      <ArrowLeft size={18} /> Kembali
                    </button>
                  </div>

                  <LoveLetter />

                  <div className="gift-navigation letter-nav-footer">
                    <button
                      className="secondary-button"
                      onClick={() => openGiftPage('milestone17')}
                    >
                      <ArrowLeft size={17} /> Sebelumnya
                    </button>

                    <button
                      className="primary-button"
                      onClick={() => openGiftPage('gallery')}
                    >
                      Selanjutnya <ArrowRight size={17} />
                    </button>
                  </div>
                </div>
              )}

              {giftPage === 'gallery' && (
                <div className="stage-content gallery-stage-content">
                  <div className="gallery-nav-header">
                    <button className="back-button" onClick={goBack}>
                      <ArrowLeft size={18} /> Kembali
                    </button>
                  </div>

                  <PhotoGallery />

                  <div className="gift-navigation gallery-nav-footer">
                    <button
                      className="secondary-button"
                      onClick={() => openGiftPage('letter')}
                    >
                      <ArrowLeft size={17} /> Sebelumnya
                    </button>

                    <button
                      className="primary-button"
                      onClick={() => openGiftPage('thankyou')}
                    >
                      Selanjutnya <ArrowRight size={17} />
                    </button>
                  </div>
                </div>
              )}

              {giftPage === 'thankyou' && (
                <div className="stage-content">
                  <div className="hero-icon">
                    <Heart size={42} fill="currentColor" />
                  </div>

                  <p className="eyebrow">One last thing for you</p>
                  <h1>Thank You, Disty! 💗</h1>

                  <p className="subtitle">
                    Terima kasih sudah meluangkan waktu untuk melihat
                    semua kejutan kecil ini.
                    <br />
                    Semoga setiap halaman bisa membuatmu tersenyum
                    dan menjadi kenangan manis yang bisa kamu ingat.
                    <br />
                    <br />
                    Sekali lagi, selamat ulang tahun! 🎂
                    <br />
                    Semoga kebahagiaan selalu menyertaimu. 💖
                  </p>

                  <div className="gift-navigation">
                    <button
                      className="secondary-button"
                      onClick={() => openGiftPage('gallery')}
                    >
                      <ArrowLeft size={17} /> Halaman Sebelumnya
                    </button>

                    <button
                      className="primary-button"
                      onClick={() => setShowLoveProposal(true)}
                    >
                      Ada Satu Hal Lagi...
                      <Heart size={18} fill="currentColor" />
                    </button>
                  </div>
                </div>
              )}

              {giftPage === 'menu' && (
                <div className="stage-content">
                  <div className="hero-icon">
                    <Sparkles size={42} />
                  </div>

                  <p className="eyebrow">Your little corner</p>
                  <h1>Hadiah untuk Disty 🎀</h1>
                  <p className="subtitle">
                    Kamu bisa membuka kembali bagian yang ingin kamu lihat.
                  </p>

                  <div className="menu-gifts">
                    <button
                      className="menu-gift-item"
                      onClick={() => openGiftPage('surprise')}
                    >
                      <Gift size={24} />
                      <span>
                        <strong>Kejutan ulang tahun</strong>
                        <small>Pesan dan countdown spesial</small>
                      </span>
                      <ArrowRight size={18} />
                    </button>

                    <button
                      className="menu-gift-item"
                      onClick={() => openGiftPage('letter')}
                    >
                      <Mail size={24} />
                      <span>
                        <strong>Surat untukmu</strong>
                        <small>Pesan kecil yang ingin disampaikan</small>
                      </span>
                      <ArrowRight size={18} />
                    </button>

                    <button
                      className="menu-gift-item"
                      onClick={() => openGiftPage('gallery')}
                    >
                      <Camera size={24} />
                      <span>
                        <strong>Galeri kenangan</strong>
                        <small>Foto dan momen yang berharga</small>
                      </span>
                      <ArrowRight size={18} />
                    </button>

                    <button
                      className="menu-gift-item"
                      onClick={() => openGiftPage('thankyou')}
                    >
                      <Heart size={24} />
                      <span>
                        <strong>Thank You</strong>
                        <small>Pesan penutup untuk Disty</small>
                      </span>
                      <ArrowRight size={18} />
                    </button>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => openGiftPage('surprise')}
                  >
                    Kembali ke awal hadiah 💗
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.section>
      </AnimatePresence>
    </main>
  )
}
