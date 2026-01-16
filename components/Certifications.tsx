import React from 'react';
import Section from './ui/Section';
import awsCloudFoundationsBadge from '../assets/badges/blob.png';


const certs = [
  { id: 1, title: 'AWS Cloud Foundations', date: '2025', color: 'from-orange-400 to-yellow-500' },
  { id: 2, title: 'AWS Data Engineering', date: 'En Progreso', color: 'from-blue-400 to-cyan-500', loading: true },
  { id: 3, title: 'AWS Cloud Architecting', date: 'En Progreso', color: 'from-purple-500 to-pink-500', loading: true },
];

const Certifications: React.FC = () => {
  return (
    <Section id="certifications" title="Certificaciones" subtitle="Validación de conocimientos">
      <div className="flex flex-wrap justify-center gap-10">
        {certs.map((cert) => (
          <div key={cert.id} className="relative group w-64 h-72 flex flex-col items-center justify-center">
            {/* Hexagon Shape Simulation using clip-path could work, but let's do a glowing tech circle for easier React/Tailwind maintenance with a Cyberpunk feel */}

            <div className={`
              relative w-40 h-40 rounded-full flex items-center justify-center 
              bg-cyber-dark border-4 border-slate-700 
              group-hover:border-transparent group-hover:scale-110 transition-all duration-500
            `}>
              {/* Animated Border Gradient on Hover */}
              <div className={`absolute inset-[-4px] rounded-full bg-gradient-to-r ${cert.color} opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500`} />

              {/* Inner Content */}
              <div className="relative z-10 w-full h-full rounded-full bg-cyber-slate flex items-center justify-center overflow-hidden">
                <img
                  src={awsCloudFoundationsBadge}
                  alt="Badge"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                />
                {cert.loading && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-xs font-mono text-cyan-400 animate-pulse">LOADING...</span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 text-center">
              <h3 className="text-xl font-display font-bold text-white group-hover:text-cyber-cyan transition-colors">
                {cert.title}
              </h3>
              <p className="text-slate-400 font-mono text-sm mt-1">{cert.date}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Certifications;