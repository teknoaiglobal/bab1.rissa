import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  BookOpen,
  Tv,
  Gamepad2,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Maximize2,
  Minimize2,
  Star,
  ChevronRight,
  ChevronLeft,
  Download,
  ExternalLink,
  MessageCircle,
  Send,
  Loader2,
  Heart,
  Smile,
  AlertCircle,
  Flame,
  Award
} from 'lucide-react';

// Audio feedback helper using Web Audio API with cheerful, punchy kid-friendly synth sound effects
const playAudioFeedback = (type, soundEnabled = true) => {
  if (!soundEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    if (type === 'pop') {
      // Cheerful Bubble Pop / Water Drop for children
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.45, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.12);
    } else if (type === 'correct') {
      // 1. Cheerful Victory Arcade Fanfare (C5 -> E5 -> G5 -> C6 -> E6)
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);
        gain.gain.setValueAtTime(0.4, ctx.currentTime + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + idx * 0.07 + 0.25);
        osc.start(ctx.currentTime + idx * 0.07);
        osc.stop(ctx.currentTime + idx * 0.07 + 0.25);
      });

      // 2. Synthesized Kids "Yeeaaay! / Horeee!" Cheering Voices (Multi-voice child formant chorus)
      const childVoices = [
        { base: 520, peak: 780, delay: 0.05, dur: 0.55 }, // Voice 1 (High excited)
        { base: 480, peak: 720, delay: 0.08, dur: 0.60 }, // Voice 2 (Mid-high)
        { base: 560, peak: 840, delay: 0.06, dur: 0.50 }, // Voice 3 (Soprano cheer)
        { base: 440, peak: 660, delay: 0.10, dur: 0.58 }, // Voice 4 (Cheer harmony)
      ];

      childVoices.forEach((v) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const biquad = ctx.createBiquadFilter();

        // Vocal Formant Filter (vowel 'Ah -> Eh -> Eey')
        biquad.type = 'bandpass';
        biquad.frequency.setValueAtTime(1400, ctx.currentTime + v.delay);
        biquad.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + v.delay + v.dur * 0.6);
        biquad.Q.value = 3.5;

        osc.type = 'sawtooth';
        // Natural child cheer pitch inflection ("Yeeeee-aaay!")
        osc.frequency.setValueAtTime(v.base, ctx.currentTime + v.delay);
        osc.frequency.linearRampToValueAtTime(v.peak, ctx.currentTime + v.delay + v.dur * 0.4);
        osc.frequency.exponentialRampToValueAtTime(v.base * 0.9, ctx.currentTime + v.delay + v.dur);

        osc.connect(biquad);
        biquad.connect(gain);
        gain.connect(ctx.destination);

        gain.gain.setValueAtTime(0.001, ctx.currentTime + v.delay);
        gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + v.delay + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + v.delay + v.dur);

        osc.start(ctx.currentTime + v.delay);
        osc.stop(ctx.currentTime + v.delay + v.dur);
      });

      // 3. Cheerful Crowd Clap & Shimmer Sound
      for (let i = 0; i < 6; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1800 + Math.random() * 800, ctx.currentTime + 0.15 + i * 0.06);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + 0.15 + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15 + i * 0.06 + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + 0.15 + i * 0.06);
        osc.stop(ctx.currentTime + 0.15 + i * 0.06 + 0.08);
      }
    } else if (type === 'wrong') {
      // Gentle Cartoon 'Boing-Wah' / Encouraging low wobble
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(160, ctx.currentTime + 0.28);
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.28);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.28);
    }
  } catch (e) {
    // Audio context fallback suppression
  }
};

function base64ToArrayBuffer(base64) {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

function pcmToWav(pcmData, sampleRate = 24000) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmData.byteLength;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeString = (v, offset, str) => {
    for (let i = 0; i < str.length; i++) {
      v.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeString(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  const pcmBytes = new Uint8Array(pcmData.buffer, pcmData.byteOffset, pcmData.byteLength);
  const wavBytes = new Uint8Array(buffer, 44);
  wavBytes.set(pcmBytes);

  return new Blob([buffer], { type: 'audio/wav' });
}

const QUIZ_QUESTIONS = [
  {
    question: "Siti merasa ingin menangis karena sahabat baiknya harus pindah sekolah ke luar kota. Apa perasaan Siti?",
    options: [
      { text: "Marah", emoji: "😡", isCorrect: false },
      { text: "Sedih", emoji: "😢", isCorrect: true },
      { text: "Malu", emoji: "😳", isCorrect: false }
    ],
    explanation: "Siti merasa sedih 😢 karena berpisah dengan sahabat karibnya. Berpisah dengan orang yang kita sayangi membuat hati merasa sedih, dan itu adalah hal yang sangat wajar."
  },
  {
    question: "Adik tiba-tiba merusak buku cerita kesukaan Kakak yang baru saja dibeli. Kakak merasa...",
    options: [
      { text: "Senang", emoji: "😊", isCorrect: false },
      { text: "Malu", emoji: "😳", isCorrect: false },
      { text: "Marah", emoji: "😡", isCorrect: true }
    ],
    explanation: "Kakak merasa marah 😡 karena barang kesayangannya dirusak. Saat marah, kita sebaiknya bernapas dalam-dalam dan menyampaikan dengan jujur tanpa memukul."
  },
  {
    question: "Lani sedang asyik menggambar, tiba-tiba pensilnya patah. Lani merasa...",
    options: [
      { text: "Kesal", emoji: "😤", isCorrect: true },
      { text: "Senang", emoji: "😊", isCorrect: false },
      { text: "Takut", emoji: "😱", isCorrect: false }
    ],
    explanation: "Lani merasa kesal 😤 karena kegiatannya terganggu oleh pensil yang patah. Lani bisa meraut pensilnya kembali dengan tenang!"
  },
  {
    question: "Saat sedang di rumah sendirian, tiba-tiba terdengar suara petir yang sangat keras. Edo merasa...",
    options: [
      { text: "Malu", emoji: "😳", isCorrect: false },
      { text: "Takut", emoji: "😱", isCorrect: true },
      { text: "Senang", emoji: "😊", isCorrect: false }
    ],
    explanation: "Edo merasa takut 😱 karena suara petir mengejutkan dan keras. Kalau takut, Edo bisa berlindung dan memeluk orang tua atau guru."
  },
  {
    question: "Udin lupa mengerjakan PR dan merasa tidak nyaman saat Bu Guru Risa bertanya di depan kelas. Udin merasa...",
    options: [
      { text: "Malu", emoji: "😳", isCorrect: true },
      { text: "Marah", emoji: "😡", isCorrect: false },
      { text: "Kesal", emoji: "😤", isCorrect: false }
    ],
    explanation: "Udin merasa malu 😳 karena tidak bersiap mengerjakan tugas. Lain kali Udin bisa minta maaf dan mengingat untuk mengerjakan PR tepat waktu."
  },
  {
    question: "Dayu diajak bermain boneka bersama teman-temannya di taman. Dayu merasa...",
    options: [
      { text: "Sedih", emoji: "😢", isCorrect: false },
      { text: "Senang", emoji: "😊", isCorrect: true },
      { text: "Takut", emoji: "😱", isCorrect: false }
    ],
    explanation: "Dayu merasa senang 😊 karena bermain bersama teman-teman selalu menyenangkan dan penuh kegembiraan!"
  },
  {
    question: "Beni sedang berjalan di sekolah, lalu ada teman yang mengejek sepatunya. Beni merasa...",
    options: [
      { text: "Malu", emoji: "😳", isCorrect: true },
      { text: "Senang", emoji: "😊", isCorrect: false },
      { text: "Takut", emoji: "😱", isCorrect: false }
    ],
    explanation: "Beni merasa malu 😳 saat diejek. Mengambek atau bersedih itu wajar, tetapi ingatlah bahwa kita semua berharga dan tidak boleh mengejek teman!"
  },
  {
    question: "Kadek sedang belajar, namun adiknya terus menggoda dan menarik-narik bajunya. Kadek merasa...",
    options: [
      { text: "Marah", emoji: "😡", isCorrect: true },
      { text: "Takut", emoji: "😱", isCorrect: false },
      { text: "Senang", emoji: "😊", isCorrect: false }
    ],
    explanation: "Kadek merasa marah 😡 karena belajarnya terganggu. Kadek bisa memberitahu adik dengan lembut: 'Adik, Kakak sedang belajar ya, nanti kita bermain bersama'."
  },
  {
    question: "Tiba-tiba hujan turun sangat deras saat Lani baru saja ingin keluar untuk bermain. Lani merasa...",
    options: [
      { text: "Sedih", emoji: "😢", isCorrect: false },
      { text: "Senang", emoji: "😊", isCorrect: false },
      { text: "Kesal", emoji: "😤", isCorrect: true }
    ],
    explanation: "Lani merasa kesal 😤 karena rencana bermain di luar rumah jadi tertunda. Lani bisa mengganti rencana dengan membaca buku atau mewarnai di dalam rumah!"
  }
];

const SLIDE_DECK_DATA = [
  {
    page: 1,
    title: "Judul Bab",
    readText: "Bab Satu: Mengenal Perasaan! Bersama Bu Guru Risa Agustian.",
    renderSlide: () => (
      <div className="bg-gradient-to-br from-sky-300 via-cyan-200 to-blue-400 p-6 sm:p-10 rounded-2xl border-4 border-sky-400 shadow-xl text-center min-h-[380px] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute top-2 left-4 text-5xl opacity-80 animate-bounce">🐳</div>
        <div className="absolute top-4 right-6 text-5xl opacity-80 animate-pulse">🪼</div>
        <div className="absolute bottom-2 left-6 text-4xl opacity-70">🪸</div>
        <div className="absolute bottom-2 right-8 text-4xl opacity-70">🐠</div>

        <span className="bg-yellow-300 text-amber-950 font-black text-xs sm:text-sm px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md mb-3 border-2 border-yellow-400">
          Modul Pendidikan Karakter
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight drop-shadow-md leading-tight">
          BAB 1: <br />
          <span className="text-amber-500 drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]">MENGENAL PERASAAN!</span>
        </h1>
        <div className="mt-4 bg-white/90 backdrop-blur-sm px-6 py-2.5 rounded-2xl border-2 border-sky-300 shadow-md">
          <p className="text-base sm:text-xl font-extrabold text-sky-950">
            Bersama Bu Guru Risa Agustian 👩‍🏫✨
          </p>
        </div>
      </div>
    )
  },
  {
    page: 2,
    title: "Tujuan Belajar",
    readText: "Tujuan belajar kita hari ini: Satu, mengenal macam-macam perasaan. Dua, mencari tahu kenapa perasaan muncul. Tiga, belajar menceritakan perasaan kepada teman dan guru. Empat, menggunakan kata-kata perasaan yang tepat.",
    renderSlide: () => (
      <div className="bg-gradient-to-b from-amber-100 to-orange-100 p-6 sm:p-8 rounded-2xl border-4 border-amber-300 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="text-center mb-4">
          <h2 className="text-2xl sm:text-3xl font-black text-amber-950 flex items-center justify-center gap-2">
            <span>🎯</span> Tujuan Belajar Kita Hari Ini <span>🎯</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="bg-amber-300/90 border-2 border-amber-400 p-4 rounded-2xl shadow-sm flex items-center gap-3">
            <span className="text-2xl font-black text-amber-950 bg-amber-100 w-9 h-9 rounded-full flex items-center justify-center shrink-0 border border-amber-400">1</span>
            <p className="font-extrabold text-amber-950 text-xs sm:text-sm">Mengenal macam-macam perasaan 😊😢😡</p>
          </div>

          <div className="bg-emerald-300/90 border-2 border-emerald-400 p-4 rounded-2xl shadow-sm flex items-center gap-3">
            <span className="text-2xl font-black text-emerald-950 bg-emerald-100 w-9 h-9 rounded-full flex items-center justify-center shrink-0 border border-emerald-400">2</span>
            <p className="font-extrabold text-emerald-950 text-xs sm:text-sm">Mencari tahu kenapa perasaan muncul 🔍</p>
          </div>

          <div className="bg-sky-300/90 border-2 border-sky-400 p-4 rounded-2xl shadow-sm flex items-center gap-3">
            <span className="text-2xl font-black text-sky-950 bg-sky-100 w-9 h-9 rounded-full flex items-center justify-center shrink-0 border border-sky-400">3</span>
            <p className="font-extrabold text-sky-950 text-xs sm:text-sm">Belajar menceritakan perasaan kepada teman & guru 🗣️</p>
          </div>

          <div className="bg-purple-300/90 border-2 border-purple-400 p-4 rounded-2xl shadow-sm flex items-center gap-3">
            <span className="text-2xl font-black text-purple-950 bg-purple-100 w-9 h-9 rounded-full flex items-center justify-center shrink-0 border border-purple-400">4</span>
            <p className="font-extrabold text-purple-950 text-xs sm:text-sm">Menggunakan kata-kata perasaan yang tepat ✨</p>
          </div>
        </div>
      </div>
    )
  },
  {
    page: 3,
    title: "Apa Itu Perasaan?",
    readText: "Apa itu Perasaan? Perasaan adalah apa yang hati kita rasakan saat sesuatu terjadi!",
    renderSlide: () => (
      <div className="bg-gradient-to-br from-orange-100 via-rose-100 to-amber-100 p-6 sm:p-10 rounded-2xl border-4 border-rose-300 shadow-xl text-center min-h-[380px] flex flex-col items-center justify-center space-y-6">
        <h2 className="text-3xl sm:text-5xl font-black text-slate-800 tracking-wide">
          Apa Itu Perasaan? 🤔
        </h2>

        <div className="w-28 h-28 bg-rose-500 rounded-full flex items-center justify-center shadow-2xl border-4 border-white animate-pulse">
          <Heart className="w-16 h-16 text-white fill-white" />
        </div>

        <div className="bg-white/90 p-5 rounded-3xl border-2 border-rose-300 shadow-md max-w-xl">
          <p className="text-base sm:text-2xl font-black text-rose-950 leading-relaxed">
            Perasaan adalah apa yang <span className="text-rose-600 underline decoration-wavy">HATI</span> kita rasakan saat sesuatu terjadi! ❤️
          </p>
        </div>
      </div>
    )
  },
  {
    page: 4,
    title: "1. Senang",
    readText: "Satu, Senang! Saat mendapat hadiah atau bermain bersama teman!",
    renderSlide: () => (
      <div className="bg-gradient-to-b from-yellow-200 to-amber-200 p-6 sm:p-8 rounded-2xl border-4 border-yellow-400 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl sm:text-5xl">😊</span>
          <h2 className="text-3xl sm:text-4xl font-black text-amber-950">1. SENANG</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 my-3 text-center">
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-yellow-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">🎁</span>
            <p className="font-extrabold text-xs sm:text-sm text-amber-950">Mendapat Hadiah</p>
          </div>
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-yellow-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">🪀</span>
            <p className="font-extrabold text-xs sm:text-sm text-amber-950">Bermain Bersama Teman</p>
          </div>
        </div>

        <div className="bg-yellow-400 p-3 rounded-xl border border-amber-500 text-center">
          <p className="font-black text-amber-950 text-sm sm:text-lg">
            Saat mendapat hadiah 🎁 atau bermain bersama teman! 🎉
          </p>
        </div>
      </div>
    )
  },
  {
    page: 5,
    title: "2. Sedih",
    readText: "Dua, Sedih! Saat barang kesayangan hilang atau berpisah dengan teman.",
    renderSlide: () => (
      <div className="bg-gradient-to-b from-sky-200 to-blue-300 p-6 sm:p-8 rounded-2xl border-4 border-sky-400 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl sm:text-5xl">😢</span>
          <h2 className="text-3xl sm:text-4xl font-black text-sky-950">2. SEDIH</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 my-3 text-center">
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-sky-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">🧸</span>
            <p className="font-extrabold text-xs sm:text-sm text-sky-950">Barang Hilang</p>
          </div>
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-sky-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">👋</span>
            <p className="font-extrabold text-xs sm:text-sm text-sky-950">Berpisah Teman</p>
          </div>
        </div>

        <div className="bg-sky-400 p-3 rounded-xl border border-sky-500 text-center text-white">
          <p className="font-black text-xs sm:text-lg">
            Saat barang kesayangan hilang atau berpisah dengan teman. 🧸
          </p>
        </div>
      </div>
    )
  },
  {
    page: 6,
    title: "3. Marah",
    readText: "Tiga, Marah! Saat diganggu teman atau mainanmu dirusak!",
    renderSlide: () => (
      <div className="bg-gradient-to-b from-rose-200 to-red-300 p-6 sm:p-8 rounded-2xl border-4 border-rose-400 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl sm:text-5xl">😡</span>
          <h2 className="text-3xl sm:text-4xl font-black text-rose-950">3. MARAH</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 my-3 text-center">
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-rose-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">👈</span>
            <p className="font-extrabold text-xs sm:text-sm text-rose-950">Diganggu Teman</p>
          </div>
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-rose-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">🚗💥</span>
            <p className="font-extrabold text-xs sm:text-sm text-rose-950">Mainan Dirusak</p>
          </div>
        </div>

        <div className="bg-rose-500 p-3 rounded-xl border border-rose-600 text-center text-white">
          <p className="font-black text-xs sm:text-lg">
            Saat diganggu teman atau mainanmu dirusak! 💥
          </p>
        </div>
      </div>
    )
  },
  {
    page: 7,
    title: "4. Kesal",
    readText: "Empat, Kesal! Saat turun hujan waktu mau main atau pensil patah!",
    renderSlide: () => (
      <div className="bg-gradient-to-b from-orange-200 to-amber-300 p-6 sm:p-8 rounded-2xl border-4 border-orange-400 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl sm:text-5xl">😤</span>
          <h2 className="text-3xl sm:text-4xl font-black text-orange-950">4. KESAL</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 my-3 text-center">
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-orange-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">🌧️</span>
            <p className="font-extrabold text-xs sm:text-sm text-orange-950">Hujan Saat Mau Main</p>
          </div>
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-orange-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">✏️💥</span>
            <p className="font-extrabold text-xs sm:text-sm text-orange-950">Pensil Patah</p>
          </div>
        </div>

        <div className="bg-orange-400 p-3 rounded-xl border border-orange-500 text-center text-orange-950">
          <p className="font-black text-xs sm:text-lg">
            Saat turun hujan waktu mau main atau pensil patah! 🌧️
          </p>
        </div>
      </div>
    )
  },
  {
    page: 8,
    title: "5. Takut",
    readText: "Lima, Takut! Saat mendengar suara petir keras atau mati lampu!",
    renderSlide: () => (
      <div className="bg-gradient-to-b from-purple-900 to-slate-900 text-white p-6 sm:p-8 rounded-2xl border-4 border-purple-500 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl sm:text-5xl">😱</span>
          <h2 className="text-3xl sm:text-4xl font-black text-yellow-300">5. TAKUT</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 my-3 text-center">
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-purple-400 flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">⚡</span>
            <p className="font-extrabold text-xs sm:text-sm text-purple-200">Petir Keras</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-purple-400 flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">💡❌</span>
            <p className="font-extrabold text-xs sm:text-sm text-purple-200">Mati Lampu</p>
          </div>
        </div>

        <div className="bg-purple-600 p-3 rounded-xl border border-purple-400 text-center">
          <p className="font-black text-xs sm:text-lg text-yellow-200">
            Saat mendengar suara petir keras atau mati lampu! ⚡
          </p>
        </div>
      </div>
    )
  },
  {
    page: 9,
    title: "6. Malu",
    readText: "Enam, Malu! Saat lupa membawa PR atau salah menjawab pertanyaan.",
    renderSlide: () => (
      <div className="bg-gradient-to-b from-pink-200 to-rose-300 p-6 sm:p-8 rounded-2xl border-4 border-pink-400 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl sm:text-5xl">😳</span>
          <h2 className="text-3xl sm:text-4xl font-black text-pink-950">6. MALU</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 my-3 text-center">
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-pink-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">🎒🎒</span>
            <p className="font-extrabold text-xs sm:text-sm text-pink-950">Lupa Bawa PR</p>
          </div>
          <div className="bg-white/80 p-4 rounded-2xl border-2 border-pink-400 shadow-sm flex flex-col items-center justify-center">
            <span className="text-5xl mb-2">❌</span>
            <p className="font-extrabold text-xs sm:text-sm text-pink-950">Salah Jawab Soal</p>
          </div>
        </div>

        <div className="bg-pink-400 p-3 rounded-xl border border-pink-500 text-center text-pink-950">
          <p className="font-black text-xs sm:text-lg">
            Saat lupa membawa PR atau salah menjawab pertanyaan. 🎒
          </p>
        </div>
      </div>
    )
  },
  {
    page: 10,
    title: "Tahukah Kamu?",
    readText: "Tahukah Kamu? Kejadian yang SAMA bisa membuat perasaan yang BEDA pada tiap orang lho!",
    renderSlide: () => (
      <div className="bg-gradient-to-r from-yellow-100 via-sky-100 to-indigo-100 p-6 sm:p-10 rounded-2xl border-4 border-amber-300 shadow-xl text-center min-h-[380px] flex flex-col items-center justify-center space-y-6">
        <h2 className="text-3xl sm:text-5xl font-black text-slate-800 flex items-center gap-2">
          Tahukah Kamu? 💡
        </h2>

        <div className="bg-white/90 p-6 rounded-3xl border-2 border-amber-300 shadow-lg max-w-xl">
          <p className="text-lg sm:text-2xl font-black text-slate-800 leading-snug">
            Kejadian yang <span className="text-rose-600 underline">SAMA</span> bisa membuat perasaan yang <span className="text-sky-600 underline">BEDA</span> pada tiap orang lho! ✨
          </p>
        </div>
      </div>
    )
  },
  {
    page: 11,
    title: "Contoh: Lomba Baca Puisi",
    readText: "Di Lomba Puisi: Ada yang SENANG dan BERANI! Ada yang GUGUP dan TAKUT! Dua-duanya WAJAR!",
    renderSlide: () => (
      <div className="bg-gradient-to-b from-teal-100 to-cyan-200 p-6 sm:p-8 rounded-2xl border-4 border-teal-300 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="text-center">
          <span className="bg-teal-500 text-white font-black text-xs px-3 py-1 rounded-full uppercase">Contoh Kejadian</span>
          <h2 className="text-2xl sm:text-3xl font-black text-teal-950 mt-1">🎙️ LOMBA BACA PUISI 🎙️</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 my-2">
          <div className="bg-emerald-100 border-2 border-emerald-400 p-4 rounded-2xl text-center">
            <span className="text-4xl">🙋‍♀️</span>
            <h3 className="font-black text-emerald-900 text-sm sm:text-base mt-1">SENANG & BERANI!</h3>
            <p className="text-xs text-emerald-800 font-medium">Suka tampil di depan umum!</p>
          </div>

          <div className="bg-rose-100 border-2 border-rose-400 p-4 rounded-2xl text-center">
            <span className="text-4xl">😰</span>
            <h3 className="font-black text-rose-900 text-sm sm:text-base mt-1">GUGUP & TAKUT!</h3>
            <p className="text-xs text-rose-800 font-medium">Merasa sedikit cemas.</p>
          </div>
        </div>

        <div className="bg-yellow-300 p-3 rounded-xl border border-yellow-400 text-center font-black text-amber-950 text-sm sm:text-base">
          Dua-duanya sangat WAJAR! 👍✨
        </div>
      </div>
    )
  },
  {
    page: 12,
    title: "Kuis Detektif Perasaan!",
    readText: "Kuis Detektif Perasaan! Apa perasaannya? Coba tebak!",
    renderSlide: () => (
      <div className="bg-gradient-to-r from-amber-100 via-rose-100 to-purple-100 p-6 sm:p-8 rounded-2xl border-4 border-yellow-400 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="text-center">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-800 flex items-center justify-center gap-2">
            <span>🔍</span> Kuis Detektif Perasaan! <span>🔍</span>
          </h2>
          <p className="text-sm font-bold text-slate-600">Apa perasaannya? Coba tebak!</p>
        </div>

        <div className="grid grid-cols-3 gap-3 my-2 text-center">
          <div className="bg-white p-3 rounded-2xl border-2 border-rose-300 shadow-sm">
            <span className="text-4xl">🍦💧</span>
            <p className="font-extrabold text-xs text-slate-800 mt-2">Es Krim Meleleh</p>
            <span className="inline-block bg-rose-100 text-rose-800 font-black text-xs px-2 py-0.5 rounded mt-1">???</span>
          </div>

          <div className="bg-white p-3 rounded-2xl border-2 border-emerald-300 shadow-sm">
            <span className="text-4xl">💯⭐</span>
            <p className="font-extrabold text-xs text-slate-800 mt-2">Dapat Nilai 100</p>
            <span className="inline-block bg-emerald-100 text-emerald-800 font-black text-xs px-2 py-0.5 rounded mt-1">???</span>
          </div>

          <div className="bg-white p-3 rounded-2xl border-2 border-purple-300 shadow-sm">
            <span className="text-4xl">🪿🏃</span>
            <p className="font-extrabold text-xs text-slate-800 mt-2">Dikejar Angsa</p>
            <span className="inline-block bg-purple-100 text-purple-800 font-black text-xs px-2 py-0.5 rounded mt-1">???</span>
          </div>
        </div>

        <div className="bg-amber-400 p-2.5 rounded-xl border border-amber-500 text-center font-extrabold text-amber-950 text-xs sm:text-sm">
          💡 Mainkan game kuis penuh di Tab "Kuis Game"! 🎮
        </div>
      </div>
    )
  },
  {
    page: 13,
    title: "Ayo Bercerita!",
    readText: "Ayo Bercerita! Aku merasa blank karena blank. Siapa yang mau bercerita ke Bu Guru?",
    renderSlide: () => (
      <div className="bg-gradient-to-br from-amber-50 to-orange-100 p-6 sm:p-8 rounded-2xl border-4 border-amber-300 shadow-xl min-h-[380px] flex flex-col justify-between">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-amber-950 flex items-center justify-center gap-2">
            🗣️ Ayo Bercerita! 🗣️
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl border-4 border-amber-300 shadow-md text-center max-w-lg mx-auto w-full my-3">
          <p className="text-xl sm:text-3xl font-black text-slate-800 leading-relaxed">
            "Aku merasa <span className="underline text-amber-600">________</span> <br />
            karena <span className="underline text-amber-600">________</span>."
          </p>
        </div>

        <div className="bg-amber-300 p-3 rounded-2xl border border-amber-400 text-center font-black text-amber-950 text-sm sm:text-base">
          Siapa yang mau bercerita ke Bu Guru Risa? 🙋‍♂️🙋‍♀️
        </div>
      </div>
    )
  },
  {
    page: 14,
    title: "Kesimpulan Emas!",
    readText: "Kesimpulan Emas! SEMUA perasaan itu BOLEH dirasakan. Yang penting, ungkapkan dengan baik! Hore!",
    renderSlide: () => (
      <div className="bg-gradient-to-br from-yellow-200 via-rose-200 to-sky-200 p-6 sm:p-10 rounded-2xl border-4 border-yellow-400 shadow-xl text-center min-h-[380px] flex flex-col items-center justify-center space-y-5 relative overflow-hidden">
        <div className="text-5xl animate-bounce">⭐</div>

        <h2 className="text-3xl sm:text-5xl font-black text-amber-950 tracking-tight">
          Kesimpulan Emas! 🌟
        </h2>

        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl border-4 border-yellow-400 shadow-xl max-w-xl">
          <p className="text-lg sm:text-2xl font-black text-slate-800 leading-relaxed">
            <span className="text-rose-600 font-extrabold underline">SEMUA</span> perasaan itu <span className="text-emerald-600 font-extrabold underline">BOLEH</span> dirasakan. <br />
            Yang penting, <span className="text-sky-600">ungkapkan dengan baik!</span> Hore! 🎉🌈
          </p>
        </div>
      </div>
    )
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('slide'); // 'slide' | 'video' | 'quiz' | 'feeling'
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTtsLoading, setIsTtsLoading] = useState(false);
  const [speakingTextKey, setSpeakingTextKey] = useState(null); // identifier for active text
  const currentAudioRef = useRef(null);
  const audioCacheRef = useRef({}); // Cache generated audio URLs: { [textKey]: audioBlobUrl }
  const [stars, setStars] = useState(10);

  // Slide View Mode
  const [slideViewMode, setSlideViewMode] = useState('deck'); // 'deck' | 'pdf'
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Pure Fullscreen Frame Mode: null | 'slide' | 'video' | 'quiz' | 'feeling'
  const [fullscreenMode, setFullscreenMode] = useState(null);

  const enterFullscreen = (mode) => {
    setFullscreenMode(mode);
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch (_) {}
  };

  const exitFullscreen = () => {
    setFullscreenMode(null);
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch (_) {}
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setFullscreenMode(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        exitFullscreen();
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Refleksi Perasaan state
  const [todayFeeling, setTodayFeeling] = useState(null);
  const [feelingNote, setFeelingNote] = useState('');
  const [feelingSaved, setFeelingSaved] = useState(false);

  const triggerConfetti = (intense = false) => {
    if (intense) {
      const end = Date.now() + 3.5 * 1000;
      const colors = ['#f59e0b', '#ec4899', '#3b82f6', '#10b981', '#8b5cf6', '#eab308', '#ef4444'];
      (function frame() {
        confetti({
          particleCount: 6,
          angle: 60,
          spread: 60,
          origin: { x: 0 },
          colors: colors
        });
        confetti({
          particleCount: 6,
          angle: 120,
          spread: 60,
          origin: { x: 1 },
          colors: colors
        });
        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      }());
    } else {
      // Fireworks Explosion Confetti (2 Cannon Bursts + Center Shower)
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#ec4899', '#10b981', '#3b82f6', '#8b5cf6', '#eab308'],
        startVelocity: 45
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0.1, y: 0.65 },
          colors: ['#ec4899', '#f59e0b', '#10b981']
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 0.9, y: 0.65 },
          colors: ['#3b82f6', '#8b5cf6', '#eab308']
        });
      }, 150);
    }
  };

  const stopCurrentAudio = () => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsTtsLoading(false);
    setSpeakingTextKey(null);
  };

  const speakText = async (text, textKey, forceRegenerate = false) => {
    const key = textKey || text;

    // If currently speaking this exact audio, clicking again pauses it
    if (isSpeaking && speakingTextKey === key && !forceRegenerate) {
      stopCurrentAudio();
      return;
    }

    // Stop any other active playing audio
    stopCurrentAudio();
    setSpeakingTextKey(key);

    // 1. Check if we already have the generated Natural Audio in memory cache
    if (!forceRegenerate && audioCacheRef.current[key]) {
      const cachedUrl = audioCacheRef.current[key];
      const audio = new Audio(cachedUrl);
      currentAudioRef.current = audio;

      audio.onplay = () => {
        setIsSpeaking(true);
        setIsTtsLoading(false);
      };

      audio.onended = () => {
        setIsSpeaking(false);
        currentAudioRef.current = null;
        setSpeakingTextKey(null);
      };

      audio.onerror = () => {
        setIsSpeaking(false);
        setIsTtsLoading(false);
        currentAudioRef.current = null;
        setSpeakingTextKey(null);
      };

      try {
        await audio.play();
        return;
      } catch (e) {
        console.warn("Cached audio playback error, regenerating...", e);
      }
    }

    // 2. Generate Fresh Natural Voice via Gemini 2.5 TTS
    setIsTtsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("VITE_GEMINI_API_KEY not configured");
      }
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`;

      const systemPrompt = "Bicaralah dalam Bahasa Indonesia dengan nada suara Bu Guru SD yang sangat ramah, hangat, penuh kasih sayang, bersemangat, dan jelas untuk siswa kelas 2 SD.";
      const userPrompt = `Bacakan teks ini dengan sangat alami dan ceria: "${text}"`;

      const payload = {
        contents: [{
          parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }]
        }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Sulafat" }
            }
          }
        }
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`TTS API Response Error: ${response.status}`);
      }

      const result = await response.json();
      const candidate = result?.candidates?.[0];
      const part = candidate?.content?.parts?.[0];
      const audioBase64 = part?.inlineData?.data;
      const mimeType = part?.inlineData?.mimeType || "";

      if (audioBase64) {
        let sampleRate = 24000;
        const rateMatch = mimeType.match(/rate=(\d+)/);
        if (rateMatch && rateMatch[1]) {
          sampleRate = parseInt(rateMatch[1], 10);
        }

        const pcmBuffer = base64ToArrayBuffer(audioBase64);
        const pcm16 = new Int16Array(pcmBuffer);
        const wavBlob = pcmToWav(pcm16, sampleRate);
        const audioUrl = URL.createObjectURL(wavBlob);

        // Store in memory cache for instant replay
        audioCacheRef.current[key] = audioUrl;

        const audio = new Audio(audioUrl);
        currentAudioRef.current = audio;

        audio.onplay = () => {
          setIsTtsLoading(false);
          setIsSpeaking(true);
        };

        audio.onended = () => {
          setIsSpeaking(false);
          currentAudioRef.current = null;
          setSpeakingTextKey(null);
        };

        audio.onerror = () => {
          setIsSpeaking(false);
          setIsTtsLoading(false);
          currentAudioRef.current = null;
          setSpeakingTextKey(null);
        };

        await audio.play();
      } else {
        throw new Error("Missing audio payload from Gemini API");
      }
    } catch (err) {
      console.warn("Gemini TTS Error, falling back to Web Speech API:", err);
      setIsTtsLoading(false);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'id-ID';
        utterance.rate = 0.88;
        utterance.pitch = 1.1;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => {
          setIsSpeaking(false);
          setSpeakingTextKey(null);
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
          setSpeakingTextKey(null);
        };

        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const handleTabChange = (tabId) => {
    playAudioFeedback('pop', soundEnabled);
    stopCurrentAudio();
    setActiveTab(tabId);
  };

  const handleSelectOption = (index) => {
    if (isAnswered) return;
    const currentQ = QUIZ_QUESTIONS[currentQuestionIndex];
    const isCorrect = currentQ.options[index].isCorrect;

    setSelectedOption(index);
    setIsAnswered(true);

    if (isCorrect) {
      playAudioFeedback('correct', soundEnabled);
      setScore((prev) => prev + 1);
      setStars((prev) => prev + 10);
      triggerConfetti(false);
    } else {
      playAudioFeedback('wrong', soundEnabled);
    }
  };

  const handleNextQuestion = () => {
    playAudioFeedback('pop', soundEnabled);
    if (currentQuestionIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizCompleted(true);
      playAudioFeedback('correct', soundEnabled);
      triggerConfetti(true);
    }
  };

  const handleRestartQuiz = () => {
    playAudioFeedback('pop', soundEnabled);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizCompleted(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-amber-50 to-orange-100 text-slate-800 font-sans pb-12 select-none">

      {/* HEADER BAR */}
      <header className="bg-white/90 backdrop-blur-md border-b-4 border-yellow-300 shadow-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-yellow-400 to-amber-300 flex items-center justify-center shadow-md">
              <span className="text-2xl" role="img" aria-label="Guru">👩‍🏫</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  Kelas 2 SD
                </span>
                <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                  Pendidikan Karakter & Emosi
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-black text-slate-800 leading-snug font-heading">
                Petualangan Mengenal Perasaan <span className="text-amber-600 font-extrabold block sm:inline">bersama Bu Guru Risa</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="flex items-center gap-1.5 bg-amber-100 border-2 border-amber-300 px-3 py-1.5 rounded-full shadow-inner">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400 animate-pulse" />
              <span className="font-extrabold text-amber-800 text-sm">{stars} Bintang</span>
            </div>

            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2.5 rounded-full border-2 transition-all ${
                soundEnabled
                  ? 'bg-emerald-100 border-emerald-400 text-emerald-700 hover:bg-emerald-200'
                  : 'bg-slate-100 border-slate-300 text-slate-500 hover:bg-slate-200'
              }`}
              title={soundEnabled ? "Matikan Suara Efek" : "Aktifkan Suara Efek"}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* NAVBAR TABS */}
      <div className="max-w-4xl mx-auto px-4 mt-6">
        <nav className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-white p-2.5 rounded-3xl shadow-lg border-2 border-amber-200">

          <button
            onClick={() => handleTabChange('slide')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-3 rounded-2xl font-black text-sm sm:text-base transition-all font-heading ${
              activeTab === 'slide'
                ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-amber-950 shadow-md border-2 border-yellow-500 ring-2 ring-yellow-200'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-700'
            }`}
          >
            <span className="text-2xl">📖</span>
            <span>Slide Belajar</span>
          </button>

          <button
            onClick={() => handleTabChange('video')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-3 rounded-2xl font-black text-sm sm:text-base transition-all font-heading ${
              activeTab === 'video'
                ? 'bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-md border-2 border-sky-600 ring-2 ring-sky-200'
                : 'text-slate-600 hover:bg-sky-50 hover:text-sky-700'
            }`}
          >
            <span className="text-2xl">📺</span>
            <span>Tonton Video</span>
          </button>

          <button
            onClick={() => handleTabChange('quiz')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-3 rounded-2xl font-black text-sm sm:text-base transition-all font-heading ${
              activeTab === 'quiz'
                ? 'bg-gradient-to-r from-rose-400 to-pink-500 text-white shadow-md border-2 border-rose-600 ring-2 ring-pink-200'
                : 'text-slate-600 hover:bg-pink-50 hover:text-pink-700'
            }`}
          >
            <span className="text-2xl">🎮</span>
            <span>Kuis Game</span>
          </button>

          <button
            onClick={() => handleTabChange('feeling')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-3 rounded-2xl font-black text-sm sm:text-base transition-all font-heading ${
              activeTab === 'feeling'
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-md border-2 border-emerald-600 ring-2 ring-emerald-200'
                : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
            }`}
          >
            <span className="text-2xl">🌟</span>
            <span>Perasaanku</span>
          </button>

        </nav>
      </div>

      {/* MAIN VIEW */}
      <main className="max-w-5xl mx-auto px-4 mt-6">

        {/* TAB 1: SLIDE BELAJAR */}
        {activeTab === 'slide' && (
          <div className="space-y-6">

            <div className="bg-gradient-to-r from-yellow-100 via-amber-100 to-orange-100 rounded-3xl p-5 border-2 border-yellow-300 shadow-sm flex flex-col md:flex-row items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-yellow-400 border-4 border-white shadow-md flex items-center justify-center text-3xl shrink-0">
                👩‍🏫
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-xl font-black text-slate-800 font-heading">
                  Materi Slide Belajar (14 Slide Asli PPT)
                </h2>
                <p className="text-slate-700 font-medium text-xs sm:text-sm mt-1">
                  Pilih mode <strong>Slide Digital Interaktif</strong> agar tampil jernih tanpa perlu unduh file, atau switch ke <strong>File PDF Direct</strong> jika di-host di server!
                </p>
              </div>

              <div className="flex items-center gap-2 bg-white/80 p-1.5 rounded-2xl border border-yellow-300 shadow-inner shrink-0">
                <button
                  onClick={() => {
                    playAudioFeedback('pop', soundEnabled);
                    setSlideViewMode('deck');
                  }}
                  className={`px-3 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all ${
                    slideViewMode === 'deck'
                      ? 'bg-amber-500 text-amber-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  🖼️ Slide Interaktif
                </button>
                <button
                  onClick={() => {
                    playAudioFeedback('pop', soundEnabled);
                    setSlideViewMode('pdf');
                  }}
                  className={`px-3 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all ${
                    slideViewMode === 'pdf'
                      ? 'bg-amber-500 text-amber-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  📄 File PDF Direct
                </button>
                <a
                  href="/slide-perasaan.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playAudioFeedback('pop', soundEnabled)}
                  className="px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition-all flex items-center gap-1.5 active:scale-95"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Buka Tab Full PDF</span>
                </a>
              </div>
            </div>

            {/* WHITEBOARD CONTAINER */}
            <div className="relative bg-amber-900/90 rounded-3xl p-3 sm:p-5 shadow-2xl border-8 border-amber-800 transition-all">

              <div className="bg-slate-800 text-white px-4 py-3 rounded-t-2xl flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-700">
                <div className="flex items-center gap-2 font-bold text-sm text-yellow-300">
                  <BookOpen className="w-5 h-5 text-yellow-400" />
                  <span>
                    {slideViewMode === 'deck'
                      ? `Slide ${currentSlideIndex + 1} / ${SLIDE_DECK_DATA.length}: ${SLIDE_DECK_DATA[currentSlideIndex].title}`
                      : 'Dokumen PDF Presentation (/slide-perasaan.pdf)'}
                  </span>
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  {slideViewMode === 'deck' && (
                    <div className="flex items-center gap-1.5">
                      {/* Main Play / Pause / Replay Button */}
                      <button
                        onClick={() => speakText(
                          SLIDE_DECK_DATA[currentSlideIndex].readText,
                          `slide-${SLIDE_DECK_DATA[currentSlideIndex].page}`
                        )}
                        disabled={isTtsLoading}
                        className="flex items-center gap-1.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-black px-3 py-1.5 rounded-xl transition-all shadow-sm disabled:opacity-80 active:scale-95"
                      >
                        {isTtsLoading && speakingTextKey === `slide-${SLIDE_DECK_DATA[currentSlideIndex].page}` ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                        <span>
                          {isTtsLoading && speakingTextKey === `slide-${SLIDE_DECK_DATA[currentSlideIndex].page}`
                            ? 'Menyiapkan...'
                            : isSpeaking && speakingTextKey === `slide-${SLIDE_DECK_DATA[currentSlideIndex].page}`
                            ? 'Jeda Suara'
                            : audioCacheRef.current[`slide-${SLIDE_DECK_DATA[currentSlideIndex].page}`]
                            ? 'Putar Ulang Suara 🔁'
                            : 'Suara Bu Guru (Natural)'}
                        </span>
                      </button>

                      {/* Regenerate Fresh TTS Audio Button (appears once generated) */}
                      {audioCacheRef.current[`slide-${SLIDE_DECK_DATA[currentSlideIndex].page}`] && (
                        <button
                          onClick={() => speakText(
                            SLIDE_DECK_DATA[currentSlideIndex].readText,
                            `slide-${SLIDE_DECK_DATA[currentSlideIndex].page}`,
                            true
                          )}
                          disabled={isTtsLoading}
                          title="Generate Ulang Suara AI Gemini"
                          className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-2.5 py-1.5 rounded-xl transition-all active:scale-95 border border-white/30"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Buat Ulang</span>
                        </button>
                      )}
                    </div>
                  )}

                  <button
                    onClick={() => enterFullscreen('slide')}
                    className="flex items-center gap-1.5 bg-yellow-500 hover:bg-yellow-400 text-amber-950 text-xs font-extrabold px-3 py-1.5 rounded-xl transition-all shadow-sm active:scale-95"
                  >
                    <Maximize2 className="w-4 h-4" />
                    <span>Layar Penuh</span>
                  </button>
                </div>
              </div>

              {/* SLIDE CONTENT AREA */}
              <div className="bg-white rounded-b-2xl overflow-hidden relative shadow-inner p-4 sm:p-6 min-h-[460px] flex flex-col justify-between">
                {slideViewMode === 'deck' ? (
                  <>
                    {SLIDE_DECK_DATA[currentSlideIndex].renderSlide()}

                    <div className="flex items-center justify-between gap-2 pt-4 border-t border-slate-100 mt-4">
                      <button
                        disabled={currentSlideIndex === 0}
                        onClick={() => {
                          playAudioFeedback('pop', soundEnabled);
                          setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
                        }}
                        className={`px-4 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1 transition-all ${
                          currentSlideIndex === 0
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-amber-400 hover:bg-amber-500 text-amber-950 shadow-md active:scale-95'
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Sebelumnya</span>
                      </button>

                      <div className="hidden sm:flex items-center gap-1 overflow-x-auto max-w-md px-2">
                        {SLIDE_DECK_DATA.map((slide, idx) => (
                          <button
                            key={slide.page}
                            onClick={() => {
                              playAudioFeedback('pop', soundEnabled);
                              setCurrentSlideIndex(idx);
                            }}
                            className={`w-7 h-7 rounded-lg font-black text-xs transition-all ${
                              currentSlideIndex === idx
                                ? 'bg-amber-500 text-amber-950 scale-110 shadow-md border-2 border-amber-600'
                                : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                            }`}
                          >
                            {slide.page}
                          </button>
                        ))}
                      </div>

                      <button
                        disabled={currentSlideIndex === SLIDE_DECK_DATA.length - 1}
                        onClick={() => {
                          playAudioFeedback('pop', soundEnabled);
                          setCurrentSlideIndex((prev) => Math.min(SLIDE_DECK_DATA.length - 1, prev + 1));
                        }}
                        className={`px-4 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1 transition-all ${
                          currentSlideIndex === SLIDE_DECK_DATA.length - 1
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-amber-400 hover:bg-amber-500 text-amber-950 shadow-md active:scale-95'
                        }`}
                      >
                        <span>Berikutnya</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div>
                    <iframe
                      src="/slide-perasaan.pdf#toolbar=1"
                      className="w-full rounded-b-2xl border-4 border-yellow-400 shadow-lg h-[520px]"
                      title="PPT Mengenal Perasaan"
                    />

                    <div className="p-3 bg-amber-50 text-amber-900 text-xs text-center border-t border-amber-200 flex flex-wrap items-center justify-between gap-2 mt-2 rounded-xl">
                      <span className="font-medium">
                        💡 Membaca file langsung dari <code className="bg-amber-200 px-1 py-0.5 rounded">public/slide-perasaan.pdf</code>.
                      </span>
                      <div className="flex items-center gap-2 ml-auto shrink-0">
                        <a
                          href="/slide-perasaan.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1 bg-sky-100 hover:bg-sky-200 px-3 py-1 rounded-lg shadow-sm"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Buka Full di Tab Baru
                        </a>
                        <a
                          href="/slide-perasaan.pdf"
                          download="Slide-Perasaan-Bu-Guru-Risa.pdf"
                          className="font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 bg-amber-200 hover:bg-amber-300 px-3 py-1 rounded-lg shadow-sm"
                        >
                          <Download className="w-3.5 h-3.5" /> Unduh PDF
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: TONTON VIDEO */}
        {activeTab === 'video' && (
          <div className="space-y-6">

            <div className="bg-gradient-to-r from-sky-400 to-blue-600 text-white p-6 rounded-3xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shrink-0">
                  🎬
                </div>
                <div>
                  <span className="bg-sky-200 text-sky-950 text-xs font-black px-2.5 py-0.5 rounded-full">
                    Bioskop Kelas Bu Guru Risa
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black mt-1 font-heading">
                    Nonton Bareng Bu Guru Risa 🎬
                  </h2>
                  <p className="text-sky-100 text-xs sm:text-sm font-bold">
                    Simak video animasi mengenal perasaan dengan seksama ya!
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl p-3 sm:p-6 border-8 border-sky-300 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 text-white border-b border-slate-700/60 mb-3">
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-sky-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                  <span>Video Pembelajaran: Mengenal Emosi Sehari-hari</span>
                </div>
                <button
                  onClick={() => enterFullscreen('video')}
                  className="flex items-center gap-1.5 bg-sky-500 hover:bg-sky-400 text-sky-950 text-xs font-extrabold px-3 py-1.5 rounded-xl transition-all shadow-sm active:scale-95 ml-auto"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Layar Penuh</span>
                </button>
              </div>

              <div className="aspect-video w-full bg-black rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/000-X_tY6Jo?rel=0&modestbranding=1"
                  title="Video Pembelajaran Mengenal Emosi Bu Guru Risa"
                  className="w-full h-full rounded-2xl border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-slate-300 text-xs px-2">
                <div className="text-slate-400">
                  🎬 Sumber: <code className="bg-slate-800 text-sky-300 px-2 py-0.5 rounded">Video Bu Guru Risa</code>
                </div>
                <span className="text-slate-500 text-[11px]">Klik "Layar Penuh" untuk mode nonton bioskop fokus</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border-2 border-sky-200 shadow-md">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-4 font-heading">
                <MessageCircle className="w-5 h-5 text-sky-500" />
                <span>Pertanyaan Diskusi Setelah Nonton Video:</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sky-500 text-white font-black flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-sky-900 text-sm font-heading">Bagaimana ekspresi wajah orang yang sedang senang?</h4>
                    <p className="text-xs text-sky-800 mt-1 font-bold">Senyum lebar, mata berbinar-binar, dan wajah tampak ceria!</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white font-black flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900 text-sm font-heading">Apa yang harus kita lakukan jika teman kita merasa sedih?</h4>
                    <p className="text-xs text-amber-800 mt-1 font-bold">Menghiburnya, mengajak bermain, dan mendengarkan ceritanya.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: KUIS GAME */}
        {activeTab === 'quiz' && (
          <div className="space-y-6">

            {!quizCompleted ? (
              <div className="bg-white rounded-3xl p-5 sm:p-8 border-4 border-rose-300 shadow-xl relative">

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b-2 border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">🎮</span>
                    <div>
                      <h2 className="text-lg font-black font-heading text-slate-800">
                        Kuis Tebak Perasaan
                      </h2>
                      <p className="text-xs font-bold text-slate-500">
                        Soal {currentQuestionIndex + 1} dari {QUIZ_QUESTIONS.length}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="w-full sm:w-48 bg-slate-100 rounded-full h-4 p-0.5 border border-slate-200">
                      <div
                        className="bg-gradient-to-r from-rose-400 to-pink-500 h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`
                        }}
                      />
                    </div>
                    <button
                      onClick={() => enterFullscreen('quiz')}
                      className="flex items-center gap-1.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-xl transition-all shadow-sm active:scale-95 shrink-0"
                    >
                      <Maximize2 className="w-4 h-4" />
                      <span>Layar Penuh</span>
                    </button>
                  </div>
                </div>

                <div className="my-6">
                  <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-5 rounded-2xl border-2 border-rose-200 shadow-inner relative">
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      {/* Play / Replay Question Audio */}
                      <button
                        onClick={() => speakText(
                          QUIZ_QUESTIONS[currentQuestionIndex].question,
                          `quiz-q-${currentQuestionIndex + 1}`
                        )}
                        disabled={isTtsLoading}
                        className="p-2.5 bg-white rounded-xl shadow-sm text-rose-600 hover:bg-rose-100 border border-rose-200 flex items-center justify-center disabled:opacity-80 active:scale-95"
                        title={
                          audioCacheRef.current[`quiz-q-${currentQuestionIndex + 1}`]
                            ? "Putar Ulang Soal 🔁"
                            : "Dengarkan Soal (Suara Natural)"
                        }
                      >
                        {isTtsLoading && speakingTextKey === `quiz-q-${currentQuestionIndex + 1}` ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <Volume2 className="w-5 h-5" />
                        )}
                      </button>

                      {/* Regenerate Question Audio Button (shows when cached) */}
                      {audioCacheRef.current[`quiz-q-${currentQuestionIndex + 1}`] && (
                        <button
                          onClick={() => speakText(
                            QUIZ_QUESTIONS[currentQuestionIndex].question,
                            `quiz-q-${currentQuestionIndex + 1}`,
                            true
                          )}
                          disabled={isTtsLoading}
                          title="Generate Ulang Suara Soal AI Gemini"
                          className="p-2.5 bg-white rounded-xl shadow-sm text-slate-500 hover:bg-slate-100 border border-slate-200 flex items-center justify-center disabled:opacity-80 active:scale-95"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <span className="inline-block bg-rose-500 text-white font-extrabold text-xs px-3 py-1 rounded-full mb-3">
                      Pertanyaan #{currentQuestionIndex + 1}
                    </span>
                    <h3 className="text-base sm:text-xl font-bold text-slate-800 leading-relaxed pr-24 font-heading">
                      "{QUIZ_QUESTIONS[currentQuestionIndex].question}"
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-6">
                  {QUIZ_QUESTIONS[currentQuestionIndex].options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = option.isCorrect;

                    let btnStyle = 'bg-white border-2 border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-800';

                    if (isAnswered) {
                      if (isCorrect) {
                        btnStyle = 'bg-emerald-500 text-white border-2 border-emerald-600 shadow-lg scale-102';
                      } else if (isSelected && !isCorrect) {
                        btnStyle = 'bg-rose-500 text-white border-2 border-rose-600 shadow-sm';
                      } else {
                        btnStyle = 'bg-slate-50 opacity-50 border-2 border-slate-200 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`p-5 rounded-2xl font-black text-lg sm:text-xl flex flex-col items-center justify-center gap-2 transition-all transform active:scale-95 font-heading ${btnStyle}`}
                      >
                        <span className="text-4xl sm:text-5xl">{option.emoji}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full font-bold">
                            [{['A', 'B', 'C'][idx]}]
                          </span>
                          <span>{option.text}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="space-y-4 my-6">
                    {/* Cool Congratulation Explosion Banner when answer is correct */}
                    {QUIZ_QUESTIONS[currentQuestionIndex].options[selectedOption]?.isCorrect && (
                      <div className="bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 p-4 rounded-3xl shadow-xl border-4 border-white text-center text-slate-900 animate-victory-burst relative overflow-hidden">
                        <span className="absolute -top-1 left-4 text-3xl animate-sparkle">✨</span>
                        <span className="absolute -bottom-1 right-4 text-3xl animate-sparkle">🎆</span>
                        <div className="text-3xl sm:text-4xl mb-1">🎉 🥳 🌟</div>
                        <h3 className="text-2xl sm:text-3xl font-black font-heading text-emerald-950 uppercase tracking-wide drop-shadow-sm">
                          Horeee! Jawabanmu Benar Sekali!
                        </h3>
                        <p className="text-sm sm:text-base font-black text-amber-950 mt-0.5">
                          "Yeeaaay! Kamu hebat seperti detektif cilik!" 🎈💖
                        </p>
                      </div>
                    )}

                    <div className={`p-5 rounded-2xl border-2 ${
                      QUIZ_QUESTIONS[currentQuestionIndex].options[selectedOption]?.isCorrect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                    }`}>
                      <div className="flex items-center gap-3 mb-2">
                        {QUIZ_QUESTIONS[currentQuestionIndex].options[selectedOption]?.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                            <h4 className="text-lg font-black text-emerald-800 font-heading">
                              Penjelasan Bu Guru Risa:
                            </h4>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-7 h-7 text-rose-600 shrink-0" />
                            <h4 className="text-lg font-black text-rose-800 font-heading">
                              Tetap Semangat! Belum Tepat 😊
                            </h4>
                          </>
                        )}
                      </div>
                      <p className="text-sm sm:text-base font-bold leading-relaxed pl-10">
                        {QUIZ_QUESTIONS[currentQuestionIndex].explanation}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex justify-end pt-4 border-t-2 border-slate-100">
                  {isAnswered && (
                    <button
                      onClick={handleNextQuestion}
                      className="bg-gradient-to-r from-rose-500 to-pink-600 text-white font-extrabold px-6 py-3 rounded-2xl shadow-lg text-base flex items-center gap-2 transform hover:scale-105 transition-all active:scale-95"
                    >
                      <span>
                        {currentQuestionIndex + 1 < QUIZ_QUESTIONS.length
                          ? 'Soal Berikutnya'
                          : 'Lihat Hasil Akhir Kuis'}
                      </span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>

              </div>
            ) : (
              <div className="bg-white rounded-3xl p-6 sm:p-10 border-4 border-yellow-300 shadow-2xl text-center space-y-6 relative">
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => enterFullscreen('quiz')}
                    className="flex items-center gap-1.5 bg-yellow-500 hover:bg-yellow-400 text-amber-950 text-xs font-extrabold px-3 py-1.5 rounded-xl transition-all shadow-sm active:scale-95"
                  >
                    <Maximize2 className="w-4 h-4" />
                    <span>Layar Penuh</span>
                  </button>
                </div>
                <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto text-6xl shadow-inner border-4 border-yellow-300 animate-bounce">
                  🏆
                </div>

                <div>
                  <span className="bg-yellow-400 text-amber-950 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                    Selesai! Petualangan Hebat!
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mt-2 font-heading">
                    Hore! Kamu Menyelesaikan Kuis!
                  </h2>
                  <p className="text-slate-600 font-bold text-sm sm:text-base mt-1">
                    Bu Guru Risa sangat bangga padamu karena sudah belajar mengenal perasaan dengan baik.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-amber-50 via-yellow-100 to-orange-50 p-6 rounded-2xl border-2 border-amber-300 max-w-md mx-auto">
                  <div className="text-slate-600 font-bold text-sm">Skor Akhir Kamu:</div>
                  <div className="text-5xl font-black text-amber-700 my-2 font-heading">
                    {score} <span className="text-2xl text-slate-500 font-semibold">/ {QUIZ_QUESTIONS.length}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-7 h-7 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <div className="flex justify-center pt-4">
                  <button
                    onClick={handleRestartQuiz}
                    className="bg-gradient-to-r from-amber-500 to-yellow-500 text-amber-950 font-black px-8 py-4 rounded-2xl shadow-xl text-lg flex items-center gap-3 transform hover:scale-105 transition-all active:scale-95"
                  >
                    <RotateCcw className="w-6 h-6" />
                    <span>Mainkan Kuis Lagi</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 4: REFLEKSI PERASAANKU */}
        {activeTab === 'feeling' && (
          <div className="space-y-6">

            <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-emerald-300 shadow-xl space-y-6 relative">

              <div className="flex items-center justify-between pb-2 border-b border-emerald-200">
                <span className="bg-emerald-100 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-full">
                  Refleksi Diri Hari Ini
                </span>
                <button
                  onClick={() => enterFullscreen('feeling')}
                  className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-xl transition-all shadow-sm active:scale-95 ml-auto"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Layar Penuh</span>
                </button>
              </div>

              <div className="text-center max-w-xl mx-auto space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black font-heading text-slate-800">
                  Bagaimana Perasaanmu Hari Ini? 🌟
                </h2>
                <p className="text-sm font-bold text-slate-600">
                  Pilih gambar emoji yang menggambarkan hatimu, lalu tuliskan alasannya ya!
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {[
                  { id: 'senang', label: 'Senang', emoji: '😊', color: 'bg-yellow-100 border-yellow-400 text-yellow-900' },
                  { id: 'sedih', label: 'Sedih', emoji: '😢', color: 'bg-sky-100 border-sky-400 text-sky-900' },
                  { id: 'marah', label: 'Marah', emoji: '😡', color: 'bg-rose-100 border-rose-400 text-rose-900' },
                  { id: 'takut', label: 'Takut', emoji: '😱', color: 'bg-purple-100 border-purple-400 text-purple-900' },
                  { id: 'malu', label: 'Malu', emoji: '😳', color: 'bg-pink-100 border-pink-400 text-pink-900' },
                  { id: 'kesal', label: 'Kesal', emoji: '😤', color: 'bg-orange-100 border-orange-400 text-orange-900' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      playAudioFeedback('pop', soundEnabled);
                      setTodayFeeling(item);
                      setFeelingSaved(false);
                    }}
                    className={`p-4 rounded-2xl border-4 font-black flex flex-col items-center gap-2 transition-all transform ${
                      todayFeeling?.id === item.id
                        ? `${item.color} scale-105 shadow-md ring-4 ring-emerald-300`
                        : 'bg-slate-50 border-slate-200 hover:border-emerald-300 text-slate-700'
                    }`}
                  >
                    <span className="text-4xl">{item.emoji}</span>
                    <span className="text-sm font-heading">{item.label}</span>
                  </button>
                ))}
              </div>

              {todayFeeling && (
                <div className="bg-emerald-50 p-5 rounded-2xl border-2 border-emerald-300 space-y-4">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm sm:text-base">
                    <span>Aku merasa <strong className="underline text-emerald-700">{todayFeeling.label} {todayFeeling.emoji}</strong> karena...</span>
                  </div>

                  <textarea
                    value={feelingNote}
                    onChange={(e) => setFeelingNote(e.target.value)}
                    placeholder="Contoh: Hari ini aku senang sekali karena bisa membaca buku cerita bersama Budi dan Siti di perpustakaan..."
                    rows={3}
                    className="w-full p-4 rounded-xl border-2 border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-800 text-sm font-bold"
                  />

                  <div className="flex justify-end">
                    <button
                      onClick={() => {
                        playAudioFeedback('correct', soundEnabled);
                        setFeelingSaved(true);
                        setStars((prev) => prev + 15);
                      }}
                      disabled={feelingSaved}
                      className={`px-6 py-3 rounded-xl font-extrabold text-sm flex items-center gap-2 transition-all shadow-md ${
                        feelingSaved
                          ? 'bg-emerald-600 text-white cursor-default'
                          : 'bg-emerald-500 hover:bg-emerald-600 text-white transform hover:scale-105'
                      }`}
                    >
                      {feelingSaved ? (
                        <>
                          <CheckCircle2 className="w-5 h-5" />
                          <span>Tersimpan! (+15 Bintang 🌟)</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Kirim Cerita ke Bu Guru</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

      </main>

      {/* PURE FULLSCREEN OVERLAY (F11 / THEATER MODE) */}
      {fullscreenMode && (
        <div className="fixed inset-0 z-[9999] bg-black text-white flex flex-col justify-between overflow-hidden select-none">

          {/* FLOATING TOP BAR */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shrink-0 z-10">
            <div className="flex items-center gap-3">
              <span className="text-xl">
                {fullscreenMode === 'slide' ? '📖' : fullscreenMode === 'video' ? '🎬' : fullscreenMode === 'quiz' ? '🎮' : '🌟'}
              </span>
              <span className="font-extrabold text-sm sm:text-base text-yellow-300 font-heading">
                {fullscreenMode === 'slide'
                  ? (slideViewMode === 'deck'
                      ? `Slide ${currentSlideIndex + 1}/${SLIDE_DECK_DATA.length}: ${SLIDE_DECK_DATA[currentSlideIndex].title}`
                      : 'File PDF Presentation')
                  : fullscreenMode === 'video'
                  ? 'Bioskop Bu Guru Risa (Video Pembelajaran)'
                  : fullscreenMode === 'quiz'
                  ? `Kuis Game Tebak Perasaan (Soal ${currentQuestionIndex + 1}/${QUIZ_QUESTIONS.length})`
                  : 'Refleksi Perasaanku Hari Ini'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {fullscreenMode === 'slide' && slideViewMode === 'deck' && (
                <button
                  onClick={() => speakText(
                    SLIDE_DECK_DATA[currentSlideIndex].readText,
                    `slide-${SLIDE_DECK_DATA[currentSlideIndex].page}`
                  )}
                  disabled={isTtsLoading}
                  className="flex items-center gap-1.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-black px-3 py-1.5 rounded-xl transition-all shadow-sm active:scale-95"
                >
                  {isTtsLoading && speakingTextKey === `slide-${SLIDE_DECK_DATA[currentSlideIndex].page}` ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  <span className="hidden sm:inline">
                    {isSpeaking && speakingTextKey === `slide-${SLIDE_DECK_DATA[currentSlideIndex].page}`
                      ? 'Jeda Suara'
                      : 'Suara Bu Guru'}
                  </span>
                </button>
              )}

              <button
                onClick={exitFullscreen}
                className="flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-xl transition-all shadow-lg active:scale-95"
                title="Keluar dari Layar Penuh (Esc)"
              >
                <Minimize2 className="w-4 h-4" />
                <span>Kecilkan (Esc)</span>
              </button>
            </div>
          </div>

          {/* FULLSCREEN CONTENT */}
          <div className="flex-1 w-full h-full overflow-auto flex flex-col justify-center items-center p-2 sm:p-4 bg-slate-950">

            {/* 1. SLIDE FULLSCREEN */}
            {fullscreenMode === 'slide' && (
              <div className="w-full h-full max-w-6xl mx-auto flex flex-col justify-between py-2">
                {slideViewMode === 'deck' ? (
                  <>
                    <div className="flex-1 flex items-center justify-center min-h-0 py-2">
                      <div className="w-full max-h-[78vh] overflow-y-auto rounded-2xl shadow-2xl">
                        {SLIDE_DECK_DATA[currentSlideIndex].renderSlide()}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 px-2 shrink-0 bg-slate-900/80 p-2 rounded-2xl border border-slate-800">
                      <button
                        disabled={currentSlideIndex === 0}
                        onClick={() => {
                          playAudioFeedback('pop', soundEnabled);
                          setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
                        }}
                        className={`px-4 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1 transition-all ${
                          currentSlideIndex === 0
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            : 'bg-amber-400 hover:bg-amber-500 text-amber-950 shadow-md active:scale-95'
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Sebelumnya</span>
                      </button>

                      <div className="flex items-center gap-1 overflow-x-auto max-w-md px-2">
                        {SLIDE_DECK_DATA.map((slide, idx) => (
                          <button
                            key={slide.page}
                            onClick={() => {
                              playAudioFeedback('pop', soundEnabled);
                              setCurrentSlideIndex(idx);
                            }}
                            className={`w-7 h-7 rounded-lg font-black text-xs transition-all ${
                              currentSlideIndex === idx
                                ? 'bg-amber-500 text-amber-950 scale-110 shadow-md border-2 border-amber-600'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            {slide.page}
                          </button>
                        ))}
                      </div>

                      <button
                        disabled={currentSlideIndex === SLIDE_DECK_DATA.length - 1}
                        onClick={() => {
                          playAudioFeedback('pop', soundEnabled);
                          setCurrentSlideIndex((prev) => Math.min(SLIDE_DECK_DATA.length - 1, prev + 1));
                        }}
                        className={`px-4 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1 transition-all ${
                          currentSlideIndex === SLIDE_DECK_DATA.length - 1
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            : 'bg-amber-400 hover:bg-amber-500 text-amber-950 shadow-md active:scale-95'
                        }`}
                      >
                        <span>Berikutnya</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <iframe
                    src="/slide-perasaan.pdf#toolbar=1"
                    className="w-full h-full rounded-xl border-0 shadow-2xl bg-slate-900"
                    title="PPT Mengenal Perasaan PDF"
                  />
                )}
              </div>
            )}

            {/* 2. VIDEO FULLSCREEN */}
            {fullscreenMode === 'video' && (
              <div className="w-full h-full flex items-center justify-center bg-black p-0 m-0">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/000-X_tY6Jo?autoplay=1&rel=0&modestbranding=1"
                  title="Video Pembelajaran Mengenal Emosi Bu Guru Risa (Layar Penuh)"
                  className="w-full h-full max-h-screen border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            )}

            {/* 3. QUIZ FULLSCREEN */}
            {fullscreenMode === 'quiz' && (
              <div className="w-full max-w-4xl mx-auto p-4 flex flex-col justify-center my-auto">
                {!quizCompleted ? (
                  <div className="bg-slate-900 border-2 border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <span className="text-xs font-black text-rose-400 uppercase tracking-wider">
                        Soal {currentQuestionIndex + 1} dari {QUIZ_QUESTIONS.length}
                      </span>
                      <div className="w-40 bg-slate-800 rounded-full h-3 p-0.5 border border-slate-700">
                        <div
                          className="bg-gradient-to-r from-rose-400 to-pink-500 h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`
                          }}
                        />
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-pink-950/60 to-rose-950/60 p-5 rounded-2xl border border-rose-800/80 relative">
                      <div className="flex items-center justify-between mb-2">
                        <span className="bg-rose-500 text-white font-extrabold text-xs px-3 py-1 rounded-full">
                          Pertanyaan #{currentQuestionIndex + 1}
                        </span>
                        <button
                          onClick={() => speakText(
                            QUIZ_QUESTIONS[currentQuestionIndex].question,
                            `quiz-q-${currentQuestionIndex + 1}`
                          )}
                          disabled={isTtsLoading}
                          className="p-2 bg-white/10 rounded-xl hover:bg-white/20 text-rose-300 flex items-center gap-1 text-xs font-bold"
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>Dengarkan Soal</span>
                        </button>
                      </div>
                      <h3 className="text-lg sm:text-2xl font-bold text-white leading-relaxed font-heading">
                        "{QUIZ_QUESTIONS[currentQuestionIndex].question}"
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {QUIZ_QUESTIONS[currentQuestionIndex].options.map((option, idx) => {
                        const isSelected = selectedOption === idx;
                        const isCorrect = option.isCorrect;
                        let btnStyle = 'bg-slate-800 border-2 border-slate-700 hover:border-rose-400 text-white';

                        if (isAnswered) {
                          if (isCorrect) {
                            btnStyle = 'bg-emerald-600 text-white border-2 border-emerald-400 scale-102 shadow-lg';
                          } else if (isSelected && !isCorrect) {
                            btnStyle = 'bg-rose-600 text-white border-2 border-rose-400';
                          } else {
                            btnStyle = 'bg-slate-900 opacity-40 text-slate-400 border-slate-800';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isAnswered}
                            onClick={() => handleSelectOption(idx)}
                            className={`p-5 rounded-2xl font-black text-lg sm:text-xl flex flex-col items-center justify-center gap-2 transition-all transform active:scale-95 font-heading ${btnStyle}`}
                          >
                            <span className="text-4xl sm:text-5xl">{option.emoji}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-xs bg-black/40 text-slate-300 px-2 py-0.5 rounded-full font-bold">
                                [{['A', 'B', 'C'][idx]}]
                              </span>
                              <span>{option.text}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="space-y-4">
                        <div className={`p-4 rounded-2xl border ${
                          QUIZ_QUESTIONS[currentQuestionIndex].options[selectedOption]?.isCorrect
                            ? 'bg-emerald-950/80 border-emerald-700 text-emerald-100'
                            : 'bg-rose-950/80 border-rose-700 text-rose-100'
                        }`}>
                          <h4 className="font-bold text-sm mb-1 font-heading">
                            {QUIZ_QUESTIONS[currentQuestionIndex].options[selectedOption]?.isCorrect ? '✅ Benar Sekali!' : '❌ Belum Tepat'}
                          </h4>
                          <p className="text-xs sm:text-sm">{QUIZ_QUESTIONS[currentQuestionIndex].explanation}</p>
                        </div>

                        <div className="flex justify-end">
                          <button
                            onClick={handleNextQuestion}
                            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white font-extrabold px-6 py-3 rounded-2xl shadow-lg text-sm sm:text-base flex items-center gap-2 active:scale-95"
                          >
                            <span>
                              {currentQuestionIndex + 1 < QUIZ_QUESTIONS.length ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'}
                            </span>
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-slate-900 rounded-3xl p-8 border-2 border-yellow-400 text-center space-y-6">
                    <div className="text-6xl animate-bounce">🏆</div>
                    <h2 className="text-3xl font-black font-heading text-yellow-300">
                      Kuis Selesai! Skor Kamu: {score} / {QUIZ_QUESTIONS.length}
                    </h2>
                    <button
                      onClick={handleRestartQuiz}
                      className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-black px-8 py-3.5 rounded-2xl shadow-xl text-base inline-flex items-center gap-2 active:scale-95"
                    >
                      <RotateCcw className="w-5 h-5" />
                      <span>Main Lagi</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 4. FEELING FULLSCREEN */}
            {fullscreenMode === 'feeling' && (
              <div className="w-full max-w-3xl mx-auto p-4 space-y-6 my-auto">
                <div className="bg-slate-900 border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
                  <div className="text-center space-y-1">
                    <h2 className="text-2xl sm:text-3xl font-black font-heading text-emerald-300">
                      Bagaimana Perasaanmu Hari Ini? 🌟
                    </h2>
                    <p className="text-slate-400 text-xs sm:text-sm">
                      Pilih gambar emoji yang menggambarkan hatimu, lalu tuliskan alasannya ya!
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                    {[
                      { id: 'senang', label: 'Senang', emoji: '😊', color: 'bg-yellow-500/20 border-yellow-400 text-yellow-300' },
                      { id: 'sedih', label: 'Sedih', emoji: '😢', color: 'bg-sky-500/20 border-sky-400 text-sky-300' },
                      { id: 'marah', label: 'Marah', emoji: '😡', color: 'bg-rose-500/20 border-rose-400 text-rose-300' },
                      { id: 'takut', label: 'Takut', emoji: '😱', color: 'bg-purple-500/20 border-purple-400 text-purple-300' },
                      { id: 'malu', label: 'Malu', emoji: '😳', color: 'bg-pink-500/20 border-pink-400 text-pink-300' },
                      { id: 'kesal', label: 'Kesal', emoji: '😤', color: 'bg-orange-500/20 border-orange-400 text-orange-300' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          playAudioFeedback('pop', soundEnabled);
                          setTodayFeeling(item);
                          setFeelingSaved(false);
                        }}
                        className={`p-4 rounded-2xl border-2 font-black flex flex-col items-center gap-2 transition-all transform ${
                          todayFeeling?.id === item.id
                            ? `${item.color} scale-105 shadow-md ring-2 ring-emerald-400`
                            : 'bg-slate-800 border-slate-700 hover:border-emerald-400 text-slate-300'
                        }`}
                      >
                        <span className="text-4xl">{item.emoji}</span>
                        <span className="text-xs font-heading">{item.label}</span>
                      </button>
                    ))}
                  </div>

                  {todayFeeling && (
                    <div className="bg-slate-800/80 p-5 rounded-2xl border border-emerald-500/40 space-y-4">
                      <div className="text-emerald-300 font-bold text-sm">
                        <span>Aku merasa <strong className="underline text-emerald-400">{todayFeeling.label} {todayFeeling.emoji}</strong> karena...</span>
                      </div>

                      <textarea
                        value={feelingNote}
                        onChange={(e) => setFeelingNote(e.target.value)}
                        placeholder="Tulis ceritamu di sini..."
                        rows={3}
                        className="w-full p-4 rounded-xl border border-slate-700 bg-slate-900 text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      />

                      <div className="flex justify-end">
                        <button
                          onClick={() => {
                            playAudioFeedback('correct', soundEnabled);
                            setFeelingSaved(true);
                            setStars((prev) => prev + 15);
                          }}
                          disabled={feelingSaved}
                          className={`px-6 py-3 rounded-xl font-extrabold text-sm flex items-center gap-2 transition-all shadow-md ${
                            feelingSaved
                              ? 'bg-emerald-600 text-white cursor-default'
                              : 'bg-emerald-500 hover:bg-emerald-600 text-white active:scale-95'
                          }`}
                        >
                          {feelingSaved ? (
                            <>
                              <CheckCircle2 className="w-5 h-5" />
                              <span>Tersimpan! (+15 Bintang 🌟)</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-5 h-5" />
                              <span>Kirim Cerita ke Bu Guru</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      <footer className="max-w-5xl mx-auto px-4 mt-12 text-center text-slate-500 text-xs font-semibold">
        <p>
          Petualangan Mengenal Perasaan • Didesain khusus untuk Pembelajaran Karakter Anak Kelas 2 SD
        </p>
        <p className="mt-1 text-slate-400">
          Bersama Bu Guru Risa Agustian 👩‍🏫✨
        </p>
      </footer>
    </div>
  );
}
