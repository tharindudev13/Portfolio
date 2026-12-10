import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2Icon, Globe } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { HiOutlineCalendar } from 'react-icons/hi2';
import { TechBadge } from './TechBadge';

interface Project {
  title: string;
  summary: string;
  features: string[];
  tech: string[];
  icon: string;
  githubUrl: string;
  liveUrl?: string;
  image: string;
  date: string;
}

const projects: Project[] = [
  {
    title: 'CheckMate.ai',
    summary:
      'An AI-powered chess game review platform combining engine analysis with natural-language coaching.',
    features: [
      'Move-by-move raw position evaluation powered by Stockfish',
      'Natural, conversational AI coaching and explanations via the Gemini API',
      'Interactive chessboard interface for reviewing games and blunders'
    ],
    tech: ['React', 'JavaScript', 'Flask', 'Gemini API', 'Stockfish', 'Tailwind CSS'],
    icon: 'chess.svg',
    githubUrl: 'https://github.com/tharindudev13/chess',
    liveUrl: 'https://chess.vercel.app/',
    image: 'https://chess.vercel.app/Screenshot (662).png',
    date: "2026/07/29"
  },
  {
    title: 'EduSource',
    summary:
      'A multilingual web platform for Sri Lankan G.C.E. A/L students across all subject streams.',
    features: [
      'Browse, search, and rate tuition classes across subject streams',
      'Upload and access categorized study notes and past papers',
      'Interactive practice quizzes for exam preparation',
      'Full-stack architecture with Spring Boot, React, and MongoDB'
    ],
    tech: ['React', 'JavaScript', 'Spring Boot', 'MongoDB', 'Tailwind CSS'],
    icon: 'edusource.png',
    githubUrl: 'https://github.com/tharindudev13/edusoure',
    liveUrl: 'https://www.edusource.lk',
    image: 'https://www.edusource.lk/image.png',
    date: "2026/05/01"
  },
  
  {
    title: 'Blogger',
    summary:
      'A full-stack publishing platform built with a secure RESTful API architecture.',
    features: [
      'Secure user authentication using JWT and HTTP-only cookies',
      'Full CRUD functionality for creating, editing, and managing posts',
      'Responsive React/Vite frontend deployed on Vercel'
    ],
    tech: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    icon: '/icons/blogger.png',
    githubUrl: 'https://github.com/tharindudev13/Blogger',
    liveUrl: 'https://blogger-ashy-rho.vercel.app/',
    image: 'https://blogger-ashy-rho.vercel.app/home.png',
    date: "2026/07/13"
  },
  {
    title: 'Personal Portfolio',
    summary:
      'A responsive, dark-themed personal portfolio built to showcase my full-stack projects, technical stack, and academic background.',
    features: [
      'Interactive hero terminal with custom commands',
      'Reusable tech stack badges and project cards',
      'Responsive dark UI with integrated contact form',
      'Built with React, TypeScript, and Tailwind CSS'
    ],
    tech: ['React', 'TypeScript','Tailwind CSS'],
    icon: 'icon.png',
    githubUrl: 'https://github.com/tharindudev13/Portfolio',
    liveUrl: 'https://tharindudev.vercel.app',
    image: 'preview.png',
    date: "2025/03/10"
  },
  {
    title: 'LIBRARIA',
    summary:
      'A full-stack library management system with a React frontend and Spring Boot backend.',
    features: [
      'Book cataloging and user authentication',
      'RESTful APIs for core create, read, update, and delete operations',
      'React frontend integrated with a Spring Boot backend'
    ],
    tech: ['React', 'JavaScript', 'Spring Boot', 'MySQL', 'Tailwind CSS'],
    icon: 'libraria2.png',
    githubUrl: 'https://github.com/tharindudev13/Libraria',
    image:
      'https://raw.githubusercontent.com/tharindudev13/Libraria/main/Libraria.png?raw=true',
    date: "2026/02/01"
  },
  {
    title: 'Weather Dashboard',
    summary:
      'A weather application displaying current conditions and forecasts for any location.',
    features: [
      'Search weather by location',
      'View current conditions and detailed hourly predictions',
      'Responsive interface integrated with a weather API'
    ],
    tech: ['React', 'JavaScript'],
    icon: '',
    githubUrl: 'https://github.com/tharindudev13/Weather-app',
    liveUrl: 'https://tharindudev13.github.io/Weather-app/',
    image:
      'https://raw.githubusercontent.com/tharindudev13/Weather-app/main/image.png?raw=true',
    date: "2025/12/04"
  }
];

function ProjectLogo({ src, title }: { src: string; title: string }) {
  const [failed, setFailed] = useState(!src);

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-700 bg-slate-800">
      {failed ? (
        <Code2Icon className="h-5 w-5 text-gray-200" aria-hidden="true" />
      ) : (
        <img
          src={src}
          alt={`${title} logo`}
          className="h-full w-full object-contain"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative flex min-h-64 w-full min-w-0 max-w-full items-center justify-center overflow-hidden border-b border-slate-800 bg-[#0b1120] p-4 md:min-h-full md:border-b-0 md:border-r">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
      {failed ? (
        <div className="relative flex h-full min-h-64 w-full min-w-0 max-w-full items-center justify-center break-words text-center font-mono text-sm text-slate-500">
          {project.title}
        </div>
      ) : (
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          className="relative h-auto max-h-[280px] max-w-full w-auto rounded-lg object-contain"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-center gap-4"
        >
          <h2 className="text-3xl font-bold md:text-4xl">
            03. <span className="text-slate-100">Some Things I've Built</span>
          </h2>
          <div className="h-[1px] max-w-xs flex-1 bg-slate-800" />
        </motion.div>

        <div className="w-full min-w-0 max-w-full space-y-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.1, 0.3) }}
              className="w-full min-w-0 max-w-full"
            >
              <div className="mx-auto mb-5 flex w-fit items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-5 py-3 font-mono text-sm text-gray-400">
                <HiOutlineCalendar
                  className="h-4 w-4 text-slate-100"
                  aria-hidden="true"
                />
                <time dateTime={project.date.replace(/\//g, '-')}>
                  {project.date}
                </time>
              </div>

              <article className="group grid w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition-[border-color,box-shadow] duration-300 hover:border-slate-700 hover:shadow-lg md:grid-cols-[45%_55%]">
                <ProjectPreview project={project} />

                <div className="flex w-full min-w-0 max-w-full flex-col p-4 sm:p-6 lg:p-8">
                  <div className="mb-5 flex min-w-0 max-w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <ProjectLogo src={project.icon} title={project.title} />
                      <h3 className="min-w-0 max-w-full break-words text-xl font-bold text-slate-100 transition-colors group-hover:text-amber-400 md:text-2xl">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex w-fit min-w-0 max-w-full flex-wrap items-center justify-start gap-2 sm:ml-auto sm:justify-end">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit min-w-0 max-w-full items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-gray-200 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                      >
                        <FaGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="min-w-0 truncate font-mono text-xs">
                          {project.githubUrl.replace('https://github.com/', '')}
                        </span>
                      </a>
                    </div>
                  </div>

                  <p className="mb-5 min-w-0 max-w-full break-words text-sm leading-relaxed text-slate-300 md:text-base">
                    {project.summary}
                  </p>

                  <div className="mb-6 min-w-0 max-w-full">
                    <h4 className="mb-2 max-w-full break-words font-mono text-sm font-semibold text-slate-200">
                      Key Features
                    </h4>
                    <ul className="min-w-0 max-w-full list-inside list-disc space-y-1.5 break-words text-sm leading-relaxed text-slate-400 marker:text-gray-200">
                      {project.features.map((feature) => (
                        <li key={feature} className="break-words">{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto min-w-0 max-w-full">
                    <div className="flex w-full min-w-0 max-w-full flex-wrap gap-2 sm:gap-2.5">
                      {project.tech.map((technology) => (
                        <TechBadge key={technology} name={technology} />
                      ))}
                    </div>
                    {project.liveUrl && (
                      <div className="mt-4 min-w-0 max-w-full border-t border-white/10 pt-4 text-center">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full min-w-0 max-w-full items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 font-mono text-sm text-gray-200 transition-colors hover:bg-white/10 hover:text-white hover:underline sm:w-fit"
                        >
                          <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span className="min-w-0 truncate">
                            {project.liveUrl.replace(/\/+$/, '')}
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
