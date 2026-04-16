import { motion } from 'framer-motion'
import { Send, MapPin, Mail, Phone, MessageSquare } from 'lucide-react'

const Contact = () => {
  return (
    <div className="section-padding py-32" id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-display font-bold">Let's build something <span className="text-gradient">extraordinary</span> together.</h2>
            <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
              Have a project in mind or just want to say hi? I'm always open to discussing new ideas, 
              innovative projects or opportunities to be part of your vision.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-6 group">
              <div className="p-4 glass rounded-2xl border-white/5 text-primary-400 group-hover:scale-110 transition-transform duration-500 shadow-xl group-hover:shadow-primary-500/20">
                <Mail size={32} />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-extrabold flex items-center gap-2">
                  <span className="w-2 h-[2px] bg-primary-500"></span> Email
                </p>
                <p className="text-xl text-white font-bold tracking-tight">karanhdave2k20@gmail.com</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 group">
              <div className="p-4 glass rounded-2xl border-white/5 text-primary-400 group-hover:scale-110 transition-transform duration-500 shadow-xl group-hover:shadow-primary-500/20">
                <MapPin size={32} />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-extrabold flex items-center gap-2">
                  <span className="w-2 h-[2px] bg-primary-500"></span> Location
                </p>
                <p className="text-xl text-white font-bold tracking-tight">Surat, India</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-8 md:p-10 rounded-2xl border-white/5 relative overflow-hidden"
        >
          <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-slate-500 underline decoration-primary-500/50 underline-offset-4">Full Name</label>
                <input 
                  type="text" 
                  placeholder="KaranKumar Dave" 
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-4 focus:outline-none focus:border-primary-500 transition-colors placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-slate-500 underline decoration-primary-500/50 underline-offset-4">Email Address</label>
                <input 
                  type="email" 
                  placeholder="karan@example.com" 
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-4 focus:outline-none focus:border-primary-500 transition-colors placeholder:text-slate-600"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-slate-500 underline decoration-primary-500/50 underline-offset-4">Subject</label>
              <input 
                type="text" 
                placeholder="Project Inquiry" 
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-4 focus:outline-none focus:border-primary-500 transition-colors placeholder:text-slate-600"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-slate-500 underline decoration-primary-500/50 underline-offset-4">Message</label>
              <textarea 
                rows="5" 
                placeholder="Tell me about your amazing project..." 
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-4 focus:outline-none focus:border-primary-500 transition-colors placeholder:text-slate-600 resize-none"
              ></textarea>
            </div>
            <button className="btn-primary w-full justify-center group">
              Send Message <Send size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </form>
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <MessageSquare size={120} />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact
