"use client";

import Link from "next/link";
import {
  Building2,
  Home,
  Briefcase,
  Paintbrush,
  UtensilsCrossed,
  Scissors,
  ArrowUpRight,
} from "lucide-react";

const services = [
  { icon: Building2, title: "Construcción Industrial", description: "Galeras, bodegas y plantas industriales llave en mano", featured: true, slug: "construccion-industrial" },
  { icon: Home, title: "Edificación Residencial", description: "Diseño y construcción de viviendas, apartamentos y PHs con acabados de primera", featured: false, slug: "edificacion-residencial" },
  { icon: Briefcase, title: "Oficinas y Locales", description: "Construcción y remodelación de espacios comerciales y corporativos", featured: false, slug: "oficinas-y-locales" },
  { icon: Paintbrush, title: "Remodelación y Acabados", description: "Pisos, paredes, cielorrasos, impermeabilización y acabados de construcción", featured: false, slug: "remodelacion-y-acabados" },
  { icon: UtensilsCrossed, title: "Muebles de Cocina", description: "Confección en material hidrofugo Musp con sistema Blum, a la medida de tus planos", featured: false, slug: "muebles-de-cocina" },
  { icon: Scissors, title: "Corte de Precisión", description: "Equipo PlasmaCam para corte de precisión en acero y metales", featured: false, slug: "corte-de-precision" },
];

export default function ServicesGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2px]">
      {services.map((svc) => {
        const Icon = svc.icon;
        const iconBoxStyle = svc.featured
          ? { border: "1px solid rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.15)" }
          : { border: "1px solid rgba(200,39,45,0.5)", background: "rgba(200,39,45,0.12)" };
        const baseStyle: React.CSSProperties = svc.featured
          ? { background: "#C8272D" }
          : { background: "#141e2b", borderBottom: "3px solid transparent" };

        return (
          <Link
            key={svc.title}
            href={`/servicios/${svc.slug}`}
            className="relative p-8 flex flex-col justify-between min-h-[220px] group cursor-pointer transition-colors duration-200 no-underline"
            style={baseStyle}
            onMouseEnter={
              svc.featured
                ? undefined
                : (e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "#1a2638";
                    el.style.borderBottomColor = "#C8272D";
                  }
            }
            onMouseLeave={
              svc.featured
                ? undefined
                : (e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "#141e2b";
                    el.style.borderBottomColor = "transparent";
                  }
            }
          >
            <div>
              <div className="w-10 h-10 flex items-center justify-center mb-5" style={iconBoxStyle}>
                <Icon size={18} className={svc.featured ? "text-white" : "text-primary"} />
              </div>
              <h3 className="font-sans font-bold text-white text-base mb-2">{svc.title}</h3>
              <p
                className="font-sans text-sm leading-relaxed"
                style={{ color: svc.featured ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.45)" }}
              >
                {svc.description}
              </p>
            </div>
            <div className="flex justify-end mt-6">
              <ArrowUpRight
                size={18}
                className={svc.featured ? "text-white/60 group-hover:text-white" : "text-white/25 group-hover:text-primary"}
                style={{ transition: "color 0.2s" }}
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
