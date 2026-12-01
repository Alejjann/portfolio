"use client";

import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { ArrowDown, Download } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { value: "DAW", label: "Titulación" },
  { value: "Madrid", label: "Ubicación" },
  { value: "Inmediata", label: "Disponibilidad" },
  { value: "Remoto", label: "Modalidad" },
];

const socials = [
  { icon: FaGithub, href: "https://github.com/Alejjann", label: "GitHub" },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/alejandro-d%C3%ADaz-oliva-559b1a260/",
    label: "LinkedIn",
  },
  { icon: FaEnvelope, href: "mailto:alejan27do@gmail.com", label: "Email" },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            Disponible para trabajar
          </span>

          <h1 className="font-display mt-6 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Hola, soy
            <br />
            <span className="text-gradient">Alejandro Díaz Oliva</span>
          </h1>

          <p className="mt-4 text-xl font-semibold text-slate-300">
            Desarrollador Web Junior
          </p>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            Especializado en React, Next.js, TypeScript y PHP. Me apasiona
            crear aplicaciones modernas, optimizadas y con una gran
            experiencia de usuario. Actualmente busco una oportunidad para
            seguir creciendo profesionalmente.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group relative overflow-hidden rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-slate-950 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-cyan-500/40"
            >
              Ver proyectos
            </a>

            <a
              href="/AlejandroDO_CV_2026.pdf"
              target="_blank"
              className="flex items-center gap-2 rounded-xl border border-slate-700 px-8 py-4 font-semibold transition-all duration-300 hover:scale-[1.03] hover:border-cyan-400 hover:bg-slate-900"
            >
              <Download size={18} />
              Descargar CV
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-center"
              >
                <h3 className="text-xl font-bold text-cyan-400">
                  {stat.value}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-800 bg-slate-900/60 text-xl text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
              >
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative flex justify-center"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="relative">
            <div className="absolute inset-0 -z-10 animate-pulse rounded-full bg-gradient-to-br from-cyan-500/40 to-indigo-500/40 blur-3xl" />

            <Image
              src="/profile_A.png"
              alt="Alejandro Díaz Oliva"
              width={420}
              height={420}
              quality={100}
              priority
              className="rounded-full border-4 border-cyan-500/80 object-cover shadow-[0_0_100px_rgba(34,211,238,.35)] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_140px_rgba(34,211,238,.55)]"
            />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -right-4 top-6 rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur"
            >
              <p className="text-xs text-slate-400">Stack principal</p>
              <p className="font-semibold text-cyan-400">React · Next.js</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-2 -left-6 rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur"
            >
              <p className="font-semibold text-white">
                +2 <span className="text-slate-400 font-normal">proyectos</span>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Ir a la siguiente sección"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-slate-500 transition hover:text-cyan-400 sm:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={28} />
      </motion.a>
    </section>
  );
}
