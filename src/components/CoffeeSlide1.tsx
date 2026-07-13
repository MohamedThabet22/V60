import React from 'react';
import { motion } from 'motion/react';
import { Coffee } from 'lucide-react';
import { SlideData, Language } from '../types';

interface SlideProps {
  slide: SlideData;
  lang: Language;
  parallaxOffset: { x: number; y: number };
}

export default function CoffeeSlide1({ slide, lang, parallaxOffset }: SlideProps) {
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/50 z-10" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60 z-10" />

      {/* Slide Content */}
      <div className={`absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-8 md:p-16 max-w-[1440px] mx-auto w-full text-white ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
        {/* Top bar with mini logo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 select-none"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-gold/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-gold">
            <Coffee className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-white">V60</span>
          <span className="text-[10px] sm:text-xs text-gold font-mono tracking-widest uppercase opacity-85 px-2 py-0.5 rounded border border-gold/30 bg-gold/5 flex items-center gap-1.5">
            SPECIALTY
            <span className="font-ruqaa text-[11px] sm:text-[12px] text-gold normal-case tracking-normal border-l border-gold/30 pl-1.5">أصالة</span>
          </span>
        </motion.div>

        {/* Bottom Main Content Lockup */}
        <div className="mb-12 sm:mb-24 md:mb-16 max-w-2xl">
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
            {isRtl ? slide.categoryAr : slide.categoryEn}
          </motion.div>

          {/* Huge Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, type: 'spring' }}
            className="font-serif text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-gold gold-shadow mb-2 sm:mb-3 leading-tight"
          >
            {isRtl ? slide.titleAr : slide.titleEn}
          </motion.h1>

          {/* Luxury Subtitle */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-white/80 text-xs sm:text-sm md:text-base font-light tracking-[0.08em] uppercase max-w-lg leading-relaxed mb-3 sm:mb-4"
          >
            {isRtl ? slide.subtitleAr : slide.subtitleEn}
          </motion.p>

          {/* Elegant tiny line metadata with Ruqaa */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex items-center gap-2 sm:gap-3 text-[9px] sm:text-[10px] text-white/40 tracking-widest font-mono uppercase"
          >
            <span>EST. 2026</span>
            <span className="w-1 h-1 bg-gold/40 rounded-full" />
            <span className="font-ruqaa text-[10px] sm:text-[11px] text-gold/70 normal-case tracking-normal">المذاق الفريد</span>
            <span className="w-1 h-1 bg-gold/40 rounded-full" />
            <span>PREMIUM ESPRESSO</span>
          </motion.div>

          {/* Poetic quote with Aref Ruqaa */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className={`mt-4 sm:mt-6 border-gold/30 max-w-lg ${isRtl ? 'border-r pr-3 sm:pr-4 text-right' : 'border-l pl-3 sm:pl-4 text-left'}`}
          >
            <h4 className="font-ruqaa text-sm sm:text-base md:text-lg text-gold font-bold mb-1 leading-normal">
              فنّ الإتقان · أصالة الضيافة
            </h4>
            <p className="font-ruqaa text-[11px] sm:text-[13px] text-stone-300 leading-relaxed font-light">
              خلف كل كوب حكاية إتقان.. تجربة فريدة مع أمهر صناع القهوة في أجواء ساحرة.
            </p>
          </motion.div>
        </div>

        {/* Bottom Right Collection Tag */}
        <motion.div 
          initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className={`absolute bottom-8 md:bottom-16 ${isRtl ? 'left-8 md:left-16' : 'right-8 md:right-16'} text-right font-mono text-xs text-white/55`}
        >
          <div className="flex items-center gap-2 justify-end">
            <span className="font-ruqaa text-[12px] text-gold/80">إشراقة المذاق</span>
            <span className="text-gold tracking-[0.1em]">01 // DISCOVERY</span>
          </div>
          <p className="tracking-widest mt-1 uppercase text-[10px]">COLLECTION 2026</p>
        </motion.div>
      </div>

      {/* Corner borders for luxury touch */}
      <div className="absolute top-12 left-12 w-16 h-16 border-t border-l border-gold/15 pointer-events-none hidden md:block z-20" />
      <div className="absolute top-12 right-12 w-16 h-16 border-t border-r border-gold/15 pointer-events-none hidden md:block z-20" />
    </div>
  );
}
