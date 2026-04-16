import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react'

const Navbar = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', key: 'home' },
    { name: 'Projects', href: '#projects', key: 'projects' },
    { name: 'About', href: '#about', key: 'about' },
    { name: 'Contact', href: '#contact', key: 'contact' },
  ];

  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl transition-all duration-300 ${isScrolled ? 'top-6' : 'top-4'}`}>
      <div className={`glass px-6 py-4 rounded-2xl flex items-center justify-between border-white/5 transition-all duration-300 ${isScrolled ? 'py-3 shadow-2xl' : 'py-4'}`}>
        <a href="#home" className="text-2xl font-display font-bold text-gradient">
          KaranKumar Dave<span className="text-white">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary-400 ${activeSection === link.key ? 'text-primary-400' : 'text-slate-400'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="https://github.com" target="_blank" className="p-2 text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
          <a href="https://linkedin.com" target="_blank" className="p-2 text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2 text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-0 w-full glass rounded-2xl p-6 border-white/5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-lg font-medium transition-colors ${activeSection === link.key ? 'text-primary-400' : 'text-slate-400'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  )
}

export default Navbar
