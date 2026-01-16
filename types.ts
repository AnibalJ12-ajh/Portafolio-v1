export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

export interface Skill {
  name: string;
  category: 'cloud' | 'ai' | 'dev' | 'tools';
  level: number; // 1-100
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  imagePlaceholder: string; // URL for placeholder
}