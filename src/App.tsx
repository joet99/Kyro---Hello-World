/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { LANGUAGES } from './data/languages';
import { Language } from './types';

export default function App() {
  const [selectedLang, setSelectedLang] = useState<Language>(LANGUAGES[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [synthSupported, setSynthSupported] = useState<boolean>(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSynthSupported(true);
      
      const loadVoices = () => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          setVoices(window.speechSynthesis.getVoices());
        }
      };
      
      loadVoices();
      if ('onvoiceschanged' in window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  const playTTS = (text: string, locale: string, forceRestart = false) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    try {
      if (isPlaying && !forceRestart) {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
        return;
      }

      // Cancel any ongoing speech before starting a new one
      window.speechSynthesis.cancel();

      // Clean target punctuation across any language dynamically using Unicode categories
      const cleanText = text.replace(/\p{P}/gu, "").trim();

      const utterance = new SpeechSynthesisUtterance(cleanText);

      // Ensure stable event handlers
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = (e) => {
        console.error('Speech synthesis error:', e);
        setIsPlaying(false);
      };

      // Retrieve freshest voices directly from the browser to combat late-loading
      const apiVoices = window.speechSynthesis.getVoices();
      const currentVoices = apiVoices.length > 0 ? apiVoices : voices;

      const targetLang = locale.toLowerCase().replace('_', '-');
      const baseLang = locale.split('-')[0].toLowerCase();

      const matchedVoice = currentVoices.find((v) => {
        const voiceLang = v.lang.toLowerCase().replace('_', '-');
        return voiceLang === targetLang || voiceLang === baseLang || voiceLang.startsWith(baseLang);
      });

      if (matchedVoice) {
        utterance.voice = matchedVoice;
        utterance.lang = matchedVoice.lang;
      } else {
        utterance.lang = locale;
      }

      // Slightly slower rate feels elegant and clean
      utterance.rate = 0.85;
      utterance.pitch = 1.0;

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.error('Speech Synthesis exception:', err);
      setIsPlaying(false);
    }
  };

  const handleLangSelect = (lang: Language) => {
    setSelectedLang(lang);
    playTTS(lang.translation, lang.speechLocale, true);
  };

  const handleReplay = () => {
    playTTS(selectedLang.translation, selectedLang.speechLocale, false);
  };

  return (
    <div 
      id="app-container"
      className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] p-4 sm:p-6 md:p-12 font-sans selection:bg-neutral-800 relative overflow-x-hidden min-h-screen"
    >
      {/* Background radial gradient accent */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
        <div 
          className="w-full h-full" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', 
            backgroundSize: '32px 32px' 
          }} 
        />
      </div>

      <div className="w-full max-w-xl flex flex-col items-center gap-6 sm:gap-8 relative z-10">
        
        {/* Main Display Card */}
        <motion.div
          id="greeting-card"
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 1.2, 
            ease: [0.16, 1, 0.3, 1] 
          }}
          className="w-full bg-[#0f0f0f] rounded-2xl border border-neutral-800/80 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] p-8 sm:p-10 md:p-14 text-center flex flex-col items-center justify-center min-h-[300px] sm:min-h-[350px] relative overflow-hidden"
        >
          {/* Audio State Pulse Indicator */}
          <div className="absolute top-6 right-6 flex items-center gap-2">
            {synthSupported ? (
              <button
                id="replay-voice-btn"
                onClick={handleReplay}
                className={`p-2 rounded-lg border transition-all duration-300 flex items-center justify-center cursor-pointer ${
                  isPlaying 
                    ? 'bg-blue-950/20 border-blue-500/40 text-blue-400' 
                    : 'bg-neutral-900 border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-700'
                }`}
                title="Replay Voice Guidance"
              >
                {isPlaying ? (
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Volume2 className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
            ) : (
              <div 
                className="p-2 rounded-lg border bg-neutral-900/30 border-neutral-900 text-neutral-700 cursor-not-allowed"
                title="Speech synthesis not supported by this browser"
              >
                <VolumeX className="w-4 h-4" />
              </div>
            )}
          </div>

          {/* Decorative Top Accent */}
          <motion.div
            id="flower-accent"
            animate={{ 
              scale: isPlaying ? [1, 1.25, 1] : [1, 1.1, 1],
              opacity: isPlaying ? [1, 0.6, 1] : [0.8, 1, 0.8]
            }}
            transition={{
              duration: isPlaying ? 1.5 : 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className={`w-2.5 h-2.5 rounded-full mb-6 sm:mb-8 transition-colors duration-300 ${
              isPlaying 
                ? 'bg-blue-400 shadow-[0_0_18px_rgba(96,165,250,0.8)]' 
                : 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]'
            }`}
          />

          {/* Animating the translation with AnimatePresence for seamless changes */}
          <div className="w-full min-h-[140px] flex flex-col items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLang.code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full flex flex-col items-center"
              >
                <h1
                  id="greeting-title"
                  dir={selectedLang.rtl ? 'rtl' : 'ltr'}
                  className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-4 sm:mb-6"
                >
                  {selectedLang.translation}
                </h1>

                <p
                  id="greeting-subtitle"
                  className="text-xs sm:text-sm text-neutral-400 font-sans tracking-wide max-w-sm leading-relaxed"
                >
                  {selectedLang.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            id="bottom-accent"
            initial={{ width: 0 }}
            animate={{ width: "32px" }}
            transition={{ delay: 0.3, duration: 1, ease: "easeInOut" }}
            className={`h-[1px] mt-6 sm:mt-10 transition-colors duration-300 ${
              isPlaying ? 'bg-blue-500/30' : 'bg-neutral-800'
            }`}
          />
        </motion.div>

        {/* Picker Title & Selector Panel */}
        <div className="w-full flex flex-col items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-600 font-bold">
            Select World Language
          </span>

          <div 
            id="language-picker"
            className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 w-full"
          >
            {LANGUAGES.map((lang) => {
              const isSelected = selectedLang.code === lang.code;
              return (
                <button
                  key={lang.code}
                  id={`lang-btn-${lang.code}`}
                  onClick={() => handleLangSelect(lang)}
                  className={`relative group flex flex-col items-center justify-center p-3 h-14 rounded-xl border text-center transition-all duration-300 cursor-pointer min-h-[56px] focus:outline-none ${
                    isSelected 
                      ? 'bg-neutral-900 border-neutral-700/80 text-white shadow-[0_4px_12px_rgba(0,0,0,0.3)]' 
                      : 'bg-[#0f0f0f] border-neutral-800/60 text-neutral-400 hover:text-white hover:border-neutral-700/50'
                  }`}
                >
                  {/* Native Name */}
                  <span className="text-[13px] font-semibold tracking-wide transition-colors duration-200">
                    {lang.nativeName}
                  </span>
                  {/* English Name translation */}
                  <span className="text-[9px] font-mono mt-0.5 text-neutral-500 group-hover:text-neutral-400 transition-colors duration-200">
                    {lang.name}
                  </span>

                  {/* Active selection pulse indicator */}
                  {isSelected && (
                    <motion.div
                      layoutId="active-indicator"
                      className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${
                        isPlaying ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]' : 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]'
                      }`}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}


