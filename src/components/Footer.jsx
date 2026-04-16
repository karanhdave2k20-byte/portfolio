import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="glass border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <a href="#home" className="text-2xl font-display font-bold text-gradient">
            KaranKumar Dave<span className="text-white">.</span>
          </a>
          <p className="text-slate-500 text-sm max-w-xs text-center md:text-left">
            Crafting premium digital experiences from Surat, India. 
            © 2026 KaranKumar Dave. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex gap-6">
            <a href="https://github.com" target="_blank" className="p-3 glass rounded-xl border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-all"><Github size={20} /></a>
            <a href="https://linkedin.com" target="_blank" className="p-3 glass rounded-xl border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-all"><Linkedin size={20} /></a>
            <a href="mailto:karanhdave2k20@gmail.com" className="p-3 glass rounded-xl border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-all"><Mail size={20} /></a>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
          >
            Back to top <ArrowUp size={16} className="transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
