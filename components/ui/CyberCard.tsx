import React from 'react';

interface CyberCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

const CyberCard: React.FC<CyberCardProps> = ({ children, className = '', hoverEffect = false }) => {
  return (
    <div
      className={`
        relative overflow-hidden rounded-xl border border-white/10 bg-cyber-dark/80 backdrop-blur-md 
        transition-all duration-300
        ${hoverEffect ? 'hover:border-cyber-cyan/50 hover:shadow-[0_0_15px_rgba(56,189,248,0.25)] hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      {/* Decorative corner accents */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyber-cyan/30 rounded-tl-xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyber-magenta/30 rounded-br-xl pointer-events-none" />

      <div className="p-6 relative z-10">
        {children}
      </div>
    </div>
  );
};

export default CyberCard;