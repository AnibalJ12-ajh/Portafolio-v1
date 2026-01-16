import React from 'react';
import Section from './ui/Section';
import CyberCard from './ui/CyberCard';
import { Github, ExternalLink, Server, Brain, Database } from 'lucide-react';

const projects = [
  {
    title: 'Serverless API Infrastructure',
    description: 'Arquitectura escalable desplegada en AWS Lambda y API Gateway. Gestión de usuarios con Cognito y base de datos DynamoDB.',
    icon: <Server className="text-cyber-cyan" size={32} />,
    tags: ['AWS Lambda', 'Node.js', 'DynamoDB'],
    image: 'https://picsum.photos/seed/serverless/600/400'
  },
  {
    title: 'AI Sentiment Analysis',
    description: 'Microservicio en Python que procesa comentarios en tiempo real usando NLP para determinar el sentimiento del usuario.',
    icon: <Brain className="text-cyber-magenta" size={32} />,
    tags: ['Python', 'TensorFlow', 'FastAPI'],
    image: 'https://picsum.photos/seed/ai/600/400'
  },
  {
    title: 'Smart Inventory System',
    description: 'Dashboard en React conectado a servicios cloud para monitoreo de inventario en tiempo real con alertas predictivas.',
    icon: <Database className="text-cyber-green" size={32} />,
    tags: ['React', 'Firebase', 'Chart.js'],
    image: 'https://picsum.photos/seed/inventory/600/400'
  }
];

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Proyectos" subtitle="Code > Deploy > Scale">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <CyberCard key={index} hoverEffect className="group h-full flex flex-col">
            <div className="h-48 mb-6 overflow-hidden rounded-lg relative">
               <div className="absolute inset-0 bg-cyber-dark/40 group-hover:bg-transparent transition-all z-10" />
               <img 
                 src={project.image} 
                 alt={project.title} 
                 className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
               />
               <div className="absolute top-2 right-2 bg-black/70 p-2 rounded-lg border border-white/10 z-20 backdrop-blur-md">
                 {project.icon}
               </div>
            </div>
            
            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-cyber-cyan transition-colors">
              {project.title}
            </h3>
            
            <p className="text-slate-400 mb-6 flex-grow font-sans">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span key={tag} className="px-2 py-1 text-xs font-mono text-cyber-cyan border border-cyber-cyan/30 rounded bg-cyber-cyan/5">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4 mt-auto">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded transition-colors font-mono text-sm border border-slate-600">
                <Github size={16} /> Code
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-cyber-cyan/20 hover:bg-cyber-cyan/40 text-cyber-cyan rounded transition-colors font-mono text-sm border border-cyber-cyan/50">
                <ExternalLink size={16} /> Demo
              </button>
            </div>
          </CyberCard>
        ))}
      </div>
    </Section>
  );
};

export default Projects;