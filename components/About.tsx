import React from 'react';
import Section from './ui/Section';
import CyberCard from './ui/CyberCard';
import { Cpu, Cloud, Code } from 'lucide-react';

const About: React.FC = () => {
  return (
    <Section id="about" title="Sobre Mí" subtitle="Ingeniería + Innovación">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <CyberCard className="h-full">
            <p className="text-slate-300 text-lg leading-relaxed mb-6 font-sans">
              Hola, soy <strong className="text-cyber-cyan">Anibal Joseph</strong>. Como estudiante de último año de Ingeniería en Sistemas en la Universidad Tecnológica de Panamá (UTP), he construido una base sólida en desarrollo de software y arquitectura de sistemas.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-6 font-sans">
              Mi pasión reside en la intersección entre la <strong className="text-cyber-magenta">Inteligencia Artificial</strong> y la <strong className="text-cyber-purple">Ingeniería en la Nube</strong>. No solo escribo código; diseño ecosistemas resilientes capaces de escalar.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed font-sans border-l-4 border-cyber-green pl-4">
              Estoy buscando mi primera oportunidad profesional para aplicar mis conocimientos en AWS, Python y React, aportando valor inmediato a equipos de alto rendimiento.
            </p>
          </CyberCard>
        </div>

        <div className="order-1 md:order-2 grid grid-cols-1 gap-4">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-cyber-slate/50 border border-slate-700/50">
                <div className="p-3 bg-cyber-cyan/20 rounded-lg text-cyber-cyan">
                    <Cloud size={24} />
                </div>
                <div>
                    <h3 className="font-display text-white text-xl">Cloud Native</h3>
                    <p className="text-slate-400 text-sm">Arquitectura AWS & Serverless</p>
                </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-cyber-slate/50 border border-slate-700/50">
                <div className="p-3 bg-cyber-magenta/20 rounded-lg text-cyber-magenta">
                    <Cpu size={24} />
                </div>
                <div>
                    <h3 className="font-display text-white text-xl">AI & ML</h3>
                    <p className="text-slate-400 text-sm">Integración de modelos predictivos</p>
                </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-cyber-slate/50 border border-slate-700/50">
                <div className="p-3 bg-cyber-green/20 rounded-lg text-cyber-green">
                    <Code size={24} />
                </div>
                <div>
                    <h3 className="font-display text-white text-xl">Full Stack</h3>
                    <p className="text-slate-400 text-sm">React, TypeScript & Python</p>
                </div>
            </div>
        </div>
      </div>
    </Section>
  );
};

export default About;