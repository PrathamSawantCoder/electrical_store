import { motion } from 'motion/react';
import { TEAM } from '../constants/data';
import { Shield, Target, Heart, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';




export default function About() {

  const navigate = useNavigate();
  const { content } = useLanguage();

  const valueIcons = [Shield, Target, Heart, Award];

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Intro */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-3">{content.about.eyebrow}</h4>
              <h1 className="text-5xl md:text-6xl font-bold text-primary mb-8 leading-tight">
                {content.about.title}
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                {content.about.paragraphs[0]}
              </p>
              <p className="text-gray-500 text-lg leading-relaxed">
                {content.about.paragraphs[1]}
              </p>
            </motion.div>
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/20 rounded-[3rem] blur-2xl opacity-50" />
              <img 
                src="https://images.unsplash.com/photo-1581094488379-6a10d04c0f04?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt={content.about.imageAlt} 
                className="relative rounded-[2.5rem] shadow-2xl z-10 w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {content.about.values.map((value, i) => {
              const Icon = valueIcons[i] ?? Award;

              return (
              <motion.div 
                key={value.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto text-accent">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{value.text}</p>
              </motion.div>
            )})}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
             <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-3">{content.about.teamEyebrow}</h4>
             <h2 className="text-4xl font-bold text-primary">{content.about.teamTitle}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {TEAM.map((member, i) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-[2.5rem] mb-6">
                  <img src={member.image} alt={member.name} className="w-full aspect-4/5 object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-linear-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <p className="text-white text-sm font-medium">{content.about.teamOverlay}</p>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-primary">{content.data.team[i]?.name ?? member.name}</h3>
                <p className="text-accent font-bold text-sm uppercase tracking-wider">{content.data.team[i]?.role ?? member.role}</p>
              </motion.div>
            ))}
            {/* Join the team card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-12 text-center space-y-6 hover:border-accent hover:bg-accent/5 transition-all"
            >
              <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center">
                <Award className="w-10 h-10 text-gray-300" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary">{content.about.joinTitle}</h3>
                <p className="text-gray-500 text-sm mt-2">{content.about.joinText}</p>
              </div>
              <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold cursor-pointer hover:bg-accent" onClick={()=> navigate('/careers')}>{content.common.viewOpenings}</button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
