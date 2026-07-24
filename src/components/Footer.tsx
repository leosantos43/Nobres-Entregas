import React from 'react';
import { Logo } from './Logo';
import { NAV_LINKS, COMPANY_INFO } from '../constants';
import { MapPin, Phone, Mail, Clock, ExternalLink, ShieldCheck, Truck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F2937] text-slate-300 pt-16 pb-20 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4-COLUMN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* COLUMN 1: Logo & Description (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="dark" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm pt-2">
              A Nobres Entregas Flex oferece soluções logísticas inteligentes para empresas que buscam agilidade, segurança e eficiência nas operações de e-commerce.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#11D8F5] pt-2">
              <Truck className="w-4 h-4" />
              <span>Belenzinho • Grande São Paulo</span>
            </div>
          </div>

          {/* COLUMN 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#0A8FF2] pl-2.5">
              Links Rápidos
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#11D8F5] transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-[#0A8FF2] text-xs">›</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Contato (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#0A8FF2] pl-2.5">
              Contato
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-slate-300">
                <MapPin className="w-4 h-4 text-[#0A8FF2] mt-1 flex-shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: Atendimento (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#0A8FF2] pl-2.5">
              Atendimento
            </h4>
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-[#11D8F5]" />
                <span className="font-semibold">{COMPANY_INFO.hoursWeekday}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-[#11D8F5]" />
                <span className="font-semibold">{COMPANY_INFO.hoursSaturday}</span>
              </div>
              <div className="pt-2 border-t border-slate-700 text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Suporte Flex na Operação
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM BAR / LINHA INFERIOR (CENTRALIZADO) */}
        <div className="pt-8 flex flex-col items-center justify-center text-center gap-3 text-xs text-slate-400">
          
          {/* Copyright */}
          <div>
            © 2026 Nobres Entregas Flex. Todos os direitos reservados.
          </div>

          {/* Developer badge */}
          <div className="flex items-center justify-center gap-2">
            <span>Desenvolvido por</span>
            <a
              href={COMPANY_INFO.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-[#11D8F5] hover:text-white font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-[#006EDB] border border-slate-700 hover:border-[#0A8FF2] transition-all duration-300 cursor-pointer shadow-sm"
              title="Acessar site do desenvolvedor T.I Sem Fronteira"
            >
              <span>{COMPANY_INFO.developerName}</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};
