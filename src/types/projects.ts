export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link: string;
  githubLink?: string;
  image?: string;
}

export interface Technology {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
}
