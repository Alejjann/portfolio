"use client";

import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center pt-32 pb-20">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

      <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      >
          <span className="inline-block px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            Disponible para trabajar
          </span>

          <h1 className="mt-6 text-6xl font-black leading-tight lg:text-7xl">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Hola, soy </span><br />
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Alejandro Díaz Oliva
          </span>
        </h1>

      <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
        Desarrollador Web Junior especializado en React, Next.js, TypeScript y PHP.
        Me apasiona crear aplicaciones modernas, optimizadas y con una gran experiencia
        de usuario. Actualmente busco una oportunidad para seguir creciendo profesionalmente.
      </p>

<div className="mt-10 flex flex-wrap gap-4">

  <a
    href="#projects"
    className="rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-slate-950 transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/40"
  >
    Ver proyectos
  </a>

  <a
    href="/AlejandroDO_CV_2026.pdf"
    target="_blank"
    className="rounded-xl border border-slate-700 px-8 py-4 transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:bg-slate-900"
  >
    Descargar CV
  </a>

</div>

{/* 👇 PEGA ESTE BLOQUE AQUÍ */}

<div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">

  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-center">
    <h3 className="text-2xl font-bold text-cyan-400">5+</h3>
    <p className="mt-1 text-sm text-slate-400">Proyectos</p>
  </div>

  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-center">
    <h3 className="text-2xl font-bold text-cyan-400">DAW</h3>
    <p className="mt-1 text-sm text-slate-400">Titulación</p>
  </div>

  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-center">
    <h3 className="text-2xl font-bold text-cyan-400">Madrid</h3>
    <p className="mt-1 text-sm text-slate-400">Ubicación</p>
  </div>

  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-center">
    <h3 className="text-1`5xl font-bold text-cyan-400">Disponible</h3>
    <p className="mt-1 text-sm text-slate-400">Para trabajar</p>
  </div>

</div>

{/* 👆 Y después siguen los iconos */}

<div className="flex gap-6 mt-10 text-3xl">

  <a href="https://github.com/Alejjann" target="_blank" rel="noopener noreferrer">
    <FaGithub className="hover:text-cyan-400 transition" />
  </a>

  <a
    href="https://www.linkedin.com/in/alejandro-d%C3%ADaz-oliva-559b1a260/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaLinkedin className="hover:text-cyan-400 transition" />
  </a>

  <a href="mailto:alejan27do@gmail.com">
    <FaEnvelope className="hover:text-cyan-400 transition" />
  </a>

</div>

       </motion.div>

<motion.div
  className="flex justify-center"
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
>
          <Image
             src="/profile_A.png"
             alt="Alejandro Díaz Oliva"
             width={420}
             height={420}
             quality={100}
             priority
            className="rounded-full border-4 border-cyan-500 object-cover shadow-[0_0_100px_rgba(34,211,238,.35)] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_140px_rgba(34,211,238,.55)]"
          />

  </motion.div>
      </div>

    </section>
  );
} 