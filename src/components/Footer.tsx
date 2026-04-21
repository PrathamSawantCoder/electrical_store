import { Link } from 'react-router-dom';
import { Zap, MapPin, Phone, Mail, Instagram, Facebook, Linkedin, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { content } = useLanguage();

  const footerLinks = content.navbar.navigation;

  return (
    <footer className="bg-primary pt-16 pb-10 text-white sm:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:mb-16 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-accent p-2 rounded-lg">
                <Zap className="w-5 h-5 text-primary" fill="currentColor" />
              </div>
              <span className="text-xl font-bold tracking-tight">VoltSource</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {content.footer.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors group">
                <Facebook className="w-5 h-5 group-hover:text-primary transition-colors" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors group">
                <Instagram className="w-5 h-5 group-hover:text-primary transition-colors" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors group">
                <Linkedin className="w-5 h-5 group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold">{content.footer.quickLinksTitle}</h4>
            <ul className="space-y-4">
              {footerLinks.map((item) => (
                <li key={item.path}>
                  <Link 
                    to={item.path}
                    className="text-gray-400 hover:text-accent flex items-center gap-2 group transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold">{content.footer.contactTitle}</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">{content.common.addressLine1}<br />{content.common.addressLine2}</span>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">{content.common.phone}</span>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">{content.common.email}</span>
              </li>
            </ul>
          </div>

          {/* Emergency Box */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
            <h4 className="text-lg font-bold text-accent">{content.footer.emergencyTitle}</h4>
            <p className="text-sm text-gray-400">{content.footer.emergencyText}</p>
            <a 
              href={content.common.phoneHref}
              className="flex items-center justify-center gap-2 bg-accent text-primary px-4 py-3 rounded-xl font-bold w-full hover:bg-accent-dark transition-colors shadow-lg shadow-accent/10"
            >
              <Phone className="w-4 h-4" />
              {content.footer.emergencyCta}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/5 pt-8 text-center text-xs text-gray-500 md:flex-row md:items-center md:justify-between md:text-left">
          <p>© {currentYear} {content.footer.copyright}</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:justify-end">
            <a href="#" className="hover:text-white transition-colors">{content.common.privacyPolicy}</a>
            <a href="#" className="hover:text-white transition-colors">{content.common.termsOfService}</a>
            <a href="#" className="hover:text-white transition-colors">{content.common.sitemap}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
