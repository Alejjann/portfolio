"use client";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaPhp,
  FaJava,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { SiNextdotjs, SiTypescript, SiTailwindcss, SiMysql } from "react-icons/si";

import { motion } from "framer-motion";

const groups = [
  {
    category: "Frontend",
    skills: [
      { name: "React", icon: <FaReact size={38} />, color: "text-cyan-400" },
      { name: "Next.js", icon: <SiNextdotjs size={38} />, color: "text-white" },
      { name: "TypeScript", icon: <SiTypescript size={38} />, color: "text-blue-400" },
      { name: "HTML5", icon: <FaHtml5 size={38} />, color: "text-orange-500" },
      { name: "CSS3", icon: <FaCss3Alt size={38} />, color: "text-blue-500" },
      { name: "Tailwind CSS", icon: <SiTailwindcss size={38} />, color: "text-cyan-300" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "PHP", icon: <FaPhp size={38} />, color: "text-indigo-400" },
      { name: "Java", icon: <FaJava size={38} />, color: "text-red-400" },
      { name: "MySQL", icon: <SiMysql size={38} />, color: "text-blue-400" },
    ],
  },
  {
    category: "Herramientas",
    skills: [
      { name: "Git", icon: <FaGitAlt size={38} />, color: "text-orange-500" },
      { name: "GitHub", icon: <FaGithub size={38} />, color: "text-white" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-28">
      <div className="text-center">
        <p className="heading-eyebrow">Tecnologías</p>

        <h2 className="font-display mt-4 text-4xl font-bold sm:text-5xl">
          Mi Stack Tecnológico
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Estas son las tecnologías con las que desarrollo aplicaciones web
          modernas, escalables y optimizadas.
        </p>
      </div>

      <div className="mt-16 space-y-14">
        {groups.map((group) => (
          <div key={group.category}>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
              {group.category}
            </h3>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
              {group.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-6 text-center transition-all duration-300 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
                >
                  <div
                    className={`${skill.color} mb-4 flex justify-center transition duration-300 group-hover:scale-125`}
                  >
                    {skill.icon}
                  </div>
                  <h4 className="text-sm font-semibold">{skill.name}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
