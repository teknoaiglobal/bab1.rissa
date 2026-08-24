import React from 'react';
import { BookOpen, Tv, Gamepad2, Sparkles, Heart, Star, Volume2, VolumeX } from 'lucide-react';
import { playAudioFeedback } from '../utils/audio';

export default function Navbar({ activeTab, setActiveTab, stars, soundEnabled, setSoundEnabled }) {
  const navItems = [
    {
      id: 'slides',
      title: 'Slide Belajar',
      subtitle: 'Materi 14 Slide PPT',
      emoji: '📖',
      icon: BookOpen,
      activeRing: 'ring-orange-400 bg-amber-100 text-orange-800 border-orange-400',
    },
    {
      id: 'video',
      title: 'Tonton Video',
      subtitle: 'Nonton Bareng Bu Risa',
      emoji: '📺',
      icon: Tv,
      activeRing: 'ring-blue-400 bg-sky-100 text-blue-800 border-blue-400',
    },
    {
      id: 'quiz',
      title: 'Kuis Game',
      subtitle: 'Tebak Perasaan Seru!',
      emoji: '🎮',
      icon: Gamepad2,
      activeRing: 'ring-pink-400 bg-rose-100 text-rose-800 border-rose-400',
    },
    {
      id: 'feeling',
      title: 'Perasaanku',
      subtitle: 'Refleksi Diri Harian',
      emoji: '🌟',
      icon: Star,
      activeRing: 'ring-emerald-400 bg-emerald-100 text-emerald-800 border-emerald-400',
    },
  ];

  const handleNavClick = (id) => {
    playAudioFeedback('pop', soundEnabled);
    setActiveTab(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md shadow-md border-b-4 border-amber-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('slides')}>
          <div className="w-13 h-13 sm:w-14 sm:h-14 bg-gradient-to-tr from-amber-400 via-pink-400 to-purple-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg border-2 border-white transform group-hover:scale-105 transition-transform duration-200 animate-float flex-shrink-0">
            👩‍🏫
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-yellow-400 text-yellow-900 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                Kelas 2 SD
              </span>
              <span className="flex items-center gap-1 text-xs font-bold text-pink-600">
                <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" /> Bab 1
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-slate-800 font-heading tracking-wide leading-tight group-hover:text-amber-600 transition-colors">
              Petualangan Mengenal Perasaan <span className="text-amber-500 block sm:inline">bersama Bu Guru Risa</span>
            </h1>
          </div>
        </div>

        {/* Right Stats & Sound Control */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Star Badge */}
          <div className="flex items-center gap-1.5 bg-amber-100 border-2 border-amber-300 px-3.5 py-1.5 rounded-full shadow-inner">
            <Star className="w-4 h-4 text-amber-500 fill-amber-400 animate-pulse" />
            <span className="font-black text-amber-900 text-xs sm:text-sm">{stars} Bintang</span>
          </div>

          {/* Sound Toggle Button */}
          <button
            onClick={() => {
              const nextState = !soundEnabled;
              setSoundEnabled(nextState);
              if (nextState) playAudioFeedback('pop', true);
            }}
            title={soundEnabled ? 'Matikan Suara Efek' : 'Nyalakan Suara Efek'}
            className={`p-2 rounded-full border-2 transition-all shadow-sm active:scale-95 ${
              soundEnabled
                ? 'bg-emerald-100 border-emerald-400 text-emerald-700 hover:bg-emerald-200'
                : 'bg-slate-100 border-slate-300 text-slate-400 hover:bg-slate-200'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1.5 sm:gap-2 w-full md:w-auto justify-center overflow-x-auto py-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-2xl font-black transition-all duration-200 shadow-sm border-2 text-xs sm:text-sm whitespace-nowrap ${
                  isActive
                    ? `${item.activeRing} scale-105 shadow-md`
                    : 'bg-amber-50/70 border-amber-200 text-slate-600 hover:bg-amber-100 hover:text-slate-900'
                }`}
              >
                <span className="text-xl sm:text-2xl filter drop-shadow-sm">{item.emoji}</span>
                <div className="text-left">
                  <div className="font-heading leading-tight">{item.title}</div>
                  <div className="text-[10px] font-bold opacity-75 hidden lg:block">{item.subtitle}</div>
                </div>
                {isActive && (
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pink-500"></span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
