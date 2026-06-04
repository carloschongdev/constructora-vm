"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Inicio",    href: "/",              anchor: null },
  { label: "Servicios", href: "/#servicios",    anchor: "servicios" },
  { label: "Proyectos", href: "/#proyectos",    anchor: "proyectos" },
  { label: "Nosotros",  href: "/quienes-somos", anchor: null },
  { label: "Equipo",    href: "/#equipo",       anchor: "equipo" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const getHref = (link: (typeof navLinks)[0]) => {
    if (pathname === "/" && link.anchor) return `#${link.anchor}`;
    return link.href;
  };

  const contactHref = pathname === "/" ? "#contacto" : "/#contacto";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(13,17,23,0.92)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-primary flex items-center justify-center w-9 h-9 shrink-0">
            <span className="text-white font-sans font-bold text-sm leading-none">VM</span>
          </div>
          <span className="text-white font-sans font-normal tracking-widest uppercase text-xs">
            Constructora VM
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={getHref(link)}
              className="text-white/75 font-sans text-sm hover:text-primary transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          href={contactHref}
          className="hidden md:inline-flex items-center gap-2 bg-primary text-white font-sans font-medium text-sm px-5 py-2.5 hover:bg-red-700 transition-colors duration-200"
        >
          Contáctenos
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div
          className="md:hidden px-6 pb-5 pt-2 flex flex-col gap-4"
          style={{ background: "rgba(13,17,23,0.97)" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={getHref(link)}
              onClick={() => setOpen(false)}
              className="text-white/75 font-sans text-sm hover:text-primary transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={contactHref}
            onClick={() => setOpen(false)}
            className="bg-primary text-white font-sans font-medium text-sm px-5 py-2.5 text-center hover:bg-red-700 transition-colors duration-200"
          >
            Contáctenos
          </Link>
        </div>
      )}
    </header>
  );
}
