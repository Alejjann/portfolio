"use client";

import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-28">
      <div className="text-center">
        <p className="heading-eyebrow">Portfolio</p>

        <h2 className="font-display mt-4 text-4xl font-bold sm:text-5xl">
          Proyectos Destacados
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Algunos de los proyectos que he desarrollado utilizando diferentes
          tecnologías web.
        </p>
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-cyan-500/20"
          >
            {index === 0 && (
              <span className="absolute left-5 top-5 z-10 rounded-full bg-cyan-500 px-4 py-1 text-xs font-bold uppercase tracking-wide text-slate-950 shadow-lg">
                Destacado
              </span>
            )}

            <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
            </div>

            <div className="p-8">
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 transition hover:border-cyan-400 hover:bg-slate-900/60"
                >
                  <FaGithub />
                  GitHub
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                  >
                    <ExternalLink size={18} />
                    Demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
