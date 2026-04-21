import { motion } from 'motion/react';
import { BadgeCheck, GraduationCap, Briefcase, Heart, ArrowRight } from 'lucide-react';
import { JOBS } from '../constants/data';
import { useLanguage } from '../context/LanguageContext';

export default function Careers() {
  const { content } = useLanguage();

  return (
    <div id="careers" className="pt-24 min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-primary text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-2 bg-accent/20 rounded-full border border-accent/20 text-accent font-bold text-xs uppercase tracking-widest mb-8"
          >
            {content.careers.badge}
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">{content.careers.title}</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            {content.careers.description}
          </p>
        </div>
      </section>

      {/* Why Join */}
      {/* <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: BadgeCheck, title: 'Top Benefits', text: 'Health benefits and paid time off.' },
              { icon: GraduationCap, title: 'Paid Training', text: 'We pay for your certifications and ongoing education.' },
              { icon: Briefcase, title: 'Modern Tools', text: 'New vans, high-end tools, and digital dispatching.' },
              { icon: Heart, title: 'Supportive Culture', text: 'A team that treats you like family.' }
            ].map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
              >
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-6">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{benefit.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{benefit.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Open Positions */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">{content.careers.positionsTitle}</h2>
            <p className="text-gray-500">{content.careers.positionsText}</p>
          </div>
          <div className="space-y-6">
            {JOBS.length > 0 ? (
              JOBS.map((job, i) => (
                <motion.div
                  key={job.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-8 rounded-3xl border border-gray-100 hover:border-accent hover:shadow-xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div>
                    <h3 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm font-medium text-gray-500">
                      <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-accent" /> {job.type}</span>
                      <span className="flex items-center gap-1.5"><GraduationCap className="w-4 h-4 text-accent" /> {job.location}</span>
                      <span className="text-primary font-bold">{job.salary}</span>
                    </div>
                  </div>
                  <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 group-hover:bg-accent group-hover:text-primary transition-all">
                    {content.careers.applyNow}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              ))
            ) : (
              <div className="rounded-3xl border border-gray-100 bg-gray-50 p-8 text-center">
                <p className="text-xl font-semibold text-primary border border-primary inline-block px-5 py-5 rounded-full">
                  {content.careers.noJobs}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Application Form Placeholder */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">{content.careers.applicationTitle}</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary">{content.careers.form.fullName}</label>
                  <input type="text" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:border-accent outline-none font-medium" placeholder={content.careers.form.namePlaceholder} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary">{content.careers.form.email}</label>
                  <input type="email" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:border-accent outline-none font-medium" placeholder={content.careers.form.emailPlaceholder} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary">{content.careers.form.position}</label>
                <select className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:border-accent outline-none font-medium appearance-none cursor-pointer">
                  <option>{content.careers.form.positionPlaceholder}</option>
                  {JOBS.map((j) => (
                    <option key={j.title}>{j.title}</option>
                  ))}
                  {content.careers.form.fallbackPositions.map((position) => (
                    <option key={position}>{position}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary">{content.careers.form.resume}</label>
                <textarea rows={4} className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:border-accent outline-none font-medium" placeholder={content.careers.form.resumePlaceholder} />
              </div>
              <button className="w-full bg-accent text-primary py-5 rounded-2xl font-black text-lg transition-transform hover:scale-[1.02] shadow-lg shadow-accent/20 cursor-pointer">
                {content.careers.form.submit}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
