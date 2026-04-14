import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Folder, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { projects } from '@/data/projects';

const techColors: Record<string, string> = {
  'PHP': 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  'Laravel': 'bg-red-500/20 text-red-300 border-red-500/30',
  'Symfony': 'bg-slate-500/20 text-slate-300 border-slate-500/30',
  'JavaScript': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  'TypeScript': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'React': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  'Node.js': 'bg-green-500/20 text-green-300 border-green-500/30',
  'MySQL': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  'PostgreSQL': 'bg-blue-600/20 text-blue-300 border-blue-600/30',
  'MongoDB': 'bg-green-600/20 text-green-300 border-green-600/30',
  'Tailwind CSS': 'bg-teal-500/20 text-teal-300 border-teal-500/30',
  'Docker': 'bg-blue-400/20 text-blue-300 border-blue-400/30',
  'Redis': 'bg-red-400/20 text-red-300 border-red-400/30',
  'Socket.io': 'bg-gray-500/20 text-gray-300 border-gray-500/30',
  'D3.js': 'bg-orange-400/20 text-orange-300 border-orange-400/30',
  'WordPress': 'bg-blue-700/20 text-blue-300 border-blue-700/30',
  'Sass': 'bg-pink-500/20 text-pink-300 border-pink-500/30',
  'Vite': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'GitHub API': 'bg-gray-600/20 text-gray-300 border-gray-600/30',
};

const getTechColor = (tech: string) => {
  return techColors[tech] || 'bg-slate-500/20 text-slate-300 border-slate-500/30';
};

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6"
          >
            <Folder className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-violet-400">Portfolio</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Geselecteerde <span className="text-violet-400">projecten</span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg text-slate-400 leading-relaxed">
            Een overzicht van recente projecten waarin ik mijn expertise in PHP, 
            JavaScript en databasebeheer heb toegepast.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative flex flex-col h-full"
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              
              {/* Card Content */}
              <div className="relative flex flex-col h-full rounded-2xl bg-slate-900/80 border border-slate-800 group-hover:border-violet-500/30 transition-all duration-300 overflow-hidden">
                {/* Project Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                      <Code2 className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-2">
                      {project.githubLink && (
                        <motion.a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </motion.a>
                      )}
                      <motion.a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mt-auto p-6 pt-0">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className={`text-xs font-medium ${getTechColor(tech)}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Hover Indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-600 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-400 mb-6">
            Wil je meer projecten zien? Bekijk mijn volledige portfolio op GitHub.
          </p>
          <Button
            variant="outline"
            size="lg"
            className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white px-8"
            asChild
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <Github className="w-5 h-5" />
              Bekijk alle projecten
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
