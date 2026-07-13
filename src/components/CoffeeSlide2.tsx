import React from 'react';
import { motion } from 'motion/react';
import { SlideData, Language } from '../types';
import { COMMON_TRANSLATIONS } from '../data';

interface SlideProps {
  slide: SlideData;
  lang: Language;
  parallaxOffset: { x: number; y: number };
}

export default function CoffeeSlide2({ slide, lang, parallaxOffset }: SlideProps) {
  const isRtl = lang === 'ar';
  const t = COMMON_TRANSLATIONS;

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
          x: parallaxOffset.x * 0.7,
          y: parallaxOffset.y * 0.7,
        }}
      />
      
      {/* Dynamic dark gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/60 z-10" />

      {/* Slide Content Header and Main Title */}
      <div className={`absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-8 md:p-16 max-w-[1440px] mx-auto w-full text-white`} dir={isRtl ? 'rtl' : 'ltr'}>
        {/* Floating Header */}
        <header className="w-full flex justify-between items-center bg-transparent">
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white cursor-default flex items-center gap-2"
          >
            <span className="text-gold">V60</span>
            <span className="text-white/40 text-sm">×</span>
            <span className="text-stone-300 font-sans text-base sm:text-lg font-medium">Echo Kids</span>
          </motion.div>

          <nav className="hidden md:flex gap-8 items-center">
            {['mission', 'experience', 'discovery', 'contact'].map((item, idx) => (
              <motion.a
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                href={`#${item}`}
                onClick={(e) => e.preventDefault()}
                className="font-sans text-xs tracking-[0.12em] uppercase text-white/70 hover:text-gold transition-colors duration-300"
              >
                {t[item as keyof typeof t][lang]}
              </motion.a>
            ))}
          </nav>
        </header>

        {/* Content Box with visual left (or right for RTL) gold border */}
        <div className={`mb-12 sm:mb-24 md:mb-16 max-w-3xl ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className={`border-gold/80 pl-3 pr-3 sm:pl-6 sm:pr-6 ${isRtl ? 'border-r-4' : 'border-l-4'}`}>
            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="font-serif text-2xl sm:text-4xl md:text-5xl italic font-semibold text-gold gold-shadow tracking-tight mb-2 sm:mb-3 leading-tight"
            >
              {isRtl ? slide.titleAr : slide.titleEn}
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-white/90 text-xs sm:text-sm md:text-lg font-sans tracking-wide max-w-2xl leading-relaxed font-light mb-2 sm:mb-3"
            >
              {isRtl ? slide.subtitleAr : slide.subtitleEn}
            </motion.p>

            {/* Elegant tiny line metadata with Ruqaa */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-2 sm:gap-3 text-[9px] sm:text-[10px] text-white/40 tracking-widest font-mono uppercase mb-3 sm:mb-4"
            >
              <span>CRAFTED BLEND</span>
              <span className="w-1 h-[1px] bg-gold/30" />
              <span className="font-ruqaa text-[10px] sm:text-[11px] text-gold/70 normal-case tracking-normal">فن الحرفية</span>
              <span className="w-1 h-[1px] bg-gold/30" />
              <span>SELECTED BEANS</span>
            </motion.div>

            {/* Poetic quote with Aref Ruqaa */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65 }}
              className={`mb-4 sm:mb-6 border-gold/30 max-w-xl ${isRtl ? 'border-r pr-3 sm:pr-4 text-right' : 'border-l pl-3 sm:pl-4 text-left'}`}
            >
              <h4 className="font-ruqaa text-sm sm:text-base md:text-lg text-gold font-bold mb-1 leading-normal">
                قهوة الطبيعة · نقاء الأصل
              </h4>
              <p className="font-ruqaa text-[11px] sm:text-[13px] text-stone-300 leading-relaxed font-light">
                اكتشف روعة القهوة العضوية الفاخرة.. حيث تلتقي قوى الطبيعة مع الفن.
              </p>
            </motion.div>

            {/* Decorative bottom element */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-6 flex items-center gap-3.5"
            >
              <div className="h-[1px] w-12 bg-gold/70" />
              <span className="font-sans text-[10px] text-gold/80 uppercase tracking-[0.35em] font-semibold flex items-center gap-2">
                {isRtl ? slide.categoryAr : slide.categoryEn}
                <span className="font-ruqaa text-[12px] text-gold/90 normal-case tracking-normal border-l border-gold/30 pl-2">روائع الابتكار</span>
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative corner borders */}
      <div className="absolute bottom-12 left-12 w-16 h-16 border-b border-l border-gold/15 pointer-events-none hidden md:block z-20" />
      <div className="absolute bottom-12 right-12 w-16 h-16 border-b border-r border-gold/15 pointer-events-none hidden md:block z-20" />
    </div>
  );
}
