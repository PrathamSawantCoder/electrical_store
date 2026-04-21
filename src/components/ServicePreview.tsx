import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../constants/data';
import { useLanguage } from '../context/LanguageContext';

export default function ServicePreview() {
  const { content } = useLanguage();

  return (
    <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between md:gap-6">
          <div className="max-w-2xl">
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-3">{content.home.servicePreview.eyebrow}</h4>
            <h2 className="text-3xl font-bold leading-tight text-primary sm:text-4xl md:text-5xl">
              {content.home.servicePreview.title}
            </h2>
          </div>
          <Link 
            to="/services" 
            className="group flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors"
          >
            {content.home.servicePreview.viewAll}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.slice(0, 6).map((service, index) => (
            (() => {
              const translatedService = content.data.services.find(({ id }) => id === service.id);

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:shadow-2xl"
                >
                  <div className="relative h-56 overflow-hidden sm:h-60 lg:h-64">
                    <img 
                      src={service.image} 
                      alt={translatedService?.title ?? service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-lg">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="p-6 sm:p-7 lg:p-8">
                    <h3 className="mb-3 text-xl font-bold text-primary transition-colors group-hover:text-accent">
                      {translatedService?.title ?? service.title}
                    </h3>
                    <p className="mb-6 text-sm leading-relaxed text-gray-500">
                      {translatedService?.description ?? service.description}
                    </p>
                    <Link 
                      to={`/services#${service.id}`}
                      className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all"
                    >
                      {content.home.servicePreview.learnMore}
                      <ArrowRight className="w-4 h-4 text-accent" />
                    </Link>
                  </div>
                </motion.div>
              );
            })()
          ))}
        </div>
      </div>
    </section>
  );
}
