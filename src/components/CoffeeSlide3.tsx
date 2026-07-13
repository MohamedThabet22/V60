import React from 'react';
import { motion } from 'motion/react';
import { Coffee, ShieldAlert, Sparkles, Users } from 'lucide-react';
import { SlideData, Language } from '../types';
import { TECHNICAL_DATA } from '../data';

interface SlideProps {
  slide: SlideData;
  lang: Language;
  parallaxOffset: { x: number; y: number };
}

export default function CoffeeSlide3({ slide, lang, parallaxOffset }: SlideProps) {
  const isRtl = lang === 'ar';
  const info = TECHNICAL_DATA;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-stone-950">
      {/* Background Image with parallax and zoom animation */}
      <motion.div 
        className="absolute inset-0 w-full h-full"
        animate={{
          scale: [1.03, 1.10, 1.03],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          backgroundImage: `url(${slide.bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          x: parallaxOffset.x * 0.6,
          y: parallaxOffset.y * 0.6,
        }}
      />
      
      {/* Heavy bottom-weighted atmospheric gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-900/40 to-black/35 z-10" />

      {/* Main Container */}
      <div className={`absolute inset-0 z-20 flex flex-col justify-end p-4 sm:p-8 md:p-16 max-w-[1440px] mx-auto w-full text-white ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="mb-12 sm:mb-24 md:mb-16 w-full max-w-4xl">
          {/* Top Brand Identity Mini-Lockup */}
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-3 sm:mb-4"
          >
            <span className="h-[1.5px] w-12 bg-gold/50" />
            <p className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-gold flex items-center gap-2">
              {isRtl ? slide.categoryAr : slide.categoryEn}
              <span className="font-ruqaa text-[11px] sm:text-[12px] text-gold/90 normal-case tracking-normal border-l border-gold/30 pl-2">سكينة</span>
            </p>
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-2xl sm:text-4xl md:text-5xl font-semibold text-gold gold-shadow tracking-tight mb-1.5 sm:mb-2 leading-tight"
          >
            {isRtl ? slide.titleAr : slide.titleEn}
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="font-sans text-xs sm:text-sm md:text-base text-stone-200/90 italic tracking-wide max-w-2xl font-light mb-3 sm:mb-4"
          >
            {isRtl ? slide.subtitleAr : slide.subtitleEn}
          </motion.p>

          {/* Subtle floating keywords with Ruqaa */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center gap-3 mb-6 text-[10px] text-white/40 tracking-widest font-mono uppercase"
          >
            <span>SERENITY BLEND</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold/40" />
            <span className="font-ruqaa text-[11px] text-gold/70 normal-case tracking-normal">راحة البال</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold/40" />
            <span>HARMONY SPACE</span>
          </motion.div>

          {/* Three Decorative Features from Brand Guidelines */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/10 max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex items-center gap-4 text-white/80 group bg-black/20 backdrop-blur-sm p-3 rounded-lg border border-white/5"
            >
              <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20 text-gold shrink-0">
                <Coffee className="w-4 h-4" />
              </div>
              <div>
                <span className="font-sans text-[11px] uppercase tracking-wider text-gold/90 font-bold block">
                  {isRtl ? "صنعة يدوية فاخرة" : "Artisanal Craft"}
                </span>
                <span className="text-[10px] text-stone-400 block mt-0.5">
                  {isRtl ? "أجود بذور البن المختصة" : "Finest graded beans"}
                </span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="flex items-center gap-4 text-white/80 group bg-black/20 backdrop-blur-sm p-3 rounded-lg border border-white/5"
            >
              <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20 text-gold shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="font-sans text-[11px] uppercase tracking-wider text-gold/90 font-bold block">
                  {isRtl ? "تصميم داخلي مبتكر" : "Curated Design"}
                </span>
                <span className="text-[10px] text-stone-400 block mt-0.5">
                  {isRtl ? "أثاث فاخر وإضاءة دافئة" : "Bespoke warm interiors"}
                </span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex items-center gap-4 text-white/80 group bg-black/20 backdrop-blur-sm p-3 rounded-lg border border-white/5"
            >
              <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20 text-gold shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="font-sans text-[11px] uppercase tracking-wider text-gold/90 font-bold block">
                  {isRtl ? "مساحات عائلية ثرية" : "Enriching Spaces"}
                </span>
                <span className="text-[10px] text-stone-400 block mt-0.5">
                  {isRtl ? "تجمع العائلة والألعاب بأمان" : "Perfect family atmosphere"}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Corners */}
      <div className="absolute top-12 left-12 w-16 h-16 border-t border-l border-gold/15 pointer-events-none hidden md:block z-20" />
      <div className="absolute bottom-12 right-12 w-16 h-16 border-b border-r border-gold/15 pointer-events-none hidden md:block z-20" />
    </div>
  );
}
