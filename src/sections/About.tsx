import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Database, Server, Sparkles, Target, Zap } from 'lucide-react';

const expertise = [
  {
    icon: Code2,
    title: 'PHP Ontwikkeling',
    description: 'Jarenlange ervaring met PHP en frameworks zoals Laravel en Symfony voor robuuste backend-oplossingen.',
  },
  {
    icon: Server,
    title: 'JavaScript & TypeScript',
    description: 'Moderne frontend-ontwikkeling met React, TypeScript en de nieuwste JavaScript-standaarden.',
  },
  {
    icon: Database,
    title: 'Databasebeheer',
    description: 'Ontwerp en optimalisatie van SQL-databases (MySQL, PostgreSQL) voor maximale performance.',
  },
];

const stats = [
  { value: '5+', label: 'Jaar ervaring' },
  { value: '50+', label: 'Projecten afgerond' },
  { value: '30+', label: 'Tevreden klanten' },
  { value: '100%', label: 'Toewijding' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 md:py-32 bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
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
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-violet-400">Over mij</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Passie voor <span className="text-violet-400">code</span> en <span className="text-indigo-400">innovatie</span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg text-slate-400 leading-relaxed">
            Als Vlaamse webontwikkelaar combineer ik technische expertise met creatieve oplossingen. 
            Ik geloof in het bouwen van applicaties die niet alleen functioneel zijn, maar ook 
            een uitstekende gebruikerservaring bieden.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="relative p-6 rounded-2xl bg-slate-900/50 border border-slate-800 text-center group hover:border-violet-500/30 transition-colors"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Expertise Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {expertise.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              <div className="relative h-full p-8 rounded-2xl bg-slate-900/80 border border-slate-800 group-hover:border-violet-500/30 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-violet-500/20">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center flex-shrink-0">
              <Target className="w-8 h-8 text-violet-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Mijn werkwijze</h3>
              <p className="text-slate-400 leading-relaxed">
                Ik werk volgens agile principes met focus op kwaliteit en communicatie. 
                Door regelmatige feedback loops en iteratieve ontwikkeling zorg ik ervoor 
                dat het eindresultaat perfect aansluit bij jouw wensen en behoeften.
              </p>
            </div>
            <div className="flex items-center gap-2 text-violet-400">
              <Zap className="w-5 h-5" />
              <span className="font-medium">Efficiënt & Snel</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
