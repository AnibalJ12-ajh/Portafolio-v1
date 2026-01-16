import React from 'react';
import Section from './ui/Section';

const skills = [
  { name: 'AWS', color: 'text-orange-500', border: 'border-orange-500/50' },
  { name: 'Python', color: 'text-blue-400', border: 'border-blue-400/50' },
  { name: 'React', color: 'text-cyber-cyan', border: 'border-cyber-cyan/50' },
  { name: 'Machine Learning', color: 'text-cyber-magenta', border: 'border-cyber-magenta/50' },
  { name: 'Docker', color: 'text-blue-500', border: 'border-blue-500/50' },
  { name: 'SQL/NoSQL', color: 'text-green-400', border: 'border-green-400/50' },
  { name: 'TypeScript', color: 'text-blue-300', border: 'border-blue-300/50' },
  { name: 'Linux', color: 'text-yellow-400', border: 'border-yellow-400/50' },
];

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Tech Stack" subtitle="Herramientas del arsenal">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className={`group relative p-6 rounded-xl bg-cyber-slate/40 backdrop-blur-sm border ${skill.border} hover:bg-cyber-slate/80 transition-all duration-300 hover:scale-105`}
          >
            <div className="text-center">
              <h3 className={`text-xl font-display font-bold ${skill.color} mb-0`}>{skill.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;