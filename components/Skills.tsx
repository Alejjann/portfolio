"use client";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPhp,
  FaJava,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
  FaFigma,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiMysql,
  SiVercel,
} from "react-icons/si";

import { motion } from "framer-motion";

const skills = [
  { name: "React", icon: <FaReact size={42} />, color: "text-cyan-400" },
  { name: "Next.js", icon: <SiNextdotjs size={42} />, color: "text-white" },
  { name: "TypeScript", icon: <SiTypescript size={42} />, color: "text-blue-400" },
  { name: "JavaScript", icon: <FaJs size={42} />, color: "text-yellow-400" },
  { name: "HTML5", icon: <FaHtml5 size={42} />, color: "text-orange-500" },
  { name: "CSS3", icon: <FaCss3Alt size={42} />, color: "text-blue-500" },
  { name: "Tailwind", icon: <SiTailwindcss size={42} />, color: "text-cyan-300" },
  { name: "PHP", icon: <FaPhp size={42} />, color: "text-indigo-400" },
  { name: "Java", icon: <FaJava size={42} />, color: "text-red-400" },
  { name: "Python", icon: <FaPython size={42} />, color: "text-yellow-300" },
  { name: "MySQL", icon: <SiMysql size={42} />, color: "text-blue-400" },
  { name: "Node.js", icon: <FaNodeJs size={42} />, color: "text-green-500" },
  { name: "Git", icon: <FaGitAlt size={42} />, color: "text-orange-500" },
  { name: "GitHub", icon: <FaGithub size={42} />, color: "text-white" },
  { name: "Figma", icon: <FaFigma size={42} />, color: "text-pink-400" },
  { name: "Vercel", icon: <SiVercel size={42} />, color: "text-white" },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-28">

      <div className="text-center">
        <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
          Tecnologías
        </p>

        <h2 className="mt-4 text-5xl font-black">
          Mi Stack Tecnológico
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Estas son las tecnologías con las que desarrollo aplicaciones
          web modernas, escalables y optimizadas.
        </p>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-4">

        {skills.map((skill, index) => (

          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.05,
              duration: 0.4,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -8,
              scale: 1.05,
            }}
            className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
          >

            <div
              className={`${skill.color} mb-6 flex justify-center transition duration-300 group-hover:scale-125`}
            >
              {skill.icon}
            </div>

            <h3 className="text-lg font-semibold">
              {skill.name}
            </h3>

          </motion.div>

        ))}

      </div>

    </section>
  );
}