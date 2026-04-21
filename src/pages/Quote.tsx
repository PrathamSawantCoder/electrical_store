import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { ClipboardCheck, Calendar, DollarSign, Image as ImageIcon, Zap, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Quote() {
  const location = useLocation();
  const { content } = useLanguage();
  const initialService = location.state?.service || content.quote.form.defaultService;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-24 min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl text-center max-w-2xl border border-gray-100"
        >
          <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-10 overflow-hidden relative">
            <motion.div
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              className="relative z-10"
            >
               <CheckCircle2 className="w-12 h-12 text-primary" strokeWidth={3} />
            </motion.div>
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute inset-0 border-4 border-dashed border-accent/40 rounded-full" 
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-primary mb-6">{content.quote.successTitle}</h1>
          <p className="text-gray-500 text-lg mb-10 font-medium">
            {content.quote.successText}
          </p>
          <div className="p-6 bg-accent/5 rounded-3xl border border-accent/10 inline-block">
            <div className="text-sm font-black text-primary uppercase tracking-widest mb-1">{content.quote.referenceLabel}</div>
            <div className="text-2xl font-mono text-primary font-bold tracking-tighter">VS-{Math.random().toString(36).substring(7).toUpperCase()}</div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/4 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4" />
              {content.quote.eyebrow}
            </h4>
            <h1 className="text-5xl md:text-7xl font-bold mb-8">{content.quote.title}</h1>
            <p className="text-xl text-gray-300 font-light leading-relaxed">
              {content.quote.description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Column: Client Details */}
            <div className="space-y-10">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
                  <Zap className="w-6 h-6 text-accent" />
                  {content.quote.sections.info}
                </h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">{content.quote.form.fullName}</label>
                    <input required type="text" className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:border-accent outline-none font-bold text-primary transition-all shadow-inner" placeholder={content.quote.form.fullNamePlaceholder} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">{content.quote.form.phone}</label>
                    <input required type="tel" className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:border-accent outline-none font-bold text-primary transition-all shadow-inner" placeholder={content.quote.form.phonePlaceholder} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">{content.quote.form.address}</label>
                    <input required type="text" className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:border-accent outline-none font-bold text-primary transition-all shadow-inner" placeholder={content.quote.form.addressPlaceholder} />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-accent" />
                  {content.quote.sections.timeline}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">{content.quote.form.preferredStart}</label>
                    <input type="date" className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:border-accent outline-none font-bold text-primary transition-all shadow-inner" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">{content.quote.form.budget}</label>
                    <div className="relative">
                      <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="text" className="w-full pl-12 pr-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:border-accent outline-none font-bold text-primary transition-all shadow-inner" placeholder={content.quote.form.budgetPlaceholder} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Project Details */}
            <div className="space-y-10">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
                  <ClipboardCheck className="w-6 h-6 text-accent" />
                  {content.quote.sections.project}
                </h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">{content.quote.form.primaryService}</label>
                    <select defaultValue={initialService} className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:border-accent outline-none font-bold text-primary transition-all shadow-inner appearance-none">
                      <option disabled>{content.quote.form.defaultService}</option>
                      {content.quote.form.serviceOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">{content.quote.form.projectDescription}</label>
                    <textarea rows={6} className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-transparent focus:border-accent outline-none font-bold text-primary transition-all shadow-inner resize-none" placeholder={content.quote.form.projectDescriptionPlaceholder} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">{content.quote.form.attachPhotos}</label>
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-50 transition-colors">
                       <ImageIcon className="w-10 h-10 text-gray-300 mb-4" />
                       <span className="text-sm font-bold text-gray-500">{content.quote.form.uploadTitle}</span>
                       <span className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">{content.quote.form.uploadHint}</span>
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full bg-accent text-primary py-6 rounded-4xl font-black text-xl transition-all hover:scale-[1.02] hover:bg-accent-dark shadow-2xl shadow-accent/20">
                {content.quote.form.submit}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale filter">
             {/* Mocking partner logos with words */}
             {content.quote.trustTags.map(tag => (
               <div key={tag} className="text-lg font-black tracking-tighter text-primary uppercase">{tag}</div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
