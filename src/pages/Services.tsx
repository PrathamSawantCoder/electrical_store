import { motion } from 'motion/react';
import { SERVICES } from '../constants/data';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { content } = useLanguage();

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header Area */}
      <section className="bg-primary text-white py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.1)_0%,transparent_50%)]`" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8 italic text-accent">{content.services.headerTitle}</h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
              {content.services.headerText}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {SERVICES.map((service, index) => {
              const translatedService = content.data.services.find(({ id }) => id === service.id);
              const serviceTitle = translatedService?.title ?? service.title;
              const serviceDescription = translatedService?.description ?? service.description;

              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  className={`flex flex-col lg:items-center gap-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
                >
                  <div className="flex-1">
                    <div className="relative group">
                      <div className="absolute -inset-4 bg-accent/20 rounded-[2.5rem] blur-2xl group-hover:bg-accent/40 transition-all opacity-0 group-hover:opacity-100" />
                      <img 
                        src={service.image} 
                        alt={serviceTitle} 
                        className="relative w-full aspect-16/10 object-cover rounded-4xl shadow-2xl"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-8">
                    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-4xl font-bold text-primary">{serviceTitle}</h2>
                    <p className="text-gray-500 text-lg leading-relaxed">
                      {serviceDescription} {content.services.descriptionSuffix}
                    </p>
                    <ul className="space-y-4">
                      {content.services.featureItems.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-primary font-bold">
                          <CheckCircle2 className="w-5 h-5 text-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link 
                      to="/quote" 
                      state={{ service: serviceTitle }}
                      className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg"
                    >
                      {content.common.requestService}
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency Focus */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-8 md:p-20 shadow-xl flex flex-col md:flex-row items-center gap-12">
            <div className="bg-accent/10 p-8 rounded-full">
              <CheckCircle2 className="w-20 h-20 text-accent" strokeWidth={1} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{content.services.guaranteeTitle}</h2>
              <p className="text-gray-500 text-lg max-w-2xl">
                {content.services.guaranteeText}
              </p>
            </div>
            <Link to="/contact" className="w-full md:w-auto bg-primary text-white px-10 py-5 rounded-2xl font-bold text-center">
              {content.common.talkToExpert}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
