import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SLIDES } from './data';
import { Language } from './types';
import CoffeeSlide1 from './components/CoffeeSlide1';
import CoffeeSlide2 from './components/CoffeeSlide2';
import CoffeeSlide3 from './components/CoffeeSlide3';
import CoffeeSlide4 from './components/CoffeeSlide4';
import CoffeeSlide5 from './components/CoffeeSlide5';
import CoffeeSlide6 from './components/CoffeeSlide6';
import CoffeeSlide7 from './components/CoffeeSlide7';
import { ChevronLeft, ChevronRight, Globe, Play, Pause } from 'lucide-react';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [isPlaying, setIsPlaying] = useState(true);
  const [slideDuration] = useState(8000); // 8 seconds autoplay as requested
  const [progress, setProgress] = useState(0);
  const [lang, setLang] = useState<Language>('en'); // Default to English only as requested
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });

  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const progressAccumulatorRef = useRef(0);

  // Parallax Effect Mouse Move handler
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      setParallaxOffset({ x: x * -12, y: y * -12 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Slide navigation callbacks
  const handleNext = useCallback(() => {
    setDirection('forward');
    setProgress(0);
    progressAccumulatorRef.current = 0;
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection('backward');
    setProgress(0);
    progressAccumulatorRef.current = 0;
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const handleSelectSlide = useCallback((index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 'forward' : 'backward');
    setProgress(0);
    progressAccumulatorRef.current = 0;
    setCurrentIndex(index);
  }, [currentIndex]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  // Autoplay real-time linear progress bar charging logic
  useEffect(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }

    if (!isPlaying) {
      return;
    }

    const intervalTime = 50; 
    const progressStep = (intervalTime / slideDuration) * 100;

    progressIntervalRef.current = setInterval(() => {
      progressAccumulatorRef.current += progressStep;
      if (progressAccumulatorRef.current >= 100) {
        progressAccumulatorRef.current = 0;
        setProgress(0);
        handleNext();
      } else {
        setProgress(progressAccumulatorRef.current);
      }
    }, intervalTime);

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying, slideDuration, handleNext]);

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (lang === 'ar') {
          handlePrev();
        } else {
          handleNext();
        }
      } else if (e.key === 'ArrowLeft') {
        if (lang === 'ar') {
          handleNext();
        } else {
          handlePrev();
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        handleTogglePlay();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lang, handleNext, handlePrev, handleTogglePlay]);

  // Premium Framer Motion Transition Variants (Optimized Cinematic Cross-fade with scale)
  const slideVariants = {
    initial: {
      opacity: 0,
      scale: 1.01,
    },
    active: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.35,
        ease: 'easeOut',
      }
    },
    exit: {
      opacity: 0,
      scale: 0.99,
      transition: {
        duration: 0.25,
        ease: 'easeIn',
      }
    }
  };

  const activeSlide = SLIDES[currentIndex];
  const isRtl = lang === 'ar';
  const ruqaaKeywords = ["أصالة", "روائع", "سكينة", "مذاق", "وئام", "تكامل", "إتقان"];

  return (
    <div className="relative w-screen h-screen bg-stone-950 text-white font-sans overflow-hidden select-none">
      
      {/* Background Micro Parallax Canvas */}
      <div className="absolute inset-0 z-0 overflow-hidden w-full h-full pointer-events-none">
        <div 
          className="w-full h-full bg-cover bg-center opacity-10 blur-xl scale-110 transition-transform duration-500"
          style={{ backgroundImage: `url(${activeSlide.bgImage})` }}
        />
      </div>

      {/* Main Slide Carousel stage */}
      <main className="relative w-full h-full z-10">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="initial"
            animate="active"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            {currentIndex === 0 && (
              <CoffeeSlide1 
                slide={activeSlide} 
                lang={lang} 
                parallaxOffset={parallaxOffset} 
              />
            )}
            {currentIndex === 1 && (
              <CoffeeSlide2 
                slide={activeSlide} 
                lang={lang} 
                parallaxOffset={parallaxOffset} 
              />
            )}
            {currentIndex === 2 && (
              <CoffeeSlide3 
                slide={activeSlide} 
                lang={lang} 
                parallaxOffset={parallaxOffset} 
              />
            )}
            {currentIndex === 3 && (
              <CoffeeSlide6 
                slide={activeSlide} 
                lang={lang} 
                parallaxOffset={parallaxOffset} 
              />
            )}
            {currentIndex === 4 && (
              <CoffeeSlide4 
                slide={activeSlide} 
                lang={lang} 
                parallaxOffset={parallaxOffset} 
              />
            )}
            {currentIndex === 5 && (
              <CoffeeSlide7 
                slide={activeSlide} 
                lang={lang} 
                parallaxOffset={parallaxOffset} 
              />
            )}
            {currentIndex === 6 && (
              <CoffeeSlide5 
                slide={activeSlide} 
                lang={lang} 
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 8s Autoplay Micro Progress Bar (At the top of the screen) */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 z-40">
        <div 
          className="h-full bg-gold transition-all duration-75 ease-linear shadow-[0_0_8px_#D4AF37]"
          style={{ 
            width: `${progress}%`,
            transitionDuration: isPlaying ? '50ms' : '0ms'
          }}
        />
      </div>

      {/* Invisible Screen-Edge Click zones to switch slides instantly by tapping left or right */}

      {/* Ultra-luxury Interactive Side Navigation Overlay (Replaces the bottom bar) */}
      <div 
        className={`fixed top-[32%] -translate-y-1/2 z-40 flex flex-col gap-[3px] md:gap-[4px] ${
          isRtl ? 'right-6 md:right-10' : 'left-6 md:left-10'
        }`}
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={slide.id}
              onClick={() => handleSelectSlide(idx)}
              className="group flex items-center gap-4 focus:outline-none text-left relative py-0"
            >
              {/* Active Indicator & Line */}
              <div className="relative flex flex-col items-center justify-center w-6 h-6">
                <div 
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    isActive 
                      ? 'bg-gold scale-125 shadow-[0_0_8px_#D4AF37]' 
                      : 'bg-white/25 group-hover:bg-gold/60'
                  }`}
                />
                {isActive && (
                  <span className="absolute w-4 h-4 rounded-full border border-gold/40 animate-ping" />
                )}
              </div>

              {/* Text Label floating preview on hover */}
              <div 
                className={`flex flex-col text-stone-400 group-hover:text-white transition-all duration-300 ${
                  isRtl ? 'items-end' : 'items-start'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] tracking-widest text-gold/60 group-hover:text-gold transition-colors">
                    0{idx + 1}
                  </span>
                  <span className="font-ruqaa text-[11px] text-stone-400/80 group-hover:text-gold transition-colors font-normal">
                    {ruqaaKeywords[idx]}
                  </span>
                </div>
                <span className={`text-[11px] font-sans font-medium uppercase tracking-[0.15em] max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap hidden sm:inline-block ${
                  isRtl ? 'mr-1' : 'ml-1'
                }`}>
                  {lang === 'ar' ? slide.categoryAr : slide.categoryEn}
                </span>
              </div>
            </button>
          );
        })}
      </div>



    </div>
  );
}
