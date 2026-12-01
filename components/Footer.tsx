import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { ArrowUp } from "lucide-react";

const links = [
  { name: "Sobre mí", href: "#about" },
  { name: "Tecnologías", href: "#skills" },
  { name: "Experiencia", href: "#experience" },
  { name: "Proyectos", href: "#projects" },
  { name: "Contacto", href: "#contact" },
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

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 md:flex-row md:items-start md:justify-between">
        <div className="text-center md:text-left">
          <a href="#" className="font-display text-xl font-bold text-white">
            Alejandro<span className="text-cyan-400">.</span>
          </a>
          <p className="mt-2 max-w-xs text-sm text-slate-400">
            Desarrollador Web Junior especializado en React, Next.js,
            TypeScript y PHP.
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="transition hover:text-cyan-400"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 px-6 pt-6 text-center sm:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Alejandro Díaz Oliva. Todos los
          derechos reservados.
        </p>

        <a
          href="#"
          aria-label="Volver arriba"
          className="flex items-center gap-2 text-sm text-slate-500 transition hover:text-cyan-400"
        >
          Volver arriba
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
