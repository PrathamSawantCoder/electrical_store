import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap, Phone, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const { language, toggleLanguage, content } = useLanguage();

  const nextLanguageLabel = language === 'en' ? 'FI' : 'EN';
  const navLinks = content.navbar.navigation;

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      const yOffset = -90;
      const y =
        section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const languageButtonClassName = `group relative inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.28em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 active:scale-95 cursor-pointer ${
  isHomePage && !scrolled
      ? 'border-white/15 bg-white/10 text-white backdrop-blur-md hover:border-accent/50 hover:bg-white/15'
      : 'border-primary/10 bg-white/90 text-primary shadow-lg shadow-primary/5 hover:border-accent/40 hover:bg-accent/5'
  }`;

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-xl py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-480 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          {/* Logo */}
          <Link to="/" className="group flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="rounded-lg bg-accent p-2 transition-transform group-hover:rotate-12 sm:p-2.5">
              <Zap className="h-5 w-5 text-primary sm:h-6 sm:w-6" fill="currentColor" />
            </div>
            <button className={`truncate text-lg font-bold tracking-tight transition-colors cursor-pointer sm:text-xl ${
              isHomePage && !scrolled ? 'text-white' : 'text-primary'
            }`} onClick={()=> scrollToSection("/")}>
              VoltSource
            </button>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-5 ml:flex xl:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => `
                  text-sm font-medium transition-colors hover:text-accent
                  ${isActive ? 'text-accent' : isHomePage && !scrolled ? 'text-white' : 'text-primary'}
                  
                `}
              >
                {link.name}
              </NavLink>
            ))}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={toggleLanguage}
              aria-label={content.navbar.switcher.ariaLabel}
              title={content.navbar.switcher.hint}
              className={`${languageButtonClassName} px-3 py-2 lg:px-3.5`}
            >
              <span className="absolute inset-0 rounded-full bg-linear-to-r from-accent/0 via-accent/10 to-accent/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 cursor-pointer" />
              <Languages className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{nextLanguageLabel}</span>
            </motion.button>
            <Link 
              to="/quote" 
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-primary shadow-lg transition-all hover:scale-105 hover:bg-accent-dark xl:px-6"
            >
              {content.common.quoteCta}
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 ml:hidden">
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={toggleLanguage}
              aria-label={content.navbar.switcher.ariaLabel}
              title={content.navbar.switcher.hint}
               className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] transition-all cursor-pointer sm:px-3 sm:text-[11px] ${
                 isHomePage && !scrolled
                 ? 'border-white/15 bg-white/10 text-white backdrop-blur-md'
                   : 'border-primary/10 bg-white text-primary shadow-md shadow-primary/5'
              }`}
            >
              <Languages className="h-3.5 w-3.5" />
              {nextLanguageLabel}
            </motion.button>
            <a href={content.common.phoneHref} className={`rounded-full p-2 ${isHomePage && !scrolled ? 'bg-white/10 text-white' : 'bg-primary/5 text-primary'}`}>
              <Phone className="h-5 w-5" />
            </a>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`rounded-lg p-2 cursor-pointer ${isHomePage && !scrolled ? 'text-white' : 'text-primary'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-gray-100 bg-white ml:hidden"
          >
            <div className="space-y-2 px-4 pt-2 pb-6 sm:px-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) => `
                    block px-4 py-3 text-base font-semibold rounded-lg transition-colors
                    ${isActive ? 'bg-accent/10 text-accent' : 'text-primary hover:bg-gray-50'}
                  `}
                >
                  {link.name}
                </NavLink>
              ))}
              <Link 
                to="/quote" 
                className="block w-full text-center bg-accent text-primary px-4 py-4 rounded-xl font-bold shadow-md mt-4"
              >
                {content.common.quoteCta}
              </Link>
              <a 
                href={content.common.phoneHref}
                className="flex items-center justify-center gap-2 w-full text-primary px-4 py-4 rounded-xl font-bold border-2 border-primary/10"
              >
                <Phone className="w-5 h-5" />
                {content.common.callNow}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
