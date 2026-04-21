import { Shield, Hammer, PiggyBank, Sparkles, Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import ServicePreview from '../components/ServicePreview';
import { useLanguage } from '../context/LanguageContext';
import { VALUE_REASON_ICONS } from '../constants/data';

export default function Home() {
  const { content } = useLanguage();

  return (
    <div className="pt-0">
      <Hero />
      <TrustBar />
      <ServicePreview />

      {/* Why Choose Us Section */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-3">{content.home.values.eyebrow}</h4>
              <h2 className="mb-6 text-3xl font-bold leading-tight text-primary sm:text-4xl md:mb-8 md:text-5xl">
                {content.home.values.title}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
                {content.home.values.reasons.map((reason, index) => {
                  const Icon = VALUE_REASON_ICONS[reason.id as keyof typeof VALUE_REASON_ICONS] ?? Sparkles;

                  return (
                    <motion.div 
                      key={reason.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                       className="space-y-3 rounded-2xl border border-gray-100 p-5 sm:border-0 sm:p-0"
                     >
                      <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-bold text-primary">{reason.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{reason.text}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            <div className="relative px-0 sm:px-6 lg:px-0">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-3xl overflow-hidden shadow-2xl relative z-10"
              >
                <img 
                  src="https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80&w=1000" 
                  alt={content.home.values.imageAlt}
                  className="w-full aspect-4/5 object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              {/* Floating Stat */}
              <div className="relative mt-6 max-w-xs rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:absolute sm:-bottom-8 sm:-left-2 sm:z-20 sm:mt-0 sm:p-8 lg:-left-8">
                <div className="mb-1 text-3xl font-bold text-primary sm:text-4xl">{content.home.values.experienceValue}</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">{content.home.values.experienceLabel}</div>
                <div className="space-y-2">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <Sparkles key={i} className="w-3 h-3 text-accent fill-accent" />)}
                  </div>
                  <p className="text-[10px] text-gray-400 font-medium">{content.home.values.experienceText}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative overflow-hidden bg-primary py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-3">{content.home.testimonials.eyebrow}</h4>
            <h2 className="mb-6 text-3xl font-bold sm:text-4xl">{content.home.testimonials.title}</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {content.home.testimonials.items.map((t, index) => (
              <motion.div 
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8 lg:p-10"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-accent" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold text-lg">{t.name}</h4>
                    <p className="text-accent text-sm font-medium">{t.role}</p>
                  </div>
                </div>
                <p className="text-base italic leading-relaxed text-gray-300 sm:text-lg">"{t.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex flex-col items-center overflow-hidden rounded-4xl bg-accent p-6 text-center sm:rounded-[2.5rem] sm:p-8 md:p-12 lg:rounded-[3rem] lg:p-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.05)_100%)]" />
            <h2 className="relative z-10 mb-5 text-3xl font-black text-primary sm:text-4xl md:mb-6 md:text-5xl lg:text-6xl">{content.home.cta.title}</h2>
            <p className="relative z-10 mb-8 max-w-2xl text-base font-medium text-primary/80 sm:text-lg md:mb-12 md:text-xl">
              {content.home.cta.description}
            </p>
            <div className="relative z-10 flex w-full flex-col justify-center gap-4 sm:flex-row sm:gap-6">
              <Link to="/quote" className="rounded-2xl bg-primary px-6 py-4 text-base font-bold text-white shadow-2xl transition-transform hover:scale-105 sm:px-8 sm:py-5 sm:text-lg md:px-10">
                {content.home.cta.quoteCta}
              </Link>
              <a href={content.common.phoneHref} className="flex items-center justify-center gap-3 rounded-2xl border-2 border-primary/10 bg-white px-6 py-4 text-base font-bold text-primary transition-transform hover:scale-105 sm:px-8 sm:py-5 sm:text-lg md:px-10">
                <Phone className="w-6 h-6" />
                {content.common.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area / Map Placeholder */}
      <section className="border-t border-gray-100 bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-3">{content.home.serviceArea.eyebrow}</h4>
              <h2 className="mb-6 text-3xl font-bold text-primary sm:text-4xl">{content.home.serviceArea.title}</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                {content.home.serviceArea.description}
              </p>
              <div className="space-y-4">
                {content.home.serviceArea.areas.map(area => (
                  <div key={area} className="flex items-center gap-3 text-primary font-semibold">
                    <MapPin className="w-5 h-5 text-accent" />
                    {area}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-80 overflow-hidden rounded-3xl bg-gray-200 shadow-inner sm:h-96 lg:h-112">
               {/* Simplified map representation */}
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1345.092491314527!2d29.75650279119162!3d62.602154289091985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x469b868f7918e423%3A0xab5d0f84d75afe9!2sBorealis%2C%20Yliopistokatu%207%2C%2080100%20Joensuu!5e1!3m2!1sen!2sfi!4v1776763882901!5m2!1sen!2sfi" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="filter contrast-125 grayscale opacity-80"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
