import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ruler, ShieldCheck, VolumeX, Sun, FileText, X, Info } from 'lucide-react';
import { SlideData, Language } from '../types';
import { TECHNICAL_DATA } from '../data';

interface SlideProps {
  slide: SlideData;
  lang: Language;
}

export default function CoffeeSlide5({ slide, lang }: SlideProps) {
  const isRtl = lang === 'ar';
  const info = TECHNICAL_DATA;
  const [activeMetric, setActiveMetric] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'blueprint' | 'specs'>('blueprint');
  const [isBlueprintDark, setIsBlueprintDark] = useState(true);

  const getMetricDetails = (key: string) => {
    switch (key) {
      case 'v60':
        return {
          title: isRtl ? "تفاصيل مساحة مقهى V60" : "V60 Specialty Coffee Cafe Area",
          desc: isRtl 
            ? "مساحة مخصصة لتحضير وتقديم القهوة المختصة بأعلى معايير الحرفية. تشمل ركن باريستا مجهز بآلات إسبريسو متطورة ومقاعد فاخرة مريحة مصممة بعناية فائقة لراحة رواد المقهى البالغين."
            : "A custom space designed for brewing and serving premium specialty coffee with outstanding craftsmanship. Features an advanced barista bar, top-notch espresso machines, and luxurious, comfortable seating optimized for adults.",
          size: "120 m²"
        };
      case 'echo':
        return {
          title: isRtl ? "تفاصيل منطقة إيكو للأطفال" : "Echo Kids Discovery Zone",
          desc: isRtl 
            ? "منطقة ترفيهية تفاعلية آمنة للأطفال من عمر 2 إلى 10 سنوات، صُممت لتحفيز الاستكشاف واللعب الحركي والذهني الذكي بأعلى معايير السلامة وبأشراف كوادر متخصصة."
            : "An interactive, safe discovery zone designed for kids aged 2-10 years. Promotes physical activity, learning, and smart play under the strict guidance of professional supervisors and maximum safety protocols.",
          size: "180 m²"
        };
      case 'total':
        return {
          title: isRtl ? "إجمالي مساحة المجمع المشترك" : "Total Joint Facility Area",
          desc: isRtl 
            ? "التكامل المثالي بين الفخامة واللعب الهادف بمساحة 300 متر مربع. يوفر ممرًا انسيابيًا متناغمًا يفصل بين متعة القهوة الهادئة ومغامرة الاستكشاف الحيوية للأطفال دون تشويش أو تداخل صوتي."
            : "A seamless integration of luxury and active play spanning a total of 300 square meters. Delivers a perfectly harmonized spatial workflow separating quiet coffee enjoyment from energetic child-play.",
          size: "300 m²"
        };
      default:
        return null;
    }
  };

  const metricDetails = activeMetric ? getMetricDetails(activeMetric) : null;

  return (
    <div className="relative w-full min-h-screen lg:h-screen bg-stone-950 text-stone-100 overflow-y-auto lg:overflow-hidden flex flex-col justify-between p-4 sm:p-6 md:p-8 lg:p-10 pb-16 lg:pb-8" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Immersive subtle blueprint grid background animation */}
      <motion.div 
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06]"
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          backgroundImage: `url(${slide.bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'invert(1) brightness(0.8)'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-950/90 to-stone-950 pointer-events-none z-0" />
      
      {/* Dynamic Modal / Alert for interactive metrics */}
      <AnimatePresence>
        {activeMetric && metricDetails && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-stone-900/90 border border-gold/40 relative text-stone-100 rounded-lg shadow-2xl p-5 max-w-sm w-full backdrop-blur-xl"
            >
              <button 
                onClick={() => setActiveMetric(null)}
                className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} text-stone-400 hover:text-white hover:rotate-90 transition-all duration-300`}
              >
                <X className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-2.5 mb-3.5">
                <div className="w-9 h-9 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                  <Ruler className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm md:text-base font-bold text-white leading-tight">{metricDetails.title}</h3>
                  <span className="text-[10px] text-gold font-mono tracking-widest uppercase font-semibold">{metricDetails.size}</span>
                </div>
              </div>
              <p className="text-stone-300 text-[11px] sm:text-xs leading-relaxed mb-5">
                {metricDetails.desc}
              </p>
              <button 
                onClick={() => setActiveMetric(null)}
                className="w-full bg-gold hover:bg-gold-light text-stone-950 font-sans text-[10px] uppercase tracking-wider py-2 rounded font-bold transition-all duration-200"
              >
                {isRtl ? "موافق" : "Close Details"}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header section */}
      <header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-2.5 border-b border-stone-800 pb-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-gold font-sans font-bold tracking-[0.25em] text-[9px] uppercase flex items-center gap-1.5">
              {isRtl ? slide.categoryAr : slide.categoryEn}
              <span className="font-ruqaa text-[11px] text-gold/90 normal-case tracking-normal border-l border-gold/30 pl-1.5">إتقان هندسي</span>
            </span>
            <div className="h-[1px] w-8 bg-gold/40" />
          </div>
          <h1 className="font-serif text-lg md:text-2xl lg:text-3xl font-semibold tracking-tight text-white italic leading-none">
            {isRtl ? "المخطط المعماري" : "Engineering Layout"} <span className="font-normal not-italic text-stone-400">{isRtl ? "والهوية البصرية" : "& Visual Identity"}</span>
          </h1>
        </div>
        <div className={`text-stone-300 flex flex-col ${isRtl ? 'md:items-start text-right' : 'md:items-end text-left'}`}>
          <h2 className="font-serif text-xs md:text-base font-bold tracking-wider text-gold">V60 &amp; ECHO KIDS</h2>
          <p className="font-mono text-[7px] text-stone-500 tracking-widest mt-0.5 uppercase">REF: PL-2026-LAYOUT-05</p>
          <div className="flex items-center gap-1 mt-0.5 opacity-80">
            <span className="font-ruqaa text-[11px] text-stone-400">منظور دقيق</span>
            <span className="text-[7px] text-stone-500 font-mono tracking-widest uppercase">/ REAL SCALE</span>
          </div>
        </div>
      </header>

      {/* Mobile-only Segmented Tab Switcher */}
      <div className="relative z-10 flex lg:hidden w-full bg-stone-900/60 p-0.5 rounded-md my-1.5 border border-white/5">
        <button
          onClick={() => setActiveTab('blueprint')}
          className={`flex-1 text-center py-1.5 text-[10px] font-semibold tracking-wider uppercase rounded transition-all duration-300 ${
            activeTab === 'blueprint' 
              ? 'bg-gold text-stone-950 shadow-sm font-bold' 
              : 'text-stone-400 hover:text-white'
          }`}
        >
          {isRtl ? "المخطط العام" : "Blueprint Plan"}
        </button>
        <button
          onClick={() => setActiveTab('specs')}
          className={`flex-1 text-center py-1.5 text-[10px] font-semibold tracking-wider uppercase rounded transition-all duration-300 ${
            activeTab === 'specs' 
              ? 'bg-gold text-stone-950 shadow-sm font-bold' 
              : 'text-stone-400 hover:text-white'
          }`}
        >
          {isRtl ? "المساحات والمواصفات" : "Specs & Areas"}
        </button>
      </div>

      {/* Main content grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 xl:gap-8 flex-grow my-2 lg:my-4 lg:overflow-hidden">
        
        {/* Left Column: Metrics & Area distribution */}
        <div className={`lg:col-span-4 flex flex-col justify-between gap-4 py-0.5 lg:overflow-y-auto pr-1 ${
          activeTab === 'specs' ? 'flex' : 'hidden lg:flex'
        }`}>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 border-b border-stone-800 pb-1.5">
              <Ruler className="w-3 h-3 text-gold shrink-0" />
              <h3 className="font-sans text-[9px] uppercase tracking-widest font-bold text-gold">
                {isRtl ? info.distributionAr : info.distributionEn}
              </h3>
            </div>
            
            <div className="space-y-2">
              {/* V60 Cafe Area Card */}
              <div 
                onClick={() => setActiveMetric('v60')}
                className="group cursor-pointer p-2 rounded border border-white/5 hover:border-gold/30 hover:bg-stone-900/75 transition-all duration-300 bg-stone-900/40"
              >
                <div className="flex justify-between items-baseline">
                  <div>
                    <p className="text-[7px] uppercase tracking-wider text-stone-400 font-semibold mb-0.5">
                      {isRtl ? info.v60AreaAr : info.v60AreaEn}
                    </p>
                    <p className="font-serif text-[11px] sm:text-xs md:text-sm text-white font-semibold group-hover:text-gold transition-colors duration-300">
                      {isRtl ? info.specialtyCoffeeAr : info.specialtyCoffeeEn}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base md:text-lg font-serif text-gold italic font-light">120 <span className="text-[9px] not-italic font-sans opacity-60">m²</span></span>
                    <span className="block text-[6px] text-gold uppercase tracking-wider font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">{isRtl ? "تفاصيل" : "details"}</span>
                  </div>
                </div>
                <div className="h-[1px] w-full bg-stone-800/30 mt-1" />
              </div>

              {/* Echo Kids Zone Card */}
              <div 
                onClick={() => setActiveMetric('echo')}
                className="group cursor-pointer p-2 rounded border border-white/5 hover:border-gold/30 hover:bg-stone-900/75 transition-all duration-300 bg-stone-900/40"
              >
                <div className="flex justify-between items-baseline">
                  <div>
                    <p className="text-[7px] uppercase tracking-wider text-stone-400 font-semibold mb-0.5">
                      {isRtl ? info.echoZoneAr : info.echoZoneEn}
                    </p>
                    <p className="font-serif text-[11px] sm:text-xs md:text-sm text-white font-semibold group-hover:text-gold transition-colors duration-300">
                      {isRtl ? info.discoveryZoneAr : info.discoveryZoneEn}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base md:text-lg font-serif text-gold italic font-light">180 <span className="text-[9px] not-italic font-sans opacity-60">m²</span></span>
                    <span className="block text-[6px] text-gold uppercase tracking-wider font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">{isRtl ? "تفاصيل" : "details"}</span>
                  </div>
                </div>
                <div className="h-[1px] w-full bg-stone-800/30 mt-1" />
              </div>

              {/* Highlighted box total */}
              <div 
                onClick={() => setActiveMetric('total')}
                className="bg-gold/10 border border-gold/30 pt-2 pb-2.5 px-3 rounded relative overflow-hidden shadow-sm cursor-pointer hover:bg-gold/15 transition-all duration-300 group"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gold" />
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-sans tracking-[0.12em] text-[7px] text-white/70 font-bold uppercase block mb-0.5">
                      {isRtl ? info.totalAreaAr : info.totalAreaEn}
                    </span>
                    <span className="text-[7px] text-gold tracking-wider uppercase font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {isRtl ? "انقر لمعرفة المزايا المشتركة" : "click for joint benefits"}
                    </span>
                  </div>
                  <span className="text-xl font-serif text-gold font-bold">300 <span className="text-[9px] italic opacity-85">m²</span></span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical specifications list */}
          <div className="border-t border-stone-800 pt-2">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-3 h-3 text-gold shrink-0" />
              <h3 className="font-sans text-[9px] uppercase tracking-widest font-bold text-gold">
                {isRtl ? info.specsAr : info.specsEn}
              </h3>
            </div>
            <dl className="space-y-1 text-[10px] sm:text-[11px]">
              <div className="flex justify-between items-start py-1 border-b border-stone-800">
                <dt className="text-stone-400 font-medium">{isRtl ? info.locationAr : info.locationEn}</dt>
                <dd className="font-semibold text-stone-200 text-right max-w-[150px]">{isRtl ? info.locationValAr : info.locationValEn}</dd>
              </div>
              <div className="flex justify-between items-start py-1 border-b border-stone-800">
                <dt className="text-stone-400 font-medium">{isRtl ? info.conceptAr : info.conceptEn}</dt>
                <dd className="font-semibold text-stone-200 text-right">{isRtl ? info.conceptValAr : info.conceptValEn}</dd>
              </div>
              <div className="flex justify-between items-start py-1 border-b border-stone-800">
                <dt className="text-stone-400 font-medium">{isRtl ? info.hoursAr : info.hoursEn}</dt>
                <dd className="font-mono font-semibold text-stone-200 text-right">{isRtl ? info.hoursValAr : info.hoursValEn}</dd>
              </div>
              <div className="flex justify-between items-start py-1">
                <dt className="text-stone-400 font-medium">{isRtl ? info.audienceAr : info.audienceEn}</dt>
                <dd className="font-semibold text-stone-200 text-right italic max-w-[150px] leading-relaxed">{isRtl ? info.audienceValAr : info.audienceValEn}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Column: Architectural blueprint image & highlights */}
        <div className={`lg:col-span-8 flex flex-col justify-between gap-4 lg:overflow-hidden ${
          activeTab === 'blueprint' ? 'flex' : 'hidden lg:flex'
        }`}>
          <div className="relative flex-grow flex items-center justify-center bg-stone-900/30 p-3 rounded-lg border border-white/10 overflow-hidden group/blueprint min-h-[260px] sm:min-h-[340px] md:min-h-[440px] lg:h-full lg:min-h-0">
            
            {/* Visual Frame Decorators */}
            <div className="absolute -inset-1 border border-white/5 rounded pointer-events-none" />
            <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t border-l border-gold/30 pointer-events-none" />
            <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b border-r border-gold/30 pointer-events-none" />
            
            <img 
              alt="V60 Cafe and Echo Kids Master Architectural General Layout Map" 
              className={`max-h-[240px] sm:max-h-[340px] md:max-h-[440px] lg:max-h-[480px] xl:max-h-[560px] w-auto object-contain rounded transition-all duration-700 ease-out group-hover/blueprint:scale-[1.02] ${
                isBlueprintDark ? '' : 'bg-white p-2.5 shadow-xl'
              }`}
              style={{
                filter: isBlueprintDark ? 'invert(0.92) hue-rotate(180deg) brightness(0.9) contrast(1.25)' : 'none'
              }}
              src={slide.bgImage}
            />
            
            {/* Floating Blueprint Badge */}
            <div className={`absolute top-2.5 ${isRtl ? 'left-2.5' : 'right-2.5'} flex items-center gap-2 z-30`}>
              <button
                onClick={() => setIsBlueprintDark(!isBlueprintDark)}
                className="bg-stone-950/90 hover:bg-stone-900 text-gold border border-gold/30 px-2.5 py-1 rounded text-[8px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 shadow-lg active:scale-95"
              >
                <span>{isBlueprintDark ? (isRtl ? "المخطط الورقي" : "Paper Mode") : (isRtl ? "المخطط الرقمي" : "Digital Mode")}</span>
              </button>
              <span className="bg-gold text-stone-950 px-2 py-1 text-[8px] font-bold tracking-[0.15em] uppercase rounded shadow-md">
                {isRtl ? info.masterPlanBadgeAr : info.masterPlanBadgeEn}
              </span>
            </div>

            {/* Micro Interaction Tooltip indicator */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-sm px-3 py-1 rounded text-[8px] text-white flex items-center gap-1.5 opacity-0 group-hover/blueprint:opacity-100 transition-opacity duration-300 z-20">
              <Info className="w-3 h-3 text-gold" />
              <span>{isRtl ? "مخطط هندسي حقيقي معتمد" : "Official engineered floor layout plan"}</span>
            </div>
          </div>

          {/* Bottom Features highlights block */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mt-0.5">
            <div className="bg-stone-900/40 border border-white/5 p-2 rounded hover:border-gold/25 transition-all duration-300">
              <div className="flex items-center gap-1 mb-1 text-gold">
                <ShieldCheck className="w-3 h-3 text-gold shrink-0" />
                <p className="font-bold text-[7px] uppercase tracking-wider">{isRtl ? info.safetyTitleAr : info.safetyTitleEn}</p>
              </div>
              <p className="text-[9px] sm:text-[10px] leading-relaxed text-stone-300 font-medium">
                {isRtl ? info.safetyDescAr : info.safetyDescEn}
              </p>
            </div>

            <div className="bg-stone-900/40 border border-white/5 p-2 rounded hover:border-gold/25 transition-all duration-300">
              <div className="flex items-center gap-1 mb-1 text-gold">
                <VolumeX className="w-3 h-3 text-gold shrink-0" />
                <p className="font-bold text-[7px] uppercase tracking-wider">{isRtl ? info.acousticTitleAr : info.acousticTitleEn}</p>
              </div>
              <p className="text-[9px] sm:text-[10px] leading-relaxed text-stone-300 font-medium">
                {isRtl ? info.acousticDescAr : info.acousticDescEn}
              </p>
            </div>

            <div className="bg-stone-900/40 border border-white/5 p-2 rounded hover:border-gold/25 transition-all duration-300">
              <div className="flex items-center gap-1 mb-1 text-gold">
                <Sun className="w-3 h-3 text-gold shrink-0" />
                <p className="font-bold text-[7px] uppercase tracking-wider">{isRtl ? info.lightingTitleAr : info.lightingTitleEn}</p>
              </div>
              <p className="text-[9px] sm:text-[10px] leading-relaxed text-stone-300 font-medium">
                {isRtl ? info.lightingDescAr : info.lightingDescEn}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Footer */}
      <footer className="relative z-10 pt-4 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-stone-500 font-medium select-none">
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-center md:text-left">
          <span className="uppercase text-stone-400 font-bold">V60 COFFEE &amp; ECHO KIDS 2026 ©</span>
          <span className="uppercase">{isRtl ? info.propertyAr : info.propertyEn}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="uppercase font-bold text-gold tracking-widest">{isRtl ? info.confidentialAr : info.confidentialEn}</span>
          <div className="w-12 h-[1px] bg-gold" />
          <span className="font-bold text-gold tracking-wider">{isRtl ? info.pageAr : info.pageEn}</span>
        </div>
      </footer>
    </div>
  );
}
