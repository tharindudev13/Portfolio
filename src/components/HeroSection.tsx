import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { GraduationCapIcon } from 'lucide-react';

interface TerminalEntry {
  command: string;
  response: string;
}

const terminalResponses: Record<string, string> = {
  help: 'Available commands: help, about, skills, projects, contact, clear',
  about: 'Tharindu Devinda — AI undergraduate and full-stack developer.',
  skills: 'React, TypeScript, Tailwind CSS, Java, Spring Boot, Python, and more.',
  projects: 'Opening the projects section.',
  contact: 'Opening the contact section.'
};
const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};
export function HeroSection() {
  const [command, setCommand] = useState('');
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const terminal = terminalRef.current;
    if (terminal) {
      terminal.scrollTo({
        top: terminal.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [entries]);

  const handleCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submittedCommand = command.trim().toLowerCase();
    if (!submittedCommand) return;

    if (submittedCommand === 'clear') {
      setEntries([]);
      setCommand('');
      return;
    }

    const response = terminalResponses[submittedCommand] ??
      `Command not found: ${submittedCommand}. Type "help" to see available commands.`;
    setEntries((currentEntries) => [
      ...currentEntries,
      { command: submittedCommand, response }
    ]);

    if (['about', 'skills', 'projects', 'contact'].includes(submittedCommand)) {
      document.getElementById(submittedCommand)?.scrollIntoView({
        behavior: 'smooth'
      });
    }

    setCommand('');
  };

  return (
    <section
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      id="hero">

      {/* Subtle background decoration */}
      <div className="absolute top-1/4 -right-64 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-64 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl">

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 mb-6">

            <div className="h-[1px] w-12 bg-amber-500" />
            <span className="font-mono text-amber-400 text-sm tracking-wider uppercase">
              Hello, World
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight">

            I'm <span className="text-white">Tharindu Devinda</span>.<br />
            <span className="text-slate-500 text-2xl md:text-3xl">AI Undergraduate</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-400 mb-10 max-w-lg leading-relaxed">

            I build things for the web — from pixel-perfect interfaces to
            robust, scalable APIs. Turning complex problems into elegant
            solutions.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4">

            <a
              href="#projects"
              className="px-6 py-3 bg-amber-400 text-slate-950 font-mono font-medium rounded hover:bg-amber-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">

              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-transparent border border-slate-700 text-slate-300 font-mono font-medium rounded hover:border-slate-500 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">

              Get In Touch
            </a>
          </motion.div>
        </motion.div>

        {/* Terminal Decoration */}
        <motion.div
          initial={{
            opacity: 0,
            x: 20,
            rotate: 2
          }}
          animate={{
            opacity: 1,
            x: 0,
            rotate: 0
          }}
          transition={{
            duration: 0.8,
            delay: 0.6,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="relative">

          <div
            ref={terminalRef}
            className="glass-panel scrollbar-hidden h-[25rem] overflow-x-hidden overflow-y-auto rounded-lg shadow-2xl shadow-black/50"
          >
            {/* Terminal Header */}
            <div className="bg-slate-900 px-4 py-3 flex items-center gap-2 border-b border-slate-800">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <div className="ml-4 text-xs font-mono text-slate-500">
                ~/tharindudev/portfolio
              </div>
            </div>
            {/* Terminal Body */}
            <div className="px-6 pt-6 pb-8 font-mono text-sm leading-relaxed">
              <div className="flex text-emerald-400">
                <span className="mr-2">➜</span>
                <span className="text-cyan-400 mr-2">~</span>
                <span className="text-slate-300">npm start</span>
              </div>
              <div className="text-slate-400 mt-2">
                &gt; dev-portfolio@1.0.0 start
                <br />
                &gt; node server.js
              </div>
              <div className="text-amber-300 mt-4">
                [info] Server running on port 3000
              </div>
              <div className="text-slate-300 mt-2">
                [info] Compiling frontend assets...
              </div>
              <div className="text-emerald-400 mt-2">
                [success] Build completed in 1.3s
              </div>
              <div className="flex text-emerald-400 mt-4">
                <span className="mr-2">➜</span>
                <span className="text-cyan-400 mr-2">~</span>
                <span className="text-slate-300">Type "help" to get started.</span>
              </div>
              <div className="mt-4 space-y-3" aria-live="polite">
                {entries.map((entry, index) => (
                  <div key={`${entry.command}-${index}`}>
                    <div className="flex text-emerald-400">
                      <span className="mr-2">➜</span>
                      <span className="text-cyan-400 mr-2">~</span>
                      <span className="text-slate-300">{entry.command}</span>
                    </div>
                    <div className="mt-1 text-slate-400">{entry.response}</div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleCommand} className="mt-4 flex items-center text-emerald-400">
                <span className="mr-2" aria-hidden="true">➜</span>
                <span className="mr-2 text-cyan-400" aria-hidden="true">~</span>
                <input
                  aria-label="Terminal command"
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent text-slate-100 outline-none placeholder:text-slate-600"
                  onChange={(event) => setCommand(event.target.value)}
                  placeholder="enter a command"
                  spellCheck={false}
                  value={command}
                />
              </form>
            </div>
          </div>

          {/* Decorative floating elements */}
          <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 z-10 flex w-fit items-center gap-3 rounded-lg border border-white/10 bg-[#0f172a]/95 p-4 shadow-xl backdrop-blur-md">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
              <GraduationCapIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400">Education</div>
              <div className="text-sm font-bold text-slate-100">B.Sc. (Hons.) in AI @ UoM</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}