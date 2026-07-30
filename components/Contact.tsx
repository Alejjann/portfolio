import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10">

        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Contacto
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            ¿Hablamos?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            Estoy buscando una oportunidad como desarrollador web.
            Si crees que puedo encajar en tu equipo, estaré encantado de hablar contigo.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          <a
            href="mailto:alejan27do@gmail.com"
            className="flex items-center gap-4 rounded-2xl border border-slate-800 p-6 transition hover:border-cyan-400"
          >
            <FaEnvelope className="text-cyan-400" />
            <div>
              <h3 className="font-semibold">Correo</h3>
              <p className="text-slate-400">alejan27do@gmail.com</p>
            </div>
          </a>

          <a
            href="tel:+34640790647"
            className="flex items-center gap-4 rounded-2xl border border-slate-800 p-6 transition hover:border-cyan-400"
          >
            <FaPhone className="text-cyan-400" />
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
            <FaGithub className="text-cyan-400" />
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
        <FaLinkedin className="text-cyan-400" />
            <div>
              <h3 className="font-semibold">LinkedIn</h3>
              <p className="text-slate-400">
                Alejandro Díaz Oliva
              </p>
            </div>
          </a>

        </div>

      </div>
    </section>
  );
}