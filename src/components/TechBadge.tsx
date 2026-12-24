import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiFlask,
  SiGit,
  SiGooglegemini,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiSpring,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiCompilerexplorer
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { Code2Icon } from 'lucide-react';

const technologyIcons: Record<string, IconType> = {
  React: SiReact,
  TypeScript: SiTypescript,
  'Tailwind CSS': SiTailwindcss,
  Redux: SiRedux,
  Python: SiPython,
  Java: FaJava,
  'Spring Boot': SiSpring,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  Express: SiExpress,
  Flask: SiFlask,
  SQL: SiMysql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  Git: SiGit,
  Docker: SiDocker,
  Postman: SiPostman,
  Figma: SiFigma,
  JavaScript: SiJavascript,
  'Gemini API': SiGooglegemini,
  'Next.js': SiNextdotjs,
  Vercel: SiVercel,
  C: SiCompilerexplorer
};

const technologyColors: Record<string, string> = {
  React: '#61DAFB',
  TypeScript: '#3178C6',
  'Tailwind CSS': '#38BDF8',
  Redux: '#764ABC',
  Python: '#3776AB',
  Java: '#ED8B00',
  'Spring Boot': '#6DB33F',
  'Node.js': '#339933',
  'Express.js': '#FFFFFF',
  Express: '#FFFFFF',
  Flask: '#FFFFFF',
  SQL: '#4479A1',
  MySQL: '#4479A1',
  MongoDB: '#47A248',
  Git: '#F05032',
  Docker: '#2496ED',
  Postman: '#FF6C37',
  Figma: '#F24E1E',
  JavaScript: '#F7DF1E',
  'Gemini API': '#8E75B2',
  'Next.js': '#FFFFFF'
};

interface TechBadgeProps {
  name: string;
}

export function TechBadge({ name }: TechBadgeProps) {
  const Icon = technologyIcons[name];

  return (
    <span className="inline-flex items-center cursor-pointer gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm font-medium text-gray-200 transition-colors hover:border-white/20 hover:bg-white/[0.08]">
      {Icon ? (
        <Icon
          className="h-4 w-4 shrink-0"
          style={{ color: technologyColors[name] ?? '#D1D5DB' }}
          aria-hidden="true"
        />
      ) : (
        <Code2Icon className="h-4 w-4 shrink-0 text-gray-300" aria-hidden="true" />
      )}
      {name}
    </span>
  );
}
