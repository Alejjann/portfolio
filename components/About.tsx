"use client";

import { motion } from "framer-motion";
import { Code2, Laptop, GraduationCap, MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-28">

      <div className="grid items-center gap-16 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
        >

          <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Sobre mí
          </p>

          <h2 className="mt-4 text-5xl font-black">
            Desarrollador Web con ganas de seguir creciendo
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-400">
            Soy Técnico Superior en Desarrollo de Aplicaciones Web (DAW)
            y me apasiona crear aplicaciones modernas, intuitivas y bien
            estructuradas.

            Disfruto trabajando tanto en el frontend como en el backend,
            utilizando tecnologías como React, Next.js, TypeScript, PHP,
            Java y MySQL.

            Actualmente busco una oportunidad como desarrollador web junior
            donde seguir aprendiendo, aportar valor al equipo y crecer
            profesionalmente.
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="grid gap-6"
        >

          <div className="flex gap-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <Code2 className="text-cyan-400" size={34} />
            <div>
              <h3 className="font-bold text-xl">Desarrollo Web</h3>
              <p className="mt-2 text-slate-400">
                React, Next.js, PHP, JavaScript, TypeScript y Java.
              </p>
            </div>
          </div>

          <div className="flex gap-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <Laptop className="text-cyan-400" size={34} />
            <div>
              <h3 className="font-bold text-xl">Tecnologías</h3>
              <p className="mt-2 text-slate-400">
                Tailwind CSS, MySQL, Git, GitHub y Vercel.
              </p>
            </div>
          </div>

          <div className="flex gap-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <GraduationCap className="text-cyan-400" size={34} />
            <div>
              <h3 className="font-bold text-xl">Formación</h3>
              <p className="mt-2 text-slate-400">
                Técnico Superior en Desarrollo de Aplicaciones Web (DAW).
              </p>
            </div>
          </div>

          <div className="flex gap-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <MapPin className="text-cyan-400" size={34} />
            <div>
              <h3 className="font-bold text-xl">Ubicación</h3>
              <p className="mt-2 text-slate-400">
                Madrid, España · Disponible para trabajar.
              </p>
            </div>
          </div>

        </motion.div>

      </div>

    </section>
  );
}