import React, { useRef, useState, useEffect } from 'react';
import { Maximize2, Minimize2, FileText, Sparkles, BookOpen, ExternalLink, RefreshCw, Volume2, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { SLIDE_DECK_DATA } from '../data/slideData';
import { playAudioFeedback, speakText } from '../utils/audio';

export default function SlideBelajar({ soundEnabled }) {
  const containerRef = useRef(null);
  const [slideViewMode, setSlideViewMode] = useState('deck'); // 'deck' | 'pdf'
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.error("Error attempting fullscreen:", err);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      }).catch(err => {
        console.error("Error exiting fullscreen:", err);
      });
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSpeakSlide = () => {
    const currentSlide = SLIDE_DECK_DATA[currentSlideIndex];
    if (!currentSlide) return;
    speakText(currentSlide.readText, isSpeaking, setIsSpeaking);
  };

  return (
    <div className="space-y-6 animate-pop">
      {/* Title & Introduction Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 p-5 sm:p-6 rounded-3xl shadow-lg border-4 border-white text-slate-900 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="w-16 h-16 sm:w-18 sm:h-18 bg-white/80 backdrop-blur rounded-2xl flex items-center justify-center text-4xl sm:text-5xl shadow-md border-2 border-white flex-shrink-0 animate-bounce">
            📖
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/90 text-amber-900 font-extrabold text-xs px-3 py-1 rounded-full mb-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Materi 14 Slide Presentasi Lengkap
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-slate-900">
              Modul 1: Slide Belajar Mengenal Perasaan
            </h2>
            <p className="text-xs sm:text-sm font-bold text-amber-950/80 mt-0.5">
              Pilih mode <strong>Slide Digital Interaktif</strong> atau beralih ke <strong>File PDF Direct</strong>!
            </p>
          </div>
        </div>

        {/* Mode Selector Pill */}
        <div className="flex items-center gap-1.5 bg-white/90 p-1.5 rounded-2xl border-2 border-amber-300 shadow-md">
          <button
            onClick={() => {
              playAudioFeedback('pop', soundEnabled);
              setSlideViewMode('deck');
            }}
            className={`px-3 sm:px-4 py-2 rounded-xl font-black text-xs sm:text-sm transition-all ${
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
            className={`px-3 sm:px-4 py-2 rounded-xl font-black text-xs sm:text-sm transition-all ${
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
            className="px-3 sm:px-4 py-2 rounded-xl font-black text-xs sm:text-sm bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition-all flex items-center gap-1.5 active:scale-95"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Buka Tab Full PDF</span>
          </a>
        </div>
      </div>

      {/* School Whiteboard / Presentation Container */}
      <div
        ref={containerRef}
        className={`relative transition-all duration-300 ${
          isFullscreen
            ? 'fixed inset-0 z-50 bg-slate-950 p-3 sm:p-6 flex flex-col justify-center'
            : 'bg-white p-3 sm:p-5 rounded-3xl shadow-xl border-8 border-amber-300'
        }`}
      >
        {/* Whiteboard Header Bar */}
        <div className="flex flex-wrap items-center justify-between mb-3 px-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-red-500 inline-block shadow-sm"></span>
            <span className="w-3.5 h-3.5 rounded-full bg-yellow-500 inline-block shadow-sm"></span>
            <span className="w-3.5 h-3.5 rounded-full bg-green-500 inline-block shadow-sm"></span>
            <span className="text-xs sm:text-sm font-black text-slate-700 ml-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-500" />
              {slideViewMode === 'deck'
                ? `Slide ${currentSlideIndex + 1} / ${SLIDE_DECK_DATA.length}: ${SLIDE_DECK_DATA[currentSlideIndex].title}`
                : 'Dokumen PDF Asli (/slide-perasaan.pdf)'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {slideViewMode === 'deck' && (
              <button
                onClick={handleSpeakSlide}
                className="flex items-center gap-1.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-black px-3 py-1.5 rounded-xl transition-all shadow-sm active:scale-95"
              >
                <Volume2 className="w-4 h-4" />
                <span>{isSpeaking ? 'Berhenti Suara' : 'Suara Bu Guru'}</span>
              </button>
            )}

            {slideViewMode === 'pdf' && (
              <button
                onClick={() => setIframeKey(k => k + 1)}
                title="Segarkan PDF"
                className="flex items-center gap-1 bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold px-2.5 py-1.5 rounded-xl text-xs transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-700" />
                <span>Segarkan</span>
              </button>
            )}

            <button
              onClick={toggleFullscreen}
              className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-black px-3 py-1.5 rounded-xl text-xs shadow-md transition-all active:scale-95"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Kecilkan</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Layar Penuh 📺</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Slide Content Area */}
        <div className="bg-slate-50 rounded-2xl overflow-hidden relative shadow-inner p-3 sm:p-4 min-h-[460px] flex flex-col justify-between border-2 border-slate-200">
          {slideViewMode === 'deck' ? (
            <>
              {SLIDE_DECK_DATA[currentSlideIndex].renderSlide()}

              {/* Bottom Deck Navigation Controller */}
              <div className="flex items-center justify-between gap-2 pt-4 border-t-2 border-slate-200 mt-4 bg-white p-3 rounded-2xl shadow-sm">
                <button
                  disabled={currentSlideIndex === 0}
                  onClick={() => {
                    playAudioFeedback('pop', soundEnabled);
                    setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
                  }}
                  className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-1 transition-all ${
                    currentSlideIndex === 0
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-amber-400 hover:bg-amber-500 text-amber-950 shadow-md active:scale-95'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                {/* Number Pills for all 14 slides */}
                <div className="flex items-center gap-1 overflow-x-auto max-w-md px-1 py-1">
                  {SLIDE_DECK_DATA.map((slide, idx) => (
                    <button
                      key={slide.page}
                      onClick={() => {
                        playAudioFeedback('pop', soundEnabled);
                        setCurrentSlideIndex(idx);
                      }}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl font-black text-xs transition-all flex-shrink-0 ${
                        currentSlideIndex === idx
                          ? 'bg-amber-500 text-amber-950 scale-110 shadow-md border-2 border-amber-600'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
                  className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-1 transition-all ${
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
                key={iframeKey}
                src="/slide-perasaan.pdf#toolbar=1&navpanes=0&view=FitH"
                className={`w-full rounded-xl border-4 border-yellow-400 shadow-lg ${
                  isFullscreen ? 'h-[85vh]' : 'h-[520px] sm:h-[620px]'
                }`}
                title="PPT Mengenal Perasaan"
              />

              <div className="p-3 bg-amber-50 text-amber-900 text-xs flex flex-wrap items-center justify-between gap-2 mt-2 rounded-xl border border-amber-200">
                <span className="font-bold">
                  💡 Mode PDF Direct membaca file langsung dari <code className="bg-amber-200 px-1.5 py-0.5 rounded font-mono">public/slide-perasaan.pdf</code>
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href="/slide-perasaan.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-black text-sky-800 hover:text-sky-950 flex items-center gap-1 bg-sky-100 hover:bg-sky-200 px-3 py-1 rounded-lg shadow-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Buka Full di Tab Baru
                  </a>
                  <a
                    href="/slide-perasaan.pdf"
                    download="Slide-Perasaan-Bu-Guru-Risa.pdf"
                    className="font-black text-amber-800 hover:text-amber-950 flex items-center gap-1 bg-amber-200 px-3 py-1 rounded-lg shadow-sm"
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
  );
}
