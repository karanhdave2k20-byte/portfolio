import { motion } from 'framer-motion'
import { Code2, Palette, Globe, Layers } from 'lucide-react'

const About = () => {
  const skills = [
    { name: 'JavaScript', icon: <Code2 size={24} className="text-yellow-400" /> },
    { name: 'React.js', icon: <Code2 size={24} className="text-blue-400" /> },
    { name: 'Tailwind CSS', icon: <Palette size={24} className="text-cyan-400" /> },
    { name: 'Node.js', icon: <Globe size={24} className="text-green-500" /> },
    { name: 'MongoDB', icon: <Layers size={24} className="text-emerald-500" /> },
    { name: 'Next.js', icon: <Code2 size={24} className="text-white" /> },
  ];

  return (
    <div className="section-padding py-32" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-primary-500/20 rounded-2xl blur-2xl group-hover:bg-primary-500/30 transition-all duration-500" />
          <div className="relative glass p-10 rounded-2xl border-white/5 space-y-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold">About Me</h2>
            <p className="text-slate-400 leading-relaxed">
              I'm a full-stack developer from India with a passion for building clean, user-friendly applications. 
              My journey in tech began with a curiosity about how things work on the internet, 
              and it has evolved into a career where I focus on delivering high-quality web solutions.
            </p>
            <p className="text-slate-400 leading-relaxed">
              With a strong foundation in frontend and backend technologies, I bridge the gap between design and functionality, 
              ensuring that every project I work on is not only visually stunning but also performant and accessible.
            </p>
            
            <div className="pt-6 grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-white">3+</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest">Years Experience</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-white">40+</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest">Projects Done</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6"
        >
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-2xl border-white/5 flex flex-col items-center gap-4 transition-all hover:bg-white/5 hover:border-white/10 group"
            >
              <div className="p-3 bg-white/5 rounded-xl group-hover:bg-primary-500/10 group-hover:scale-110 transition-all">
                {skill.icon}
              </div>
              <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default About
