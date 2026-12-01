"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Rocket,
  Users,
  GraduationCap,
} from "lucide-react";

const items = [
  {
    icon: <Code2 size={36} />,
    title: "Desarrollo Web",
    description:
      "Desarrollo aplicaciones modernas utilizando React, Next.js, TypeScript, PHP y Java.",
  },
  {
    icon: <Rocket size={36} />,
    title: "Aprendizaje continuo",
    description:
      "Siempre estoy aprendiendo nuevas tecnologías y buenas prácticas para mejorar como desarrollador.",
  },
  {
    icon: <Users size={36} />,
    title: "Trabajo en equipo",
    description:
      "Me adapto fácilmente a equipos de desarrollo utilizando metodologías ágiles y Git.",
  },
  {
    icon: <GraduationCap size={36} />,
    title: "Formación",
    description:
      "Técnico Superior en Desarrollo de Aplicaciones Web (DAW).",
  },
];

export default function Highlights() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <div className="text-center">
        <p className="heading-eyebrow">Mi Perfil</p>

        <h2 className="font-display mt-4 text-4xl font-bold sm:text-5xl">
          ¿Por qué trabajar conmigo?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-400">
          Me gusta desarrollar aplicaciones web modernas, escribir código limpio
          y seguir aprendiendo nuevas tecnologías para aportar valor a cada
          proyecto.
        </p>
      </div>

      <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 transition-colors duration-300 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-500/10"
          >
            <div className="mb-6 inline-flex rounded-2xl bg-cyan-500/10 p-3 text-cyan-400">
              {item.icon}
            </div>

            <h3 className="text-xl font-bold">
              {item.title}
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}