import type { Project } from '@/types/projects';

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'Een volledig functioneel e-commerce platform met winkelwagen, betalingsintegratie en admin dashboard. Gebouwd met focus op schaalbaarheid en gebruikerservaring.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'Tailwind CSS'],
    link: 'https://voorbeeld.be',
    githubLink: 'https://github.com'
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Een collaboratieve taakbeheer applicatie met real-time updates, teamfunctionaliteit en deadline tracking. Perfect voor agile teams.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Socket.io'],
    link: 'https://voorbeeld.be',
    githubLink: 'https://github.com'
  },
  {
    id: '3',
    title: 'API Gateway Service',
    description: 'Een robuuste API gateway voor het beheren van microservices. Inclusief authenticatie, rate limiting en uitgebreide logging.',
    technologies: ['PHP', 'Symfony', 'PostgreSQL', 'Redis', 'Docker'],
    link: 'https://voorbeeld.be',
    githubLink: 'https://github.com'
  },
  {
    id: '4',
    title: 'Portfolio Generator',
    description: 'Een tool waarmee ontwikkelaars snel een professioneel portfolio kunnen genereren op basis van hun GitHub-profiel en projecten.',
    technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'GitHub API'],
    link: 'https://voorbeeld.be',
    githubLink: 'https://github.com'
  },
  {
    id: '5',
    title: 'Blog Platform',
    description: 'Een content management systeem voor bloggers met markdown ondersteuning, SEO-optimalisatie en een overzichtelijk dashboard.',
    technologies: ['PHP', 'WordPress', 'MySQL', 'JavaScript', 'Sass'],
    link: 'https://voorbeeld.be',
    githubLink: 'https://github.com'
  },
  {
    id: '6',
    title: 'Data Visualisatie Dashboard',
    description: 'Een interactief dashboard voor het visualiseren van bedrijfsdata met grafieken, rapporten en exportfunctionaliteit.',
    technologies: ['React', 'D3.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    link: 'https://voorbeeld.be',
    githubLink: 'https://github.com'
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

export const getProjectsByTechnology = (technology: string): Project[] => {
  return projects.filter(project => 
    project.technologies.some(tech => 
      tech.toLowerCase() === technology.toLowerCase()
    )
  );
};
