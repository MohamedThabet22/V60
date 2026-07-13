import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Gamepad2, HeartHandshake } from 'lucide-react';
import { SlideData, Language } from '../types';
import { TECHNICAL_DATA } from '../data';

interface SlideProps {
  slide: SlideData;
  lang: Language;
  parallaxOffset: { x: number; y: number };
}

export default function CoffeeSlide4({ slide, lang, parallaxOffset }: SlideProps) {
  const isRtl = lang === 'ar';
  const info = TECHNICAL_DATA;

  // Features customized for the "Perfect Balance" family concept
  const familyFeatures = [
    {
      icon: <Coffee className="w-3.5 h-3.5" />,
      titleEn: "Adult Retreat",
      titleAr: "ملاذ البالغين",
      descEn: "Premium specialty V60 coffee served in a quiet, sophisticated atmosphere.",
      descAr: "متعة تذوق القهوة المختصة الفاخرة V60 في أجواء تسودها السكينة والرفاهية."
    },
    {
      icon: <Gamepad2 className="w-3.5 h-3.5" />,
      titleEn: "Enriching Child Play",
      titleAr: "لعب هادف وتفاعلي",
      descEn: "Safe, creative play area for children under expert supervision.",
      descAr: "منطقة ترفيهية تفاعلية آمنة للأطفال بإشراف كوادر متخصصة."
    },
    {
      icon: <HeartHandshake className="w-3.5 h-3.5" />,
      titleEn: "Flawless Coexistence",
      titleAr: "تعايش مثالي متناغم",
      descEn: "Clear visual line of sight with state-of-the-art acoustic division.",
      descAr: "رؤية بصرية واضحة تتيح الاطمئنان على طفلك مع عزل صوتي مبتكر."
    }
  ];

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
      <div className={`absolute inset-0 z-20 flex flex-col justify-end p-3 sm:p-5 md:p-8 max-w-[1440px] mx-auto w-full text-white ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="mb-4 sm:mb-8 md:mb-6 w-full max-w-2xl">
          {/* Top Brand Identity Mini-Lockup */}
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? 15 : -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 mb-1.5 sm:mb-2"
          >
            <span className="h-[1px] w-6 bg-gold/50" />
            <p className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.2em] font-semibold text-gold flex items-center gap-1.5">
              {isRtl ? slide.categoryAr : slide.categoryEn}
              <span className="font-ruqaa text-[9px] sm:text-[10px] text-gold/90 normal-case tracking-normal border-l border-gold/30 pl-1.5">وئام</span>
            </p>
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gold gold-shadow tracking-tight mb-1.5 leading-tight"
          >
            {isRtl ? slide.titleAr : slide.titleEn}
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-[10px] sm:text-[11px] md:text-xs text-stone-200/85 italic tracking-wide max-w-lg font-light mb-2.5 leading-relaxed"
          >
            {isRtl ? slide.subtitleAr : slide.subtitleEn}
          </motion.p>

          {/* Subtle floating keywords with Ruqaa */}
          <motion.div 
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center gap-2 mb-3 md:mb-4 text-[8px] text-white/35 tracking-wider font-mono uppercase"
          >
            <span>FAMILY BOND</span>
            <span className="w-1 h-1 bg-gold/30 rounded-full" />
            <span className="font-ruqaa text-[9px] text-gold/60 normal-case tracking-normal">دفء العائلة</span>
            <span className="w-1 h-1 bg-gold/30 rounded-full" />
            <span>SHARED MOMENTS</span>
          </motion.div>

          {/* Three Decorative Features tailored for family balance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3 pt-2.5 border-t border-white/10 max-w-xl">
            {familyFeatures.map((feat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 + index * 0.12 }}
                className="flex items-center gap-2.5 text-white/80 group bg-black/40 backdrop-blur-md p-1.5 sm:p-2 rounded-md border border-white/5 hover:border-gold/25 hover:bg-black/55 transition-all duration-300"
              >
                <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center border border-gold/15 text-gold shrink-0 transition-transform duration-300 group-hover:scale-105">
                  {feat.icon}
                </div>
                <div>
                  <h4 className="font-serif text-[10px] md:text-[11px] font-semibold text-gold tracking-wide mb-0.5">
                    {isRtl ? feat.titleAr : feat.titleEn}
                  </h4>
                  <p className="font-sans text-[8px] md:text-[9px] text-stone-300/75 leading-relaxed font-light">
                    {isRtl ? feat.descAr : feat.descEn}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
