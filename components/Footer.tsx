import React from 'react';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-cyber-dark border-t border-slate-800 pt-20 pb-10 relative overflow-hidden">
      {/* Glow effect at bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-1 bg-gradient-to-r from-transparent via-cyber-magenta to-transparent shadow-[0_0_50px_rgba(217,70,239,0.5)]" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-12">
          ¿LISTO PARA <span className="text-cyber-cyan">COLABORAR?</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto">
          <a href="tel:+50766489661" className="group p-6 rounded-xl bg-slate-900/50 border border-slate-700 hover:border-cyber-green transition-all">
            <Phone className="w-8 h-8 text-cyber-green mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-slate-400 text-sm font-mono uppercase">Llamada / WhatsApp</p>
            <p className="text-white font-bold text-lg">+507 6648-9661</p>
          </a>

          <a href="mailto:anijos210296@gmail.com" className="group p-6 rounded-xl bg-slate-900/50 border border-slate-700 hover:border-cyber-magenta transition-all">
            <Mail className="w-8 h-8 text-cyber-magenta mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-slate-400 text-sm font-mono uppercase">Email</p>
            <p className="text-white font-bold text-lg break-all">anijos210296@gmail.com</p>
          </a>

          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group p-6 rounded-xl bg-slate-900/50 border border-slate-700 hover:border-blue-500 transition-all">
            <Linkedin className="w-8 h-8 text-blue-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-slate-400 text-sm font-mono uppercase">LinkedIn</p>
            <p className="text-white font-bold text-lg">Conectemos</p>
          </a>
        </div>

        <div className="flex justify-center gap-6 mb-8">
          <a href="https://github.com/AnibalJ12-ajh" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-slate-800 text-white hover:bg-white hover:text-black transition-all">
            <Github size={24} />
          </a>
        </div>

        <div className="text-slate-600 font-mono text-sm border-t border-slate-900 pt-8">
          <p>© {new Date().getFullYear()} Anibal Joseph. System Status: <span className="text-cyber-green">OPERATIONAL</span></p>
          <p className="text-xs mt-2 opacity-50">Built with React + Tailwind </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;