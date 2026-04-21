import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const { content } = useLanguage();
  const slides = content.home.hero.slides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const activeSlide = slides[current];
  const callCta = content.home.hero.callCta.replace('{phone}', content.common.phoneDisplay);

  return (
    <section id="hero" className="relative h-screen min-h-175 w-full overflow-hidden bg-primary">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-linear-to-r from-primary/90 via-primary/40 to-transparent z-10" />
          <img
            src={activeSlide.image}
            alt={activeSlide.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <motion.div
          key={current + '-content'}
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 text-accent px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            {content.home.hero.badge}
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            {activeSlide.title}
          </h1>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-xl">
            {activeSlide.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/quote" 
              className="bg-accent hover:bg-accent-dark text-primary px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group shadow-xl shadow-accent/20"
            >
              {content.common.quoteCta}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href={content.common.phoneHref}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 border border-white/20"
            >
              <Phone className="w-5 h-5" />
              {callCta}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-10 right-10 z-30 flex gap-4">
        <button 
          onClick={prev}
          className="w-12 h-12 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-all group"
        >
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <button 
          onClick={next}
          className="w-12 h-12 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-all group"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-12 left-10 z-30 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              current === i ? 'w-12 bg-accent' : 'w-6 bg-white/30'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
