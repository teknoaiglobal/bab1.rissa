import React, { useRef, useState } from 'react';
import { Tv, Sparkles, Play, Pause, Volume2, VolumeX, Maximize, Film, MessageCircle } from 'lucide-react';
import { playAudioFeedback } from '../utils/audio';

export default function VideoEdukasi({ soundEnabled }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    playAudioFeedback('pop', soundEnabled);
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <div className="space-y-6 animate-pop">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-500 p-5 sm:p-6 rounded-3xl shadow-lg border-4 border-white text-white flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="w-16 h-16 sm:w-18 sm:h-18 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-4xl sm:text-5xl shadow-md border-2 border-white/40 flex-shrink-0 animate-bounce">
            📺
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/30 backdrop-blur text-white font-extrabold text-xs px-3 py-1 rounded-full mb-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              Bioskop Kelas Bu Guru Risa
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-white">
              Nonton Bareng Bu Guru Risa 🎬
            </h2>
            <p className="text-sm sm:text-base font-bold text-sky-100 mt-0.5">
              Simak video animasi mengenal perasaan dengan seksama ya!
            </p>
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-2xl border border-white/30 text-center">
          <span className="text-xs font-bold block text-sky-100">Format Media</span>
          <span className="text-sm font-black text-white flex items-center gap-1 justify-center">
            <Film className="w-4 h-4 text-yellow-300" /> MP4 HD Player
          </span>
        </div>
      </div>

      {/* Framed Video Player Layout */}
      <div className="bg-gradient-to-b from-sky-100 to-indigo-50 p-4 sm:p-6 rounded-3xl shadow-xl border-8 border-sky-300 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500 animate-pulse"></div>
            <span className="text-xs sm:text-sm font-black text-sky-900 tracking-wide uppercase font-heading">
              🎬 Layar Bioskop Ceria Bu Risa
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-sky-700 bg-white/80 px-3 py-1 rounded-full shadow-sm">
            <span>Video Pembelajaran Emosi</span> 🔊
          </div>
        </div>

        {/* Video Box */}
        <div className="relative w-full bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-sky-200 aspect-video flex items-center justify-center group">
          <iframe
            src="https://www.youtube-nocookie.com/embed/000-X_tY6Jo?rel=0&modestbranding=1"
            title="Video Pembelajaran Mengenal Emosi Bu Guru Risa"
            className="w-full h-full rounded-xl border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Quick Controller Bar Below Video */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border-2 border-sky-200 shadow-sm">
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="flex items-center gap-1.5 bg-sky-500 hover:bg-sky-600 text-white font-black px-4 py-2 rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
              <span>{isPlaying ? 'Jeda Video' : 'Putar Video'}</span>
            </button>

            <button
              onClick={toggleMute}
              className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-2 rounded-xl text-xs sm:text-sm transition-all"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4 text-sky-600" />}
              <span>{isMuted ? 'Bisu' : 'Suara Nyala'}</span>
            </button>
          </div>

          <button
            onClick={handleFullscreen}
            className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold px-3 py-2 rounded-xl text-xs sm:text-sm border border-indigo-200 transition-all active:scale-95"
          >
            <Maximize className="w-4 h-4" />
            <span>Layar Penuh</span>
          </button>
        </div>
      </div>

      {/* Interactive Class Discussion Cards */}
      <div className="bg-white rounded-3xl p-6 border-2 border-sky-200 shadow-md space-y-4">
        <h3 className="text-base sm:text-lg font-black text-slate-800 flex items-center gap-2 font-heading">
          <MessageCircle className="w-5 h-5 text-sky-500" />
          <span>Pertanyaan Diskusi Setelah Nonton Video:</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 flex items-start gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-sky-500 text-white font-black flex items-center justify-center shrink-0">
              1
            </div>
            <div>
              <h4 className="font-black text-sky-950 text-sm font-heading">Bagaimana ekspresi wajah orang yang sedang senang?</h4>
              <p className="text-xs sm:text-sm text-sky-900 font-bold mt-1">Senyum lebar, mata berbinar-binar ceria, dan hati merasa hangat! 😊</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-amber-500 text-white font-black flex items-center justify-center shrink-0">
              2
            </div>
            <div>
              <h4 className="font-black text-amber-950 text-sm font-heading">Apa yang harus kita lakukan jika teman kita merasa sedih?</h4>
              <p className="text-xs sm:text-sm text-amber-900 font-bold mt-1">Menghiburnya dengan ramah, mengajak bermain, dan mendengarkan ceritanya! 🧸</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
