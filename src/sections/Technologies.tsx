import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Code2, 
  FileCode, 
  FileType, 
  Atom, 
  Zap, 
  Palette,
  Database,
  Leaf,
  GitBranch,
  Container,
  Terminal,
  Server,
  Boxes,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { technologies, categories } from '@/data/technologies';

const iconMap: Record<string, React.ElementType> = {
  Code2,
  FileCode,
  FileType,
  Atom,
  Zap,
  Palette,
  Database,
  Leaf,
  GitBranch,
  Container,
  Terminal,
  Server,
  Boxes,
  Cpu,
  Layers,
};

const categoryColors: Record<string, string> = {
  frontend: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
  backend: 'from-violet-500/20 to-purple-500/20 border-violet-500/30',
  database: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
  tools: 'from-orange-500/20 to-amber-500/20 border-orange-500/30',
};

const categoryLabelColors: Record<string, string> = {
  frontend: 'text-blue-400',
  backend: 'text-violet-400',
  database: 'text-emerald-400',
  tools: 'text-orange-400',
};

export default function Technologies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const groupedTechnologies = technologies.reduce((acc, tech) => {
    if (!acc[tech.category]) {
      acc[tech.category] = [];
    }
    acc[tech.category].push(tech);
    return acc;
  }, {} as Record<string, typeof technologies>);

  return (
    <section id="technologies" className="relative py-24 md:py-32 bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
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
            <Cpu className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-violet-400">Technologieën</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Mijn <span className="text-violet-400">tech stack</span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg text-slate-400 leading-relaxed">
            Ik werk met moderne technologieën die schaalbare, onderhoudbare en 
            performante applicaties mogelijk maken. Hieronder een overzicht van mijn expertise.
          </p>
        </motion.div>

        {/* Tech Stack Categories */}
        <div className="space-y-12">
          {Object.entries(groupedTechnologies).map(([category, techs], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <h3 className={`text-xl font-semibold ${categoryLabelColors[category]}`}>
                  {categories[category as keyof typeof categories]}
                </h3>
                <div className="flex-1 h-px bg-slate-800" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {techs.map((tech, techIndex) => {
                  const IconComponent = iconMap[tech.icon] || Code2;
                  return (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + categoryIndex * 0.1 + techIndex * 0.05 }}
                      whileHover={{ scale: 1.05, y: -4 }}
                      className={`relative group p-4 rounded-xl bg-gradient-to-br ${categoryColors[category]} border backdrop-blur-sm transition-all duration-300`}
                    >
                      <div className="flex flex-col items-center text-center gap-3">
                        <div 
                          className="w-12 h-12 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                          style={{ backgroundColor: `${tech.color}20` }}
                        >
                          <IconComponent 
                            className="w-6 h-6" 
                            style={{ color: tech.color }} 
                          />
                        </div>
                        <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                          {tech.name}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* This Website Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <div className="relative p-8 rounded-2xl bg-gradient-to-br from-violet-900/30 to-indigo-900/30 border border-violet-500/30 overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-8 h-8 text-violet-400" />
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-bold text-white mb-2">
                  Deze website is gebouwd met
                </h3>
                <p className="text-slate-400">
                  Een moderne tech stack voor optimale performance en gebruikerservaring
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { name: 'React', icon: Atom, color: '#61DAFB' },
                  { name: 'Vite', icon: Zap, color: '#646CFF' },
                  { name: 'TypeScript', icon: FileType, color: '#3178C6' },
                  { name: 'Tailwind CSS', icon: Palette, color: '#06B6D4' },
                ].map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-700"
                  >
                    <tech.icon className="w-4 h-4" style={{ color: tech.color }} />
                    <span className="text-sm font-medium text-slate-300">{tech.name}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
