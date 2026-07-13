import React from 'react';
import { motion } from 'motion/react';
import { Coffee } from 'lucide-react';
import { SlideData, Language } from '../types';

interface SlideProps {
  slide: SlideData;
  lang: Language;
  parallaxOffset: { x: number; y: number };
}

export default function CoffeeSlide7({ slide, lang, parallaxOffset }: SlideProps) {
  const isRtl = lang === 'ar';

  return (
    <div className="relative w-full h-screen overflow-hidden bg-stone-950">
      {/* Parallax Background with Zoom Animation */}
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
          x: parallaxOffset.x * 0.8,
          y: parallaxOffset.y * 0.8,
        }}
      />
      
      {/* Dark Ambient Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/50 z-10" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60 z-10" />

      {/* Slide Content */}
      <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-8 md:p-16 max-w-[1440px] mx-auto w-full text-white text-left" dir="ltr">
        
        {/* Top bar with mini logo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 select-none justify-start"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-gold/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-gold">
            <Coffee className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-white">V60 &amp; Echo</span>
          <span className="text-[10px] sm:text-xs text-gold font-mono tracking-widest uppercase opacity-85 px-2.5 py-0.5 rounded border border-gold/30 bg-gold/5 flex items-center gap-1.5">
            INTEGRATION
            <span className="font-ruqaa text-[12px] sm:text-[13px] text-gold tracking-normal border-l border-gold/30 pl-1.5">تكامل فخم</span>
          </span>
        </motion.div>

        {/* Bottom Main Content Lockup */}
        <div className="mb-12 sm:mb-24 md:mb-16 max-w-2xl text-left">
          {/* Subtle separator line */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-[2px] bg-gold/70 mb-4 sm:mb-6"
          />

          {/* Golden rounded badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-gold/30 bg-black/50 backdrop-blur-md text-gold text-[10px] sm:text-[11px] font-mono tracking-[0.2em] uppercase mb-3 sm:mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            {slide.categoryEn}
            <span className="font-ruqaa text-[11px] sm:text-[12px] text-gold/70 pl-2 border-l border-gold/30 lowercase">{slide.categoryAr}</span>
          </motion.div>

          {/* Huge Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, type: 'spring' }}
            className="font-serif text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-gold gold-shadow mb-2 sm:mb-4 leading-tight"
          >
            {slide.titleEn}
          </motion.h1>

          {/* Luxury Subtitle */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-white/95 text-lg sm:text-xl md:text-2xl font-ruqaa tracking-wide max-w-2xl leading-relaxed mb-4 sm:mb-6"
          >
            {slide.subtitleAr}
          </motion.p>

          {/* Elegant tiny line metadata with Ruqaa */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] text-white/50 font-ruqaa"
          >
            <span>EST. 2026</span>
            <span className="w-1 h-1 bg-gold/40 rounded-full" />
            <span className="text-gold">رقي وتناغم فخم</span>
            <span className="w-1 h-1 bg-gold/40 rounded-full" />
            <span>RIYADH • DUBAI • LONDON</span>
          </motion.div>

          {/* Poetic quote with Aref Ruqaa */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-5 sm:mt-6 border-gold/30 max-w-lg border-l pl-3 sm:pl-4 text-left"
          >
            <h4 className="font-ruqaa text-base sm:text-lg md:text-xl text-gold font-bold mb-1 leading-normal">
              تآلف القلوب · متعة المذاق
            </h4>
            <p className="font-ruqaa text-[12px] sm:text-[14px] text-stone-300 leading-relaxed font-light">
              لأن العائلة هي أغلى ما نملك، صممنا لكم هذا الصرح لتقضوا أسعد الأوقات بين فخامة اللحظة ومرح الاستكشاف للأطفال.
            </p>
          </motion.div>
        </div>

        {/* Bottom Right Collection Tag */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="absolute bottom-8 md:bottom-16 right-8 md:right-16 text-right font-mono text-xs text-white/55"
        >
          <div className="flex items-center gap-2 justify-end">
            <span className="font-ruqaa text-[12px] text-gold/80">تناغم العيش</span>
            <span className="text-gold tracking-[0.1em]">07 // COEXISTENCE</span>
          </div>
          <p className="tracking-widest mt-1 uppercase text-[10px]">COLLECTION 2026</p>
        </motion.div>
      </div>

      {/* Corner borders for luxury touch */}
      <div className="absolute top-12 left-12 w-16 h-16 border-t border-l border-gold/15 pointer-events-none hidden md:block z-20" />
      <div className="absolute top-12 right-12 w-16 h-16 border-t border-r border-gold/15 pointer-events-none hidden md:block z-20" />
      <div className="absolute bottom-12 left-12 w-16 h-16 border-b border-l border-gold/15 pointer-events-none hidden md:block z-20" />
      <div className="absolute bottom-12 right-12 w-16 h-16 border-b border-r border-gold/15 pointer-events-none hidden md:block z-20" />
    </div>
  );
}
