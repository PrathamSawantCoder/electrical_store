import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { content } = useLanguage();
  const infoIcons = [Phone, Mail, MapPin];

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header */}
      <section className="bg-primary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(251,191,36,0.1)_0%,transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            {content.contact.title}
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            {content.contact.description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 -mt-12 lg:-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100 space-y-12">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-8">{content.contact.infoTitle}</h3>
                  <div className="space-y-8">
                    {content.contact.infoItems.map((item, i) => {
                      const Icon = infoIcons[i] ?? Phone;

                      return (
                      <div key={item.title} className="flex gap-6">
                        <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                          <a href={item.href}><Icon className="w-6 h-6 text-primary" /></a>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary uppercase tracking-widest text-[10px] mb-1">{item.title}</h4>
                          <p className="font-bold text-primary text-lg">{item.content}</p>
                          <p className="text-gray-500 text-xs mt-1 font-medium">{item.sub}</p>
                        </div>
                      </div>
                    )})}
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-200">
                  <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-accent" />
                    {content.contact.businessHoursTitle}
                  </h3>
                  <div className="space-y-3 text-sm font-medium text-gray-500">
                    {content.contact.hours.map((slot) => (
                      <div key={slot.day} className="flex justify-between">
                        <span>{slot.day}</span>
                        <span className="text-primary">{slot.hours}</span>
                      </div>
                    ))}
                    {/* <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="text-accent">Emergency Only</span>
                    </div> */}
                  </div>
                </div>
              </div>

              {/* Emergency Alert Box */}
              {/* <div className="bg-red-50 p-8 rounded-[2.5rem] border border-red-100">
                <div className="flex items-center gap-3 text-red-600 mb-4">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-red-400 rounded-full animate-ping opacity-25" />
                    <a href='tel:+15551234567'>
                    <Phone className="w-6 h-6 relative" />
                    </a>
                  </div>
                  <h4 className="font-black text-xs uppercase tracking-tighter">Emergency Hotline</h4>
                </div>
                <h3 className="text-2xl font-bold text-red-900 mb-2">Sensing Burning?</h3>
                <p className="text-red-700/80 text-sm mb-6 leading-relaxed font-medium">
                  If you smell burning, see smoke, or sparks, turn off your main power and call us immediately.
                </p>
                <a href="tel:+15551234567" className="block w-full text-center bg-red-600 text-white py-4 rounded-xl font-black shadow-lg shadow-red-200">
                  (+358) 123-456789
                </a>
              </div> */}
            </div>

            {/* Contact Form Area */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-16 rounded-[4rem] shadow-2xl border border-gray-50 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 -skew-x-12 translate-x-1/2 pointer-events-none" />
                <div className="mb-12">
                   <h2 className="text-4xl font-bold text-primary mb-4">{content.contact.formTitle}</h2>
                   <p className="text-gray-500 font-medium">{content.contact.formDescription}</p>
                </div>

                <form className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-primary uppercase tracking-widest pl-1">{content.contact.form.name}</label>
                      <input type="text" className="w-full px-6 py-5 rounded-2xl bg-gray-50 border border-transparent focus:border-accent focus:bg-white outline-none font-bold text-primary transition-all shadow-inner" placeholder={content.contact.form.namePlaceholder} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-primary uppercase tracking-widest pl-1">{content.contact.form.email}</label>
                      <input type="email" className="w-full px-6 py-5 rounded-2xl bg-gray-50 border border-transparent focus:border-accent focus:bg-white outline-none font-bold text-primary transition-all shadow-inner" placeholder={content.contact.form.emailPlaceholder} />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-primary uppercase tracking-widest pl-1">{content.contact.form.phone}</label>
                      <input type="tel" className="w-full px-6 py-5 rounded-2xl bg-gray-50 border border-transparent focus:border-accent focus:bg-white outline-none font-bold text-primary transition-all shadow-inner" placeholder={content.contact.form.phonePlaceholder} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-primary uppercase tracking-widest pl-1">{content.contact.form.service}</label>
                      <select className="w-full px-6 py-5 rounded-2xl bg-gray-50 border border-transparent focus:border-accent focus:bg-white outline-none font-bold text-primary transition-all shadow-inner appearance-none">
                        {content.contact.form.serviceOptions.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-black text-primary uppercase tracking-widest pl-1">{content.contact.form.message}</label>
                    <textarea rows={6} className="w-full px-6 py-5 rounded-2xl bg-gray-50 border border-transparent focus:border-accent focus:bg-white outline-none font-bold text-primary transition-all shadow-inner resize-none" placeholder={content.contact.form.messagePlaceholder} />
                  </div>

                  <button className="w-full md:w-auto bg-primary text-white px-12 py-5 rounded-2xl font-black text-lg transition-all hover:scale-105 hover:bg-black shadow-2xl flex items-center justify-center gap-3 cursor-pointer">
                    <Send className="w-6 h-6" />
                    {content.common.sendMessage}
                  </button>
                </form>
              </div>

              {/* Success Badge */}
              <div className="mt-12 flex items-center justify-center gap-3 text-gray-400 font-bold bg-gray-50 py-3 rounded-full border border-gray-100">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-[10px] uppercase tracking-widest">{content.contact.secureBadge}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-125 w-full bg-gray-100">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1345.092491314527!2d29.75650279119162!3d62.602154289091985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x469b868f7918e423%3A0xab5d0f84d75afe9!2sBorealis%2C%20Yliopistokatu%207%2C%2080100%20Joensuu!5e1!3m2!1sen!2sfi!4v1776763882901!5m2!1sen!2sfi" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="filter grayscale contrast-125"
        />
      </section>
    </div>
  );
}
