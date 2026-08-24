import React from 'react';

export const SLIDE_DECK_DATA = [
  {
    page: 1,
    title: "BAB 1: MENGENAL PERASAAN!",
    subtitle: "Bersama Bu Guru Risa Agustian",
    readText: "Bab Satu. Mengenal Perasaan! Bersama Bu Guru Risa Agustian.",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-b from-sky-400 via-cyan-300 to-blue-500 rounded-2xl p-6 text-white flex flex-col items-center justify-center text-center relative overflow-hidden shadow-inner">
        <div className="absolute top-4 left-6 text-5xl animate-bounce">🐳</div>
        <div className="absolute top-6 right-8 text-5xl animate-pulse">🪼</div>
        <div className="absolute bottom-3 left-8 text-4xl">🪸</div>
        <div className="absolute bottom-2 right-12 text-4xl">🐠</div>

        <div className="bg-white/95 text-slate-900 border-4 border-amber-300 rounded-3xl px-8 py-6 shadow-2xl max-w-2xl transform hover:scale-105 transition-transform">
          <h2 className="text-3xl sm:text-5xl font-black text-amber-500 tracking-wide drop-shadow-md font-heading">
            BAB 1:
          </h2>
          <h1 className="text-3xl sm:text-5xl font-black text-sky-900 tracking-wide mt-1 font-heading">
            MENGENAL PERASAAN!
          </h1>
          <div className="mt-6 pt-4 border-t-2 border-dashed border-sky-200">
            <p className="text-xl sm:text-2xl font-black text-slate-800">
              Bersama Bu Guru Risa Agustian 👩‍🏫✨
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    page: 2,
    title: "Tujuan Belajar Kita Hari Ini 🎯",
    subtitle: "Papan Kayu Petualangan",
    readText: "Tujuan belajar kita hari ini. Satu: Mengenal macam-macam perasaan. Dua: Mencari tahu kenapa perasaan muncul. Tiga: Belajar menceritakan perasaan kepada teman dan guru. Empat: Menggunakan kata-kata perasaan yang tepat.",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-b from-sky-300 via-teal-200 to-emerald-300 rounded-2xl p-6 text-slate-900 flex flex-col justify-between relative overflow-hidden shadow-inner">
        <div className="text-center mb-2">
          <h2 className="text-2xl sm:text-4xl font-black text-emerald-950 bg-white/80 inline-block px-6 py-2 rounded-full border-4 border-amber-400 shadow-md font-heading">
            Tujuan Belajar Kita Hari Ini 🎯
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto w-full my-auto">
          <div className="bg-amber-100 border-4 border-amber-600 rounded-2xl p-4 shadow-md flex items-center gap-3">
            <span className="text-3xl font-black bg-amber-500 text-white w-10 h-10 rounded-full flex items-center justify-center shrink-0">1</span>
            <div>
              <h3 className="font-black text-amber-950 text-base">Mengenal macam-macam perasaan</h3>
              <p className="text-xs text-amber-800 font-bold">😊 😢 😡 😤 😱 😳</p>
            </div>
          </div>

          <div className="bg-sky-100 border-4 border-sky-600 rounded-2xl p-4 shadow-md flex items-center gap-3">
            <span className="text-3xl font-black bg-sky-500 text-white w-10 h-10 rounded-full flex items-center justify-center shrink-0">2</span>
            <div>
              <h3 className="font-black text-sky-950 text-base">Mencari tahu kenapa perasaan muncul</h3>
              <p className="text-xs text-sky-800 font-bold">🔍 Detektif Emosi</p>
            </div>
          </div>

          <div className="bg-emerald-100 border-4 border-emerald-600 rounded-2xl p-4 shadow-md flex items-center gap-3">
            <span className="text-3xl font-black bg-emerald-500 text-white w-10 h-10 rounded-full flex items-center justify-center shrink-0">3</span>
            <div>
              <h3 className="font-black text-emerald-950 text-base">Belajar menceritakan perasaan</h3>
              <p className="text-xs text-emerald-800 font-bold">🗣️ Kepada teman dan guru</p>
            </div>
          </div>

          <div className="bg-purple-100 border-4 border-purple-600 rounded-2xl p-4 shadow-md flex items-center gap-3">
            <span className="text-3xl font-black bg-purple-500 text-white w-10 h-10 rounded-full flex items-center justify-center shrink-0">4</span>
            <div>
              <h3 className="font-black text-purple-950 text-base">Menggunakan kata-kata perasaan yang tepat</h3>
              <p className="text-xs text-purple-800 font-bold">✨ Komunikasi Santun</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    page: 3,
    title: "Apa Itu Perasaan? ❤️",
    subtitle: "Definisi Perasaan",
    readText: "Apa itu perasaan? Perasaan adalah apa yang HATI kita rasakan saat sesuatu terjadi!",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-br from-amber-100 via-orange-100 to-rose-200 rounded-2xl p-6 text-slate-900 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-inner">
        <h2 className="text-3xl sm:text-5xl font-black text-rose-600 mb-6 drop-shadow font-heading">
          Apa Itu Perasaan?
        </h2>

        <div className="relative my-4">
          <div className="w-32 h-32 bg-rose-500 rounded-full flex items-center justify-center text-7xl shadow-2xl animate-pulse text-white mx-auto border-4 border-rose-300">
            ❤️
          </div>
          <span className="absolute -top-2 -left-8 text-4xl">😊</span>
          <span className="absolute top-12 -right-10 text-4xl">😢</span>
          <span className="absolute -bottom-2 -left-6 text-4xl">😡</span>
        </div>

        <div className="bg-white/90 border-4 border-rose-400 p-6 rounded-3xl shadow-xl max-w-xl mt-4">
          <p className="text-xl sm:text-3xl font-black text-slate-800 leading-snug">
            "Perasaan adalah apa yang <span className="text-rose-600 underline decoration-wavy">HATI</span> kita rasakan saat sesuatu terjadi!"
          </p>
        </div>
      </div>
    )
  },
  {
    page: 4,
    title: "1. SENANG 😊",
    subtitle: "Mengenal Perasaan Senang",
    readText: "Satu. Senang! Saat mendapat hadiah atau bermain bersama teman!",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-b from-yellow-300 via-amber-300 to-yellow-400 rounded-2xl p-6 text-slate-900 flex flex-col items-center justify-center text-center shadow-inner">
        <h2 className="text-4xl sm:text-6xl font-black text-amber-950 mb-4 tracking-wide font-heading">
          1. SENANG 😊
        </h2>

        <div className="flex items-center justify-center gap-4 text-6xl my-4">
          <div className="p-4 bg-white rounded-3xl shadow-lg border-4 border-amber-400">🎁</div>
          <span className="text-4xl font-black text-amber-800">➔</span>
          <div className="p-4 bg-white rounded-3xl shadow-lg border-4 border-amber-400 animate-bounce">🏃‍♂️💨</div>
        </div>

        <div className="bg-white p-6 rounded-3xl border-4 border-amber-500 shadow-xl max-w-xl mt-2">
          <p className="text-xl sm:text-2xl font-black text-amber-900">
            Saat mendapat hadiah 🎁 atau bermain bersama teman-teman!
          </p>
        </div>
      </div>
    )
  },
  {
    page: 5,
    title: "2. SEDIH 😢",
    subtitle: "Mengenal Perasaan Sedih",
    readText: "Dua. Sedih! Saat barang kesayangan hilang atau berpisah dengan teman.",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-b from-sky-300 via-blue-300 to-sky-400 rounded-2xl p-6 text-slate-900 flex flex-col items-center justify-center text-center shadow-inner">
        <h2 className="text-4xl sm:text-6xl font-black text-sky-950 mb-4 tracking-wide font-heading">
          2. SEDIH 😢
        </h2>

        <div className="flex items-center justify-center gap-4 text-6xl my-4">
          <div className="p-4 bg-white rounded-3xl shadow-lg border-4 border-sky-400">🧸</div>
          <span className="text-4xl font-black text-sky-800">➔</span>
          <div className="p-4 bg-white rounded-3xl shadow-lg border-4 border-sky-400">😢💧</div>
        </div>

        <div className="bg-white p-6 rounded-3xl border-4 border-sky-500 shadow-xl max-w-xl mt-2">
          <p className="text-xl sm:text-2xl font-black text-sky-900">
            Saat barang kesayangan hilang atau berpisah dengan teman. 🧸
          </p>
        </div>
      </div>
    )
  },
  {
    page: 6,
    title: "3. MARAH 😡",
    subtitle: "Mengenal Perasaan Marah",
    readText: "Tiga. Marah! Saat diganggu teman atau mainanmu dirusak!",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-b from-red-500 via-rose-500 to-red-600 rounded-2xl p-6 text-white flex flex-col items-center justify-center text-center shadow-inner">
        <h2 className="text-4xl sm:text-6xl font-black text-yellow-300 mb-4 tracking-wide drop-shadow-md font-heading">
          3. MARAH 😡
        </h2>

        <div className="flex items-center justify-center gap-4 text-6xl my-4">
          <div className="p-4 bg-white text-slate-900 rounded-3xl shadow-lg border-4 border-rose-300">🚗💥</div>
          <span className="text-4xl font-black text-white">➔</span>
          <div className="p-4 bg-white text-slate-900 rounded-3xl shadow-lg border-4 border-rose-300 animate-pulse">😡💨</div>
        </div>

        <div className="bg-white text-rose-950 p-6 rounded-3xl border-4 border-rose-300 shadow-xl max-w-xl mt-2">
          <p className="text-xl sm:text-2xl font-black text-rose-900">
            Saat diganggu teman atau mainanmu dirusak! 💥
          </p>
        </div>
      </div>
    )
  },
  {
    page: 7,
    title: "4. KESAL 😤",
    subtitle: "Mengenal Perasaan Kesal",
    readText: "Empat. Kesal! Saat turun hujan waktu mau main atau pensil patah!",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-b from-orange-400 via-amber-500 to-orange-500 rounded-2xl p-6 text-white flex flex-col items-center justify-center text-center shadow-inner">
        <h2 className="text-4xl sm:text-6xl font-black text-white mb-4 tracking-wide drop-shadow font-heading">
          4. KESAL 😤
        </h2>

        <div className="flex items-center justify-center gap-3 text-5xl my-4">
          <div className="p-3 bg-white text-slate-900 rounded-2xl shadow">🌧️</div>
          <div className="p-3 bg-white text-slate-900 rounded-2xl shadow">✏️💥</div>
          <span className="text-3xl font-black text-white">➔</span>
          <div className="p-3 bg-white text-slate-900 rounded-2xl shadow">😤</div>
        </div>

        <div className="bg-white text-orange-950 p-6 rounded-3xl border-4 border-orange-300 shadow-xl max-w-xl mt-2">
          <p className="text-xl sm:text-2xl font-black text-orange-900">
            Saat turun hujan waktu mau main atau pensil patah! 🌧️
          </p>
        </div>
      </div>
    )
  },
  {
    page: 8,
    title: "5. TAKUT 😱",
    subtitle: "Mengenal Perasaan Takut",
    readText: "Lima. Takut! Saat mendengar suara petir keras atau mati lampu!",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-b from-slate-800 via-indigo-900 to-purple-950 rounded-2xl p-6 text-white flex flex-col items-center justify-center text-center shadow-inner">
        <h2 className="text-4xl sm:text-6xl font-black text-amber-300 mb-4 tracking-wide drop-shadow font-heading">
          5. TAKUT 😱
        </h2>

        <div className="flex items-center justify-center gap-4 text-6xl my-4">
          <div className="p-4 bg-slate-700 rounded-3xl shadow-lg border-4 border-amber-300 animate-bounce">⚡💡❌</div>
          <span className="text-4xl font-black text-amber-300">➔</span>
          <div className="p-4 bg-slate-700 rounded-3xl shadow-lg border-4 border-amber-300">😱🛌</div>
        </div>

        <div className="bg-white text-indigo-950 p-6 rounded-3xl border-4 border-purple-400 shadow-xl max-w-xl mt-2">
          <p className="text-xl sm:text-2xl font-black text-purple-900">
            Saat mendengar suara petir keras atau mati lampu! ⚡
          </p>
        </div>
      </div>
    )
  },
  {
    page: 9,
    title: "6. MALU 😳",
    subtitle: "Mengenal Perasaan Malu",
    readText: "Enam. Malu! Saat lupa membawa PR atau salah menjawab pertanyaan.",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-b from-pink-300 via-rose-300 to-pink-400 rounded-2xl p-6 text-slate-900 flex flex-col items-center justify-center text-center shadow-inner">
        <h2 className="text-4xl sm:text-6xl font-black text-pink-950 mb-4 tracking-wide font-heading">
          6. MALU 😳
        </h2>

        <div className="flex items-center justify-center gap-4 text-6xl my-4">
          <div className="p-4 bg-white rounded-3xl shadow-lg border-4 border-pink-400">🎒❌</div>
          <span className="text-4xl font-black text-pink-800">➔</span>
          <div className="p-4 bg-white rounded-3xl shadow-lg border-4 border-pink-400">😳🙈</div>
        </div>

        <div className="bg-white p-6 rounded-3xl border-4 border-pink-400 shadow-xl max-w-xl mt-2">
          <p className="text-xl sm:text-2xl font-black text-pink-900">
            Saat lupa membawa PR atau salah menjawab pertanyaan. 🎒
          </p>
        </div>
      </div>
    )
  },
  {
    page: 10,
    title: "Tahukah Kamu? 💡",
    subtitle: "Fakta Perasaan",
    readText: "Tahukah kamu? Kejadian yang sama bisa membuat perasaan yang beda pada tiap orang lho!",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-br from-amber-200 via-yellow-200 to-sky-200 rounded-2xl p-6 text-slate-900 flex flex-col items-center justify-center text-center shadow-inner">
        <h2 className="text-3xl sm:text-5xl font-black text-amber-900 mb-6 drop-shadow font-heading">
          Tahukah Kamu? 💡
        </h2>

        <div className="w-28 h-28 bg-amber-400 rounded-full flex items-center justify-center text-7xl shadow-2xl border-4 border-white my-2 animate-pulse">
          💡
        </div>

        <div className="bg-white p-6 rounded-3xl border-4 border-amber-400 shadow-xl max-w-xl mt-4">
          <p className="text-2xl sm:text-3xl font-black text-slate-800 leading-snug">
            Kejadian yang <span className="text-rose-600 underline">SAMA</span> bisa membuat perasaan yang <span className="text-indigo-600 underline">BEDA</span> pada tiap orang lho!
          </p>
        </div>
      </div>
    )
  },
  {
    page: 11,
    title: "Contoh: Lomba Baca Puisi 🎤",
    subtitle: "Perasaan Berbeda Pada Kejadian Sama",
    readText: "Di Lomba Puisi: Ada yang senang dan berani! Ada yang gugup dan takut! Dua-duanya wajar!",
    renderSlide: () => (
      <div className="min-h-[420px] bg-slate-100 rounded-2xl p-6 text-slate-900 flex flex-col justify-between shadow-inner">
        <div className="text-center mb-4">
          <h2 className="text-2xl sm:text-4xl font-black text-purple-900 bg-purple-200 inline-block px-6 py-2 rounded-full border-4 border-purple-400 font-heading">
            LOMBA BACA PUISI 🎤
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto w-full my-auto">
          <div className="bg-emerald-100 border-4 border-emerald-500 rounded-2xl p-6 text-center shadow-md">
            <div className="text-5xl mb-2">🙋‍♀️🌟</div>
            <h3 className="font-black text-xl text-emerald-900">SENANG & BERANI!</h3>
            <p className="text-xs text-emerald-800 font-bold mt-1">Anak A suka tampil di panggung</p>
          </div>

          <div className="bg-purple-100 border-4 border-purple-500 rounded-2xl p-6 text-center shadow-md">
            <div className="text-5xl mb-2">😰🎤</div>
            <h3 className="font-black text-xl text-purple-900">GUGUP & TAKUT!</h3>
            <p className="text-xs text-purple-800 font-bold mt-1">Anak B malu dilihat orang banyak</p>
          </div>
        </div>

        <div className="bg-amber-300 border-2 border-amber-500 rounded-xl p-3 text-center max-w-md mx-auto font-black text-amber-950 shadow mt-2">
          👍 Dua-duanya WAJAR & BOLEH dirasakan!
        </div>
      </div>
    )
  },
  {
    page: 12,
    title: "Kuis Detektif Perasaan! 🔍",
    subtitle: "Tebak Perasaan Berdasarkan Kejadian",
    readText: "Kuis Detektif Perasaan! Apa perasaannya? Coba tebak!",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-r from-sky-200 via-teal-200 to-emerald-200 rounded-2xl p-6 text-slate-900 flex flex-col items-center justify-center text-center shadow-inner">
        <h2 className="text-2xl sm:text-4xl font-black text-teal-950 mb-6 bg-white/80 px-6 py-2 rounded-full border-4 border-teal-400 font-heading">
          Kuis Detektif Perasaan! 🔍
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl w-full">
          <div className="bg-white p-4 rounded-2xl border-4 border-sky-300 shadow-md">
            <div className="text-4xl mb-2">🍦😢</div>
            <p className="text-xs font-black text-slate-800">Es Krim Jatuh</p>
            <span className="inline-block mt-2 bg-sky-200 text-sky-900 text-xs font-bold px-2 py-0.5 rounded-full">Sedih / Kecewa</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border-4 border-amber-300 shadow-md">
            <div className="text-4xl mb-2">💯⭐</div>
            <p className="text-xs font-black text-slate-800">Nilai 100</p>
            <span className="inline-block mt-2 bg-amber-200 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full">Senang & Bangga</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border-4 border-purple-300 shadow-md">
            <div className="text-4xl mb-2">🦢😱</div>
            <p className="text-xs font-black text-slate-800">Dikejar Angsa</p>
            <span className="inline-block mt-2 bg-purple-200 text-purple-900 text-xs font-bold px-2 py-0.5 rounded-full">Takut & Kaget</span>
          </div>
        </div>
      </div>
    )
  },
  {
    page: 13,
    title: "Ayo Bercerita! 🗣️",
    subtitle: "Latihan Mengungkapkan Perasaan",
    readText: "Ayo Bercerita! Aku merasa kosong karena kosong. Siapa yang mau bercerita ke Bu Guru?",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-b from-amber-100 via-orange-100 to-yellow-200 rounded-2xl p-6 text-slate-900 flex flex-col items-center justify-center text-center shadow-inner">
        <h2 className="text-3xl sm:text-5xl font-black text-amber-900 mb-6 drop-shadow font-heading">
          Ayo Bercerita! 🗣️
        </h2>

        <div className="bg-white p-8 rounded-3xl border-4 border-amber-400 shadow-2xl max-w-xl w-full space-y-4">
          <p className="text-2xl sm:text-4xl font-black text-slate-800 leading-relaxed font-heading">
            "Aku merasa <span className="bg-yellow-200 px-3 py-1 rounded-xl underline text-amber-800">_______</span> karena <span className="bg-yellow-200 px-3 py-1 rounded-xl underline text-amber-800">_______</span>."
          </p>
        </div>

        <p className="mt-6 font-black text-slate-700 text-lg">
          Siapa yang mau bercerita ke Bu Guru Risa? 🙋‍♂️🙋‍♀️
        </p>
      </div>
    )
  },
  {
    page: 14,
    title: "Kesimpulan Emas! ⭐",
    subtitle: "Pesan Utama Bu Guru Risa",
    readText: "Kesimpulan Emas! SEMUA perasaan itu BOLEH dirasakan. Yang penting, ungkapkan dengan baik! Hore!",
    renderSlide: () => (
      <div className="min-h-[420px] bg-gradient-to-r from-pink-300 via-amber-300 to-sky-300 rounded-2xl p-6 text-slate-900 flex flex-col items-center justify-center text-center shadow-inner relative overflow-hidden">
        <div className="text-6xl mb-2 animate-bounce">🌈🎉⭐</div>

        <h2 className="text-3xl sm:text-5xl font-black text-amber-950 mb-4 drop-shadow font-heading">
          Kesimpulan Emas! ⭐
        </h2>

        <div className="bg-white/95 p-6 rounded-3xl border-4 border-yellow-400 shadow-2xl max-w-2xl mt-2">
          <p className="text-2xl sm:text-4xl font-black text-slate-800 leading-snug">
            <span className="text-amber-600">SEMUA</span> perasaan itu <span className="text-emerald-600 underline">BOLEH</span> dirasakan.
          </p>
          <p className="text-lg sm:text-2xl font-bold text-rose-600 mt-2">
            Yang penting, ungkapkan dengan baik! Hore! 🥳
          </p>
        </div>
      </div>
    )
  }
];
