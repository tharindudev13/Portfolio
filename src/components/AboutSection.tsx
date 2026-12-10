import { motion } from 'framer-motion';
import profilePhoto from '../me.jpg';
export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 relative">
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
          className="flex items-center gap-4 mb-12">

          <h2 className="text-3xl md:text-4xl font-bold">
            01. <span className="text-slate-100">About Me</span>
          </h2>
          <div className="h-[1px] flex-1 max-w-xs bg-slate-800" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-10 items-center">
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
              duration: 0.6,
              delay: 0.2
            }}
            className="space-y-6 text-slate-400 leading-relaxed">

            <p>
              I'm Tharindu Devinda, an Artificial Intelligence undergraduate at
              the University of Moratuwa who enjoys building practical,
              full-stack web applications and AI-powered tools.
            </p>
        
            <p>
              I focus on writing clean, scalable code from the database to the
              browser—combining solid backend architecture with thoughtful,
              responsive interfaces.
            </p>
            <p>
              Outside of coding, I enjoy exploring new tech, watching sci-fi
              movies, and hanging out with friends.
            </p>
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
              once: true,
              margin: '-100px'
            }}
            transition={{
              duration: 0.6,
              delay: 0.4
            }}
            className="relative group">

            {/* Image Placeholder with styling */}
            <div className="relative z-10 mx-auto aspect-square w-full max-w-[260px] overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-lg transition-all duration-300 group-hover:-translate-y-2 group-hover:-translate-x-2 md:max-w-[280px]">
              <div className="absolute inset-0 bg-amber-500/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-300 z-10" />
              <img
                src={profilePhoto}
                alt="Tharindu Devinda"
                className="h-full w-full scale-[1.5] object-cover object-top origin-bottom"
              />
            </div>
            {/* Decorative border behind image */}
            <div className="absolute inset-0 border-2 border-amber-500 rounded-xl translate-x-4 translate-y-4 -z-10 transition-all duration-300 group-hover:translate-x-6 group-hover:translate-y-6 blur-sm" />
          </motion.div>
        </div>
      </div>
    </section>);

}