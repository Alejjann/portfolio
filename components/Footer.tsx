import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div>
          <h3 className="text-xl font-bold">
          </h3>
          <p className="mt-2 text-slate-400">
          </p>
        </div>

       
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Alejandro Díaz Oliva. Todos los derechos reservados.
      </p>
    </footer>
  );
}