export interface Technology {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
  color: string;
}

export const technologies: Technology[] = [
  // Backend
  {
    name: 'PHP',
    icon: 'Code2',
    category: 'backend',
    color: '#777BB4'
  },
  {
    name: 'Laravel',
    icon: 'Server',
    category: 'backend',
    color: '#FF2D20'
  },
  {
    name: 'Node.js',
    icon: 'Server',
    category: 'backend',
    color: '#339933'
  },
  
  // Frontend
  {
    name: 'JavaScript',
    icon: 'FileCode',
    category: 'frontend',
    color: '#F7DF1E'
  },
  {
    name: 'TypeScript',
    icon: 'FileType',
    category: 'frontend',
    color: '#3178C6'
  },
  {
    name: 'React',
    icon: 'Atom',
    category: 'frontend',
    color: '#61DAFB'
  },
  {
    name: 'Vite',
    icon: 'Zap',
    category: 'frontend',
    color: '#646CFF'
  },
  {
    name: 'Tailwind CSS',
    icon: 'Palette',
    category: 'frontend',
    color: '#06B6D4'
  },
  
  // Database
  {
    name: 'MySQL',
    icon: 'Database',
    category: 'database',
    color: '#4479A1'
  },
  {
    name: 'PostgreSQL',
    icon: 'Database',
    category: 'database',
    color: '#4169E1'
  },
  {
    name: 'MongoDB',
    icon: 'Leaf',
    category: 'database',
    color: '#47A248'
  },
  
  // Tools
  {
    name: 'Git',
    icon: 'GitBranch',
    category: 'tools',
    color: '#F05032'
  },
  {
    name: 'Docker',
    icon: 'Container',
    category: 'tools',
    color: '#2496ED'
  },
  {
    name: 'Linux',
    icon: 'Terminal',
    category: 'tools',
    color: '#FCC624'
  }
];

export const getTechnologiesByCategory = (category: Technology['category']) => {
  return technologies.filter(tech => tech.category === category);
};

export const categories = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database',
  tools: 'Tools & DevOps'
};
