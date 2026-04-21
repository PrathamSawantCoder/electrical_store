import { TRUST_POINTS } from '../constants/data';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function TrustBar() {
  const { content } = useLanguage();
  const trustBarPoints = content.home.trustBar.points;

  return (
    <section className="border-b border-gray-100 bg-white py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {TRUST_POINTS.map((point, index) => {
            const translatedPoint = trustBarPoints.find(({ id }) => id === point.id);

            return (
            <motion.div 
              key={point.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex items-start gap-4 rounded-2xl border border-gray-100/80 p-4 sm:border-0 sm:p-0"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/5 transition-colors group-hover:bg-accent sm:h-14 sm:w-14">
                <point.icon className="w-7 h-7 text-primary group-hover:text-primary transition-colors" />
              </div>
              <div>
                <h4 className="font-bold text-primary text-sm uppercase tracking-wider">{translatedPoint?.title ?? point.title}</h4>
                <p className="text-gray-500 text-sm">{translatedPoint?.text ?? point.text}</p>
              </div>
            </motion.div>
          )})}
        </div>
      </div>
    </section>
  );
}
