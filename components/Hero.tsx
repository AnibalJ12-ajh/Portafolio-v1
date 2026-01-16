import React from 'react';
import { Terminal, ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import ParticleBackground from './ParticleBackground';

const Hero: React.FC = () => {
  const typingEffect = {
    hidden: { width: 0 },
    visible: {
      width: "100%",
      transition: {
        duration: 3,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: 5
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-cyber-black">
      {/* Dynamic Background */}
      <ParticleBackground />

      {/* Decorative Glows */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-cyber-cyan/10 rounded-full blur-[100px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyber-purple/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

        {/* System Online Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 mb-8 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-ping" />
          <span className="text-cyber-cyan font-mono text-sm tracking-widest uppercase">System Online V2.0</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-display font-black text-white mb-6 leading-tight tracking-tight relative"
        >
          ANIBAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-magenta to-cyber-purple animate-text">JOSEPH</span>
        </motion.h1>

        {/* Typing Subtitle */}
        <div className="w-fit mx-auto mb-8">
          <h2 className="text-2xl md:text-4xl font-sans font-light text-slate-300 relative overflow-hidden whitespace-nowrap border-r-4 border-cyber-cyan pr-2">
            <span className="inline-block">AI & Cloud Engineering</span> <span className="text-cyber-magenta">|</span> AWS Specialist
          </h2>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 font-mono leading-relaxed"
        >
          Ingeniero de Sistemas de la <span className="text-cyber-cyan">UTP</span> desplegando inteligencia en la nube.
          <br />
          <span className="text-xs text-cyber-slate block mt-2">initializing_neural_networks...</span>
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a
            href="#projects"
            className="group relative px-8 py-4 bg-cyber-cyan/10 border border-cyber-cyan text-cyber-cyan font-mono font-bold uppercase tracking-wider overflow-hidden transition-all hover:bg-cyber-cyan hover:text-black hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Ver Proyectos <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>

          <a
            href="#contact"
            className="group px-8 py-4 bg-transparent border border-slate-700 text-slate-300 font-mono font-bold uppercase tracking-wider hover:border-cyber-magenta hover:text-cyber-magenta transition-all"
          >
            <span className="flex items-center gap-2">
              Contáctame <Terminal className="w-5 h-5" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;