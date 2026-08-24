import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { quizQuestions } from '../data/quizData';
import { playAudioFeedback, speakText } from '../utils/audio';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  Award,
  Volume2
} from 'lucide-react';

export default function GameKuis({ soundEnabled, stars, setStars }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentQ = quizQuestions[currentIndex];
  const totalQuestions = quizQuestions.length;

  const triggerConfetti = (intense = false) => {
    if (intense) {
      const end = Date.now() + 3 * 1000;
      const colors = ['#f59e0b', '#ec4899', '#3b82f6', '#10b981', '#8b5cf6'];
      (function frame() {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors
        });
        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      }());
    } else {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const handleSelectOption = (key) => {
    if (isAnswered) return;
    setSelectedAnswer(key);
    setIsAnswered(true);

    const isCorrect = key === currentQ.correctAnswer;
    if (isCorrect) {
      playAudioFeedback('correct', soundEnabled);
      setScore(prev => prev + 1);
      if (setStars) setStars(prev => prev + 10);
      triggerConfetti(false);
    } else {
      playAudioFeedback('wrong', soundEnabled);
    }

    setUserAnswers(prev => [
      ...prev,
      {
        questionId: currentQ.id,
        selected: key,
        isCorrect: isCorrect
      }
    ]);
  };

  const handleNext = () => {
    playAudioFeedback('pop', soundEnabled);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      playAudioFeedback('correct', soundEnabled);
      triggerConfetti(true);
    }
  };

  const handleRestart = () => {
    playAudioFeedback('pop', soundEnabled);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setUserAnswers([]);
    setQuizFinished(false);
  };

  const handleSpeakQuestion = () => {
    speakText(currentQ.story, isSpeaking, setIsSpeaking);
  };

  if (quizFinished) {
    const percentage = Math.round((score / totalQuestions) * 100);
    let message = "";
    let emojiHeader = "🌟";

    if (percentage === 100) {
      message = "Luar Biasa Sempurna! Kamu adalah Detektif Perasaan Bintang 5!";
      emojiHeader = "🏆";
    } else if (percentage >= 70) {
      message = "Hebat Sekali! Kamu sudah sangat pintar mengenali perasaan teman-teman!";
      emojiHeader = "🎉";
    } else {
      message = "Bagus Sekali! Belajar terus ya bersama Bu Guru Risa agar semakin hebat!";
      emojiHeader = "💪";
    }

    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-pop">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border-8 border-yellow-400 text-center relative overflow-hidden">
          <div className="relative z-10">
            <div className="text-6xl sm:text-7xl mb-4 animate-bounce inline-block">
              {emojiHeader}
            </div>

            <div className="inline-flex items-center gap-1.5 bg-yellow-100 text-yellow-900 font-extrabold text-sm px-4 py-1 rounded-full mb-3 shadow-sm border border-yellow-300">
              <Award className="w-4 h-4 text-amber-600" /> Sertifikat Anak Pintar
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-heading text-slate-900">
              Hore! Kuis Selesai!
            </h2>
            <p className="text-lg sm:text-xl font-bold text-slate-600 mt-2 max-w-lg mx-auto">
              {message}
            </p>

            {/* Big Score Badge */}
            <div className="my-8 inline-flex flex-col items-center justify-center p-6 bg-gradient-to-tr from-amber-400 via-orange-400 to-pink-500 rounded-3xl text-white shadow-xl border-4 border-white transform hover:scale-105 transition-transform">
              <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-amber-100">
                Total Nilai Kamu
              </span>
              <span className="text-5xl sm:text-6xl font-black font-heading mt-1">
                {score} <span className="text-2xl sm:text-3xl font-bold opacity-80">/ {totalQuestions}</span>
              </span>
              <span className="mt-1 text-xs sm:text-sm font-extrabold bg-white/30 backdrop-blur px-3 py-0.5 rounded-full">
                {percentage}% Benar
              </span>
            </div>

            {/* Badges Earned */}
            <div className="mb-8">
              <h4 className="text-sm font-extrabold text-slate-500 uppercase tracking-wider mb-3">
                Lencana Yang Kamu Dapatkan:
              </h4>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {quizQuestions.slice(0, Math.max(1, score)).map((q) => (
                  <span key={q.id} className="bg-amber-50 border-2 border-amber-300 text-amber-900 font-black text-xs px-3 py-1.5 rounded-2xl shadow-sm">
                    {q.badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Restart Button */}
            <button
              onClick={handleRestart}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-lg font-black px-8 py-4 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Main Kuis Sekali Lagi 🔄</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-pop">
      {/* Header Info */}
      <div className="bg-gradient-to-r from-rose-400 via-pink-400 to-purple-500 p-5 sm:p-6 rounded-3xl shadow-lg border-4 border-white text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-3xl shadow-md border-2 border-white/40 flex-shrink-0 animate-bounce">
            🎮
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/30 text-white font-extrabold text-xs px-3 py-0.5 rounded-full mb-1">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> Kuis Interaktif Seru
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-heading">
              Tebak Perasaan Teman
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white/20 backdrop-blur px-5 py-2.5 rounded-2xl border border-white/30">
          <div className="text-center">
            <span className="text-[10px] font-bold block text-pink-100 uppercase">Pertanyaan</span>
            <span className="text-lg font-black">{currentIndex + 1} / {totalQuestions}</span>
          </div>
          <div className="w-px h-8 bg-white/30"></div>
          <div className="text-center">
            <span className="text-[10px] font-bold block text-pink-100 uppercase">Skor Saat Ini</span>
            <span className="text-lg font-black text-yellow-300">{score} ⭐</span>
          </div>
        </div>
      </div>

      {/* Progress Bar with Step Bubbles */}
      <div className="bg-white p-4 rounded-3xl shadow-md border-2 border-amber-200">
        <div className="flex items-center justify-between text-xs font-black text-slate-600 mb-2">
          <span>Petualangan Menjawab:</span>
          <span>{Math.round(((currentIndex) / totalQuestions) * 100)}% Terselesaikan</span>
        </div>
        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className="h-full bg-gradient-to-r from-amber-400 via-pink-400 to-emerald-400 rounded-full transition-all duration-500 shadow-sm"
            style={{ width: `${((currentIndex + (isAnswered ? 1 : 0)) / totalQuestions) * 100}%` }}
          ></div>
        </div>

        <div className="flex items-center justify-between mt-3 gap-1 overflow-x-auto py-1">
          {quizQuestions.map((q, idx) => {
            const isDone = idx < currentIndex;
            const isCurrent = idx === currentIndex;
            const ans = userAnswers[idx];

            return (
              <div
                key={q.id}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-black transition-all flex-shrink-0 ${
                  isCurrent
                    ? 'bg-amber-400 text-amber-950 ring-4 ring-amber-200 scale-110'
                    : isDone
                    ? ans?.isCorrect
                      ? 'bg-emerald-500 text-white'
                      : 'bg-rose-400 text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                {isDone ? (ans?.isCorrect ? '✓' : '✗') : idx + 1}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Question Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-amber-300 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-300 text-amber-900 px-4 py-1.5 rounded-full font-black text-sm shadow-sm">
            <span>Cerita Sahabat:</span>
            <span className="bg-amber-500 text-white px-2 py-0.2 rounded-md">{currentQ.character} 🧒</span>
          </div>

          <button
            onClick={handleSpeakQuestion}
            className="flex items-center gap-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold px-3 py-1.5 rounded-xl border border-rose-200 text-xs shadow-sm transition-all active:scale-95"
            title="Dengarkan Soal"
          >
            <Volume2 className="w-4 h-4" />
            <span>{isSpeaking ? 'Berhenti' : 'Baca Soal'}</span>
          </button>
        </div>

        <h3 className="text-xl sm:text-2xl font-black text-slate-800 leading-relaxed font-heading mb-6">
          "{currentQ.story}"
        </h3>

        {/* Option Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {currentQ.options.map((opt) => {
            const isSelected = selectedAnswer === opt.key;
            const isCorrectOption = opt.key === currentQ.correctAnswer;

            let btnStyle = "bg-amber-50 hover:bg-amber-100 border-amber-300 text-slate-800 hover:scale-[1.02] shadow-md";

            if (isAnswered) {
              if (isCorrectOption) {
                btnStyle = "bg-gradient-to-tr from-emerald-400 to-green-500 text-white border-green-600 scale-[1.03] shadow-xl ring-4 ring-emerald-200";
              } else if (isSelected && !isCorrectOption) {
                btnStyle = "bg-gradient-to-tr from-rose-400 to-red-500 text-white border-red-600 opacity-90 shadow-md";
              } else {
                btnStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
              }
            }

            return (
              <button
                key={opt.key}
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt.key)}
                className={`flex flex-col items-center justify-center p-5 sm:p-6 rounded-3xl border-4 transition-all duration-200 text-center font-extrabold relative overflow-hidden group ${btnStyle}`}
              >
                <span className={`absolute top-3 left-3 text-xs font-black w-7 h-7 rounded-full flex items-center justify-center border ${
                  isAnswered && (isCorrectOption || isSelected)
                    ? 'bg-white/30 text-white border-white/50'
                    : 'bg-amber-200 text-amber-900 border-amber-300'
                }`}>
                  {opt.key}
                </span>

                <span className="text-5xl sm:text-6xl mb-3 filter drop-shadow group-hover:scale-110 transition-transform">
                  {opt.emoji}
                </span>

                <span className="text-lg sm:text-xl font-black tracking-wide font-heading">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Feedback Overlay */}
        {isAnswered && (
          <div className="mt-6 pt-6 border-t-2 border-slate-100 animate-pop space-y-4">
            <div className={`p-4 sm:p-5 rounded-2xl border-2 flex items-start gap-3.5 ${
              selectedAnswer === currentQ.correctAnswer
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}>
              <div className="mt-0.5 flex-shrink-0">
                {selectedAnswer === currentQ.correctAnswer ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                ) : (
                  <XCircle className="w-7 h-7 text-rose-600" />
                )}
              </div>
              <div className="space-y-1">
                <h4 className="text-base sm:text-lg font-black font-heading">
                  {selectedAnswer === currentQ.correctAnswer
                    ? '🎉 Jawabanmu Benar Sekali!'
                    : `Yuk Coba Ingat Lagi! Jawaban yang tepat adalah (${currentQ.correctAnswer})`}
                </h4>
                <p className="text-sm sm:text-base font-bold leading-relaxed opacity-90">
                  {currentQ.explanation}
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-base sm:text-lg px-6 py-3.5 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95"
              >
                <span>{currentIndex + 1 < totalQuestions ? 'Lanjut ke Soal Berikutnya' : 'Lihat Hasil Akhir'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
