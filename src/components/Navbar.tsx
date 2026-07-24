import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { NAV_LINKS, COMPANY_INFO, WHATSAPP_DEFAULT_MESSAGE } from '../constants';
import { Menu, X, PhoneCall, ArrowRight, Truck } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section for nav highlight
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openWhatsApp = () => {
    const encodedMsg = encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodedMsg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0F172A]/95 backdrop-blur-md shadow-lg py-3 border-b border-slate-800'
          : 'bg-[#0F172A]/90 backdrop-blur-md py-4 md:py-5 border-b border-slate-800/60 shadow-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" aria-label="Nobres Entregas Flex - Início">
            <Logo variant="dark" />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-slate-800/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-700/80 shadow-inner">
            {NAV_LINKS.map(link => {
              const id = link.href.substring(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? 'text-[#11D8F5] font-bold bg-[#0A8FF2]/25'
                      : 'text-slate-200 hover:text-white hover:bg-slate-700/70'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 px-2 py-1 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <button
              onClick={openWhatsApp}
              className="relative group overflow-hidden bg-gradient-to-r from-[#0A8FF2] via-[#006EDB] to-[#0A8FF2] text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-[#0A8FF2]/25 hover:shadow-xl hover:shadow-[#0A8FF2]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <Truck className="w-4 h-4 text-[#11D8F5] group-hover:rotate-12 transition-transform duration-300" />
              <span>Solicitar Coleta</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={openWhatsApp}
              className="bg-[#006EDB] text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-sm flex items-center gap-1"
            >
              <Truck className="w-3.5 h-3.5 text-[#11D8F5]" />
              <span>Coleta</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:border-[#0A8FF2] focus:outline-none transition-colors"
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#11D8F5]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[70px] bg-slate-900 border-b border-slate-800 shadow-2xl px-4 py-6 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map(link => {
              const id = link.href.substring(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 text-base font-semibold rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#0A8FF2]/20 text-[#11D8F5]'
                      : 'text-slate-200 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-4 mt-2 border-t border-slate-800 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openWhatsApp();
                }}
                className="w-full bg-gradient-to-r from-[#0A8FF2] to-[#006EDB] text-white font-bold py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2"
              >
                <Truck className="w-5 h-5 text-[#11D8F5]" />
                <span>Solicitar Coleta no WhatsApp</span>
              </button>
              
              <div className="text-center text-xs text-slate-400 pt-1">
                Atendimento Rápido: {COMPANY_INFO.phone}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
