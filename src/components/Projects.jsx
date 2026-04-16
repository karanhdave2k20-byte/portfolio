import { motion } from 'framer-motion'
import { ExternalLink, Github, Code } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Bean & Brew Cafe',
      description: 'A high-fidelity cafe management and digital menu platform featuring real-time ordering and inventory tracking.',
      tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      github: '#',
      live: 'http://localhost:5174',
      image: '/projects/cafe.png',
    },
    {
      title: 'AeroDrive - Fleet Hub',
      description: 'Futuristic automotive diagnostic and fleet management dashboard with interactive analytics and real-time monitoring.',
      tags: ['Next.js', 'TypeScript', 'Chart.js', 'Tailwind'],
      github: '#',
      live: 'http://localhost:5175',
      image: '/projects/automotive.png',
    },
    {
      title: 'SwiftFlow - Tasking',
      description: 'A minimalist Kanban-style task management platform for performance-driven agile teams with smooth drag-and-drop.',
      tags: ['React', 'Framer Motion', 'Zustand', 'PostCSS'],
      github: '#',
      live: 'http://localhost:5176',
      image: '/projects/tasks.png',
    },
  ];

  return (
    <div className="section-padding py-32" id="projects">
      <div className="flex flex-col items-center mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-3 bg-primary-500/10 rounded-2xl mb-6"
        >
          <Code className="text-primary-500" size={32} />
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Featured Work</h2>
        <p className="text-slate-400 max-w-lg">A collection of my most proud projects, spanning from front-end focuses to full-stack applications.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="group relative"
          >
            <div className="absolute -inset-[1px] bg-gradient-to-b from-white/10 to-transparent rounded-2xl transition-opacity group-hover:opacity-100" />
            <div className="glass rounded-2xl overflow-hidden border-white/5 h-full flex flex-col group-hover:translate-y-[-8px] transition-transform duration-500">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-60" />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex gap-2 mb-4 flex-wrap">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white/5 border border-white/5 text-[10px] uppercase tracking-widest font-bold text-slate-400 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">{project.description}</p>
                
                <div className="flex gap-4 mt-auto pt-6 border-t border-white/5">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-primary-400 transition-colors">
                    Live Demo <ExternalLink size={16} />
                  </a>
                  <a href={project.github} className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors">
                    Github <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Projects
