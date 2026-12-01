"use client";

import { motion } from "framer-motion";
import { Code2, Laptop, GraduationCap, MapPin } from "lucide-react";

const cards = [
  {
    icon: Code2,
    title: "Desarrollo Web",
    description: "React, Next.js, PHP, JavaScript, TypeScript y Java.",
  },
  {
    icon: Laptop,
    title: "Tecnologías",
    description: "Tailwind CSS, MySQL, Git, GitHub y Vercel.",
  },
  {
    icon: GraduationCap,
    title: "Formación",
    description: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW).",
  },
  {
    icon: MapPin,
    title: "Ubicación",
    description: "Madrid, España · Disponible para trabajar.",
  },
];

const codeLines = [
  { indent: 0, text: "const alejandro = {" },
  { indent: 1, text: "role: 'Desarrollador Web Junior'," },
  { indent: 1, text: "stack: ['React', 'Next.js', 'TypeScript']," },
  { indent: 1, text: "studies: 'DAW'," },
  { indent: 1, text: "location: 'Madrid, ES'," },
  { indent: 1, text: "openToWork: true," },
  { indent: 0, text: "};" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-28">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="heading-eyebrow">Sobre mí</p>

          <h2 className="font-display mt-4 text-4xl font-bold sm:text-5xl">
            Desarrollador web con ganas de seguir creciendo
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-400">
            Soy Técnico Superior en Desarrollo de Aplicaciones Web (DAW) y me
            apasiona crear aplicaciones modernas, intuitivas y bien
            estructuradas.
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Disfruto trabajando tanto en el frontend como en el backend,
            utilizando tecnologías como React, Next.js, TypeScript, PHP, Java
            y MySQL.
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Actualmente busco una oportunidad como desarrollador web junior
            donde seguir aprendiendo, aportar valor al equipo y crecer
            profesionalmente.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 shadow-xl"
          >
            <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900/60 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 font-mono text-xs text-slate-500">
                about-me.ts
              </span>
            </div>
            <pre className="overflow-x-auto px-6 py-5 font-mono text-sm leading-7">
              {codeLines.map((line, i) => (
                <div key={i} style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                  <span className="text-slate-500">{i + 1}</span>
                  <span className="ml-4 text-slate-200">{line.text}</span>
                </div>
              ))}
            </pre>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-6"
        >
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex gap-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 transition-colors duration-300 hover:border-cyan-400/40"
            >
              <card.icon className="shrink-0 text-cyan-400" size={34} />
              <div>
                <h3 className="font-bold text-xl">{card.title}</h3>
                <p className="mt-2 text-slate-400">{card.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
