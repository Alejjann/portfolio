"use client";

import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import { Check, Copy } from "lucide-react";
import { motion } from "framer-motion";

const EMAIL = "alejan27do@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — the mailto link below still works.
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-10 sm:p-14"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative text-center">
          <p className="heading-eyebrow">Contacto</p>

          <h2 className="font-display mt-4 text-3xl font-bold sm:text-4xl">
            ¿Hablamos?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            Estoy buscando una oportunidad como desarrollador web. Si crees
            que puedo encajar en tu equipo, estaré encantado de hablar
            contigo.
          </p>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Respuesta en menos de 24h
          </span>
        </div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-800 p-6 transition hover:border-cyan-400">
            <a
              href={`mailto:${EMAIL}`}
              className="flex flex-1 items-center gap-4"
            >
              <FaEnvelope className="text-cyan-400" size={20} />
              <div>
                <h3 className="font-semibold">Correo</h3>
                <p className="text-slate-400">{EMAIL}</p>
              </div>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copiar correo"
              className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-cyan-400"
            >
              {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
            </button>
          </div>

          <a
            href="tel:+34640790647"
            className="flex items-center gap-4 rounded-2xl border border-slate-800 p-6 transition hover:border-cyan-400"
          >
            <FaPhone className="text-cyan-400" size={20} />
            <div>
              <h3 className="font-semibold">Teléfono</h3>
              <p className="text-slate-400">640 790 647</p>
            </div>
          </a>

          <a
            href="https://github.com/Alejjann"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-slate-800 p-6 transition hover:border-cyan-400"
          >
            <FaGithub className="text-cyan-400" size={20} />
            <div>
              <h3 className="font-semibold">GitHub</h3>
              <p className="text-slate-400">github.com/Alejjann</p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/alejandro-d%C3%ADaz-oliva-559b1a260/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-slate-800 p-6 transition hover:border-cyan-400"
          >
            <FaLinkedin className="text-cyan-400" size={20} />
            <div>
              <h3 className="font-semibold">LinkedIn</h3>
              <p className="text-slate-400">Alejandro Díaz Oliva</p>
            </div>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
