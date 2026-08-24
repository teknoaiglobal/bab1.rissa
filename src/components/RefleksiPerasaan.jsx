import React, { useState } from 'react';
import { Sparkles, Heart, Star, Send, CheckCircle2 } from 'lucide-react';
import { playAudioFeedback } from '../utils/audio';

const FEELING_OPTIONS = [
  { id: 'senang', label: 'Senang', emoji: '😊', color: 'bg-yellow-100 border-yellow-400 text-yellow-900', ring: 'ring-yellow-300' },
  { id: 'sedih', label: 'Sedih', emoji: '😢', color: 'bg-sky-100 border-sky-400 text-sky-900', ring: 'ring-sky-300' },
  { id: 'marah', label: 'Marah', emoji: '😡', color: 'bg-rose-100 border-rose-400 text-rose-900', ring: 'ring-rose-300' },
  { id: 'takut', label: 'Takut', emoji: '😱', color: 'bg-purple-100 border-purple-400 text-purple-900', ring: 'ring-purple-300' },
  { id: 'malu', label: 'Malu', emoji: '😳', color: 'bg-pink-100 border-pink-400 text-pink-900', ring: 'ring-pink-300' },
  { id: 'kesal', label: 'Kesal', emoji: '😤', color: 'bg-orange-100 border-orange-400 text-orange-900', ring: 'ring-orange-300' }
];

export default function RefleksiPerasaan({ soundEnabled, stars, setStars }) {
  const [selectedFeeling, setSelectedFeeling] = useState(null);
  const [feelingNote, setFeelingNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const handleSelectFeeling = (item) => {
    playAudioFeedback('pop', soundEnabled);
    setSelectedFeeling(item);
    setIsSaved(false);
  };

  const handleSaveFeeling = () => {
    if (!selectedFeeling) return;
    playAudioFeedback('correct', soundEnabled);
    setIsSaved(true);
    if (setStars) {
      setStars((prev) => prev + 15);
    }
  };

  return (
    <div className="space-y-6 animate-pop">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 p-5 sm:p-6 rounded-3xl shadow-lg border-4 border-white text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-3xl shadow-md border-2 border-white/40 flex-shrink-0 animate-bounce">
            🌟
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/30 text-white font-extrabold text-xs px-3 py-0.5 rounded-full mb-1">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> Jurnal Emosi Harian
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-heading">
              Bagaimana Perasaanmu Hari Ini?
            </h2>
            <p className="text-xs sm:text-sm font-bold text-teal-100">
              Kenali dan ceritakan hatimu kepada Bu Guru Risa dengan jujur ya!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-2xl border border-white/30 text-sm font-black">
          <Star className="w-5 h-5 text-yellow-300 fill-yellow-300 animate-pulse" />
          <span>Reward +15 Bintang</span>
        </div>
      </div>

      {/* Main Emotion Selector Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-emerald-300 shadow-xl space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="bg-emerald-100 text-emerald-800 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider">
            Langkah 1: Pilih Emosi Hatimu
          </span>
          <p className="text-slate-600 text-sm font-bold pt-1">
            Klik salah satu gambar yang paling cocok dengan perasaanmu saat ini:
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
          {FEELING_OPTIONS.map((item) => {
            const isSelected = selectedFeeling?.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectFeeling(item)}
                className={`p-4 rounded-2xl border-4 font-black flex flex-col items-center gap-2 transition-all transform active:scale-95 ${
                  isSelected
                    ? `${item.color} scale-105 shadow-lg ring-4 ${item.ring}`
                    : 'bg-slate-50 border-slate-200 hover:border-emerald-300 text-slate-700 hover:bg-emerald-50/50'
                }`}
              >
                <span className="text-5xl filter drop-shadow-sm">{item.emoji}</span>
                <span className="text-base font-heading font-black">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Reason Textarea & Submission */}
        {selectedFeeling && (
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-5 sm:p-6 rounded-2xl border-2 border-emerald-300 space-y-4 animate-pop">
            <div className="flex items-center gap-2 text-emerald-950 font-black text-base sm:text-lg font-heading">
              <span>Aku merasa <strong className="underline text-emerald-700">{selectedFeeling.label} {selectedFeeling.emoji}</strong> karena...</span>
            </div>

            <textarea
              value={feelingNote}
              onChange={(e) => {
                setFeelingNote(e.target.value);
                setIsSaved(false);
              }}
              placeholder="Contoh: Hari ini aku senang sekali karena bisa membaca buku cerita seru dan bermain bersama teman di sekolah..."
              rows={3}
              className="w-full p-4 rounded-2xl border-2 border-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-200 bg-white text-slate-800 text-sm font-bold placeholder-slate-400 shadow-inner"
            />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <span className="text-xs font-extrabold text-emerald-800">
                💡 Cerita ini akan dibaca oleh Bu Guru Risa untuk mendukungmu!
              </span>

              <button
                onClick={handleSaveFeeling}
                disabled={isSaved}
                className={`px-6 py-3 rounded-2xl font-black text-sm sm:text-base flex items-center gap-2 transition-all shadow-md active:scale-95 ${
                  isSaved
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white transform hover:scale-105'
                }`}
              >
                {isSaved ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Tersimpan! (+15 Bintang ⭐)</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Kirim Cerita ke Bu Guru Risa 🚀</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
