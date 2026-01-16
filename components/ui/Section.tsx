import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = '' }) => {
  return (
    <section id={id} className={`py-20 px-6 md:px-12 relative ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-magenta mb-4 uppercase tracking-wider">
            {title}
          </h2>
          {subtitle && (
            <p className="text-slate-400 font-mono text-lg max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
          <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent mx-auto mt-6" />
        </div>
        {children}
      </div>
    </section>
  );
};

export default Section;