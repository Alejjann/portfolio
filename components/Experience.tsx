"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experience = [
  {
    company: "ABACO DEVELOPMENTS",
    role: "Desarrollador Web",
    period: "Marzo 2024 - Junio 2024",
    description:
      "Desarrollo y diseño de aplicaciones web utilizando HTML, CSS, PHP y JavaScript. Participación en reuniones de planificación, organización de tareas y mejora de la experiencia de usuario.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-28">

      <div className="text-center">
        <p className="heading-eyebrow">Experiencia</p>

        <h2 className="font-display mt-4 text-4xl font-bold sm:text-5xl">
          Trayectoria Profesional
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Mi experiencia desarrollando aplicaciones web y colaborando en equipos.
        </p>
      </div>

      <div className="relative mt-20">

        <div className="absolute left-4 top-0 h-full w-1 rounded bg-cyan-500/30 md:left-1/2 md:-translate-x-1/2" />

        {experience.map((job) => (

          <motion.div
            key={job.company}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
            className="relative mb-16"
          >

            <div className="absolute left-2 top-8 h-5 w-5 rounded-full border-4 border-cyan-500 bg-slate-950 shadow-[0_0_20px_rgba(34,211,238,.5)] md:left-1/2 md:-translate-x-1/2" />

            <div className="ml-12 rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-lg transition-colors duration-300 hover:border-cyan-400/40 md:ml-0 md:w-[45%]">

              <div className="flex items-center gap-3 text-cyan-400">
                <Briefcase size={22} />
                <h3 className="text-2xl font-bold">
                  {job.role}
                </h3>
              </div>

              <h4 className="mt-3 text-xl font-semibold">
                {job.company}
              </h4>

              <div className="mt-3 flex items-center gap-2 text-slate-400">
                <Calendar size={18} />
                {job.period}
              </div>

              <p className="mt-6 leading-8 text-slate-400">
                {job.description}
              </p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}