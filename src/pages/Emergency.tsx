import { motion } from 'motion/react';
import { Phone, AlertTriangle, ShieldCheck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Emergency() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="bg-red-600 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8 backdrop-blur-md"
          >
            <AlertTriangle className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black mb-6">24/7 Emergency Response</h1>
          <p className="text-xl text-red-100 max-w-2xl mx-auto font-medium">
            Immediate electrical assistance when you need it most. We prioritize safety and rapid response for all hazardous situations.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100">
              <h3 className="text-2xl font-bold text-primary mb-6">What is an Emergency?</h3>
              <ul className="space-y-4">
                {[
                  'Burning smells or visible smoke',
                  'Flickering circuits or power surges',
                  'Water damage to electrical systems',
                  'Exposed wiring or fallen power lines',
                  'Loud humming or buzzing from panels',
                  'Complete power failure'
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-primary font-semibold">
                    <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-primary text-white p-10 rounded-[3rem] relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-6">Call Now</h3>
                <p className="text-gray-400 mb-8 font-medium">Our dispatchers are standing by. Average arrival time is 45-60 minutes within Light City.</p>
                <a href="tel:+15551234567" className="flex items-center justify-center gap-4 bg-red-600 text-white py-6 rounded-2xl text-3xl font-black shadow-2xl hover:scale-105 transition-transform">
                  <Phone className="w-8 h-8" />
                  (+358) 123-456789
                </a>
                <p className="text-center mt-6 text-xs text-gray-400 uppercase tracking-widest font-bold">Priority dispatch fee may apply</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Clock, title: '60 Min Response', text: 'Fast dispatch to your location.' },
              { icon: ShieldCheck, title: 'Safe & Secured', text: 'Hazard containment experts.' },
              { icon: Phone, title: 'Always Live', text: 'No robots. Real experts answer.' }
            ].map(item => (
              <div key={item.title} className="text-center p-8 rounded-3xl bg-gray-50 border border-gray-100">
                 <item.icon className="w-10 h-10 text-red-600 mx-auto mb-4" />
                 <h4 className="font-bold text-primary mb-2 uppercase tracking-tighter text-sm">{item.title}</h4>
                 <p className="text-gray-500 text-xs font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Instructions */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">While You Wait for Help</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
              <h4 className="font-bold text-red-400 mb-4 uppercase tracking-widest text-xs">DO NOT</h4>
              <ul className="space-y-4 text-sm text-gray-300">
                <li className="flex gap-2"><span>•</span> Touch exposed wires or appliances.</li>
                <li className="flex gap-2"><span>•</span> Attempt to fix it yourself if sparks are visible.</li>
                <li className="flex gap-2"><span>•</span> Use water on an electrical fire.</li>
              </ul>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
              <h4 className="font-bold text-green-400 mb-4 uppercase tracking-widest text-xs">PLEASE DO</h4>
              <ul className="space-y-4 text-sm text-gray-300">
                <li className="flex gap-2"><span>•</span> Switch off main breaker if safe.</li>
                <li className="flex gap-2"><span>•</span> Clear the area of pets and children.</li>
                <li className="flex gap-2"><span>•</span> Stay calm and wait for our technician.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
