import { motion } from 'framer-motion'
import { ArrowRight, Terminal, Mail, MapPin } from 'lucide-react'

const Hero = () => {
  return (
    <div className="section-padding min-h-screen flex flex-col justify-center items-center text-center relative" id="home">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/5 text-sm font-medium text-primary-400 mb-8"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
        </span>
        Available for new projects
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-4xl text-5xl md:text-7xl font-display font-extrabold mb-6 leading-tight tracking-tight"
      >
        Crafting <span className="text-gradient">Digital Experiences</span> for the Modern Web
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-2xl text-lg md:text-xl text-slate-400 mb-10 leading-relaxed"
      >
        Hi, I'm <span className="text-white font-semibold">KaranKumar Dave</span>. A dedicated Full Stack Developer specializing in building high-performance, aesthetically pleasing, and scalable web applications.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 items-center"
      >
        <a href="#projects" className="btn-primary flex items-center gap-2">
          View Projects <ArrowRight size={20} />
        </a>
        <a href="#contact" className="btn-outline flex items-center gap-2">
          Contact Me <Terminal size={20} />
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="mt-16 mb-24 flex flex-wrap justify-center gap-6 text-slate-400"
      >
        <div className="flex items-center gap-3 px-5 py-2.5 glass rounded-2xl border-white/5 hover:border-white/10 transition-colors group cursor-default">
          <div className="p-1.5 rounded-lg bg-primary-500/10 text-primary-400 group-hover:bg-primary-500/20 transition-colors">
            <Mail size={18} />
          </div>
          <span className="text-sm font-medium">karanhdave2k20@gmail.com</span>
        </div>
        <div className="flex items-center gap-3 px-5 py-2.5 glass rounded-2xl border-white/5 hover:border-white/10 transition-colors group cursor-default">
          <div className="p-1.5 rounded-lg bg-primary-500/10 text-primary-400 group-hover:bg-primary-500/20 transition-colors">
            <MapPin size={18} />
          </div>
          <span className="text-sm font-medium">Surat, India</span>
        </div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-slate-500 animate-fade-in delay-1000 hidden md:flex">
        <span className="text-xs font-medium tracking-widest uppercase">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary-500 to-transparent"></div>
      </div>
    </div>
  )
}

export default Hero
