import { motion } from 'framer-motion';
import { SendIcon } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
export function ContactSection() {
  
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 0.6
          }}
          className="flex items-center gap-4 mb-16">

          <h2 className="text-3xl md:text-4xl font-bold">
            05. <span className="text-slate-100">What's Next?</span>
          </h2>
          <div className="h-[1px] flex-1 max-w-xs bg-slate-800" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}>

            <h3 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">
              Let's Work Together
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              I'm currently looking for new opportunities. Whether you have a
              question, a project idea, or just want to say hi, my inbox is
              always open. I'll try my best to get back to you!
            </p>

            <div className="flex gap-3">
              <a
                href="https://github.com/tharindudev13"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition-all hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
                aria-label="GitHub">

                <FaGithub className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/tharindudkodippili/"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition-all hover:-translate-y-0.5 hover:border-[#0A66C2]/40 hover:text-[#0A66C2]"
                aria-label="LinkedIn">

                <FaLinkedin className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/94768597275"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition-all hover:-translate-y-0.5 hover:border-[#25D366]/40 hover:text-[#25D366]"
                aria-label="WhatsApp">

                <FaWhatsapp className="h-5 w-5" />
              </a>
              <a
                href="mailto:tharindukodippili13@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition-all hover:-translate-y-0.5 hover:border-yellow-400/40 hover:text-yellow-400"
                aria-label="Email">

                <MdEmail className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              delay: 0.4
            }}
            className="glass-panel p-8 rounded-xl">

            <form className="space-y-6" action='https://formspree.io/f/xqeypwbv' method='POST'>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-mono text-slate-300 mb-2">

                  Name
                </label>
                <input
                  type="text"
                  name='name'
                  id="name"
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-slate-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                  placeholder="John Doe" />

              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-mono text-slate-300 mb-2">

                  Email
                </label>
                <input
                  type="email"
                  name='email'
                  id="email"
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-slate-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                  placeholder="john@example.com" />

              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-mono text-slate-300 mb-2">

                  Message
                </label>
                <textarea
                  name='message'
                  id="message"
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-3 text-slate-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors resize-none"
                  placeholder="Hello, I'd like to talk about..." />

              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-mono font-medium py-3 px-4 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">

                <SendIcon className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>);

}