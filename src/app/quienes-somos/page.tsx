"use client";

import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  TrendingUp,
  DollarSign,
  LayoutGrid,
  Settings2,
  ShieldCheck,
  Award,
  Shield,
  Users,
  ArrowRight,
} from "lucide-react";

/* ─── Skyline SVG (same as homepage, lower opacity) ─── */
function SkylineSVG() {
  return (
    <svg
      viewBox="0 0 600 420"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <clipPath id="diagClipQS">
          <polygon points="0,0 600,0 600,420 0,420" />
        </clipPath>
      </defs>
      <g clipPath="url(#diagClipQS)" opacity="0.25">
        <rect x="50" y="140" width="60" height="280" fill="rgba(255,255,255,0.08)" />
        <rect x="120" y="100" width="50" height="320" fill="rgba(255,255,255,0.10)" />
        <rect x="180" y="130" width="70" height="290" fill="rgba(255,255,255,0.09)" />
        <rect x="260" y="80" width="55" height="340" fill="rgba(255,255,255,0.11)" />
        <rect x="325" y="150" width="45" height="270" fill="rgba(255,255,255,0.08)" />
        <rect x="130" y="60" width="45" height="360" fill="rgba(255,255,255,0.13)" />
        <rect x="185" y="40" width="65" height="380" fill="rgba(255,255,255,0.16)" />
        <rect x="260" y="20" width="55" height="400" fill="rgba(255,255,255,0.18)" />
        <rect x="325" y="55" width="75" height="365" fill="rgba(255,255,255,0.15)" />
        <rect x="410" y="90" width="50" height="330" fill="rgba(255,255,255,0.12)" />
        <rect x="470" y="70" width="60" height="350" fill="rgba(255,255,255,0.14)" />
        <rect x="540" y="110" width="55" height="310" fill="rgba(255,255,255,0.10)" />
      </g>
    </svg>
  );
}

/* ─── Data ─── */
const objectives = [
  { icon: TrendingUp, title: "Crecimiento Sostenible", description: "Expandimos nuestras operaciones de manera responsable, fortaleciendo capacidades sin comprometer la calidad." },
  { icon: DollarSign, title: "Rentabilidad", description: "Gestionamos eficientemente recursos para ofrecer precios competitivos con márgenes que sostienen la excelencia." },
  { icon: LayoutGrid, title: "Diversificación", description: "Ampliamos nuestra oferta de servicios para atender proyectos industriales, residenciales y comerciales." },
  { icon: Settings2, title: "Gestión Eficiente", description: "Optimizamos procesos con metodologías modernas que reducen tiempos y costos sin sacrificar calidad." },
  { icon: ShieldCheck, title: "Minimización de Riesgos", description: "Identificamos y mitigamos riesgos técnicos y financieros en cada etapa del proyecto." },
  { icon: Award, title: "Calidad", description: "Aplicamos estándares de control de calidad en materiales, ejecución y entrega de cada obra." },
];

const values = [
  {
    icon: Shield,
    title: "Integridad",
    description: "Los claros sistemas de Gestión de Calidad, como ISO, ayudan a establecer procesos claros y eficientes que aseguran la calidad y la integridad en todas las fases del proyecto.",
  },
  {
    icon: Users,
    title: "Compromiso con el Cliente",
    description: "Estamos comprometidos con nuestros clientes en formar y reforzar relaciones de la mejor manera para poder impulsar su satisfacción, su fidelidad con nuestra empresa y forjar lazos a largo plazo.",
  },
  {
    icon: Users,
    title: "Trabajo en Equipo",
    description: "Queremos impulsar con nuestros colaboradores y miembros de nuestra organización el trabajo en equipo para así fortalecer vínculos con la empresa, mejorar productividad, y elevar la moral.",
  },
];

const team = [
  { initials: "AA", name: "Arq. Armando Archbold", role: "Gerente de Proyecto" },
  { initials: "LV", name: "Arq. Lisbeth Valencia", role: "Gerente de Proyecto" },
  { initials: "AT", name: "Alexander Torres", role: "Arquitecto Residente" },
  { initials: "MA", name: "Mitzila Arguelles", role: "Directora de Publicidad" },
];

export default function QuienesSomosPage() {
  return (
    <>
      <Header />

      {/* ══ HERO ══ */}
      <section className="relative flex items-center bg-navy overflow-hidden" style={{ minHeight: "480px", paddingTop: "64px" }}>
        <div className="absolute inset-0" style={{ opacity: 0.4 }}>
          <SkylineSVG />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(13,17,23,0.95) 50%, rgba(13,17,23,0.6) 100%)" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <p className="text-primary font-sans text-xs tracking-widest uppercase mb-4">La empresa</p>
          <h1 className="font-display text-6xl md:text-7xl text-white font-light leading-[1.05] mb-6">
            Quiénes <span className="font-bold">somos</span>
          </h1>
          <p className="font-sans text-base leading-relaxed max-w-[520px]" style={{ color: "rgba(255,255,255,0.6)" }}>
            Empresa con base en Panamá que une los conocimientos de profesionales en los campos de la arquitectura,
            edificación, remodelación, acabados, restauración y diseño de espacios.
          </p>
        </div>
      </section>

      {/* ══ QUIÉNES SOMOS ══ */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Sobre nosotros</p>
              <h2 className="font-display text-5xl text-navy font-light leading-tight mb-6">
                La <span className="font-bold">empresa</span>
              </h2>
              <p className="font-sans text-base leading-relaxed mb-6" style={{ color: "rgba(13,17,23,0.65)" }}>
                La empresa CONSTRUCTORA V&amp;M, es una empresa con base en Panamá que une los conocimientos de
                profesionales en los Campos de la arquitectura, edificación, remodelación, acabados, restauración y
                diseño de espacios, con el fin de ofrecer un servicio completo para el desarrollo de proyectos
                competitivos a particulares y empresas.
              </p>
              <p className="font-sans text-base leading-relaxed" style={{ color: "rgba(13,17,23,0.65)" }}>
                Nuestro compromiso es entregar proyectos de alta calidad que satisfagan las necesidades de nuestros
                clientes, utilizando las técnicas y herramientas más modernas del sector constructivo.
              </p>
            </div>
            <div className="bg-navy p-8 lg:p-10">
              {["Arquitectura", "Construcción", "Diseño"].map((kw, i) => (
                <div key={kw} className="flex items-center gap-5 py-5" style={{ borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
                  <span className="font-display text-4xl font-bold" style={{ color: "#C8272D" }}>
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl font-light text-white">{kw}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ NUESTRA HISTORIA ══ */}
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Desde 2011</p>
            <h2 className="font-display text-5xl text-navy font-light leading-tight mb-12">
              Nuestra <span className="font-bold">Historia</span>
            </h2>
            <div className="flex gap-8">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-primary shrink-0 mt-1" />
                <div className="w-[2px] flex-1 mt-2" style={{ background: "rgba(200,39,45,0.2)" }} />
              </div>
              <div className="pb-4">
                <span className="font-display text-3xl font-bold text-primary block mb-3">2011</span>
                <p className="font-sans text-base leading-relaxed" style={{ color: "rgba(13,17,23,0.65)" }}>
                  Desde el año 2011, ha sido una empresa especializada en la rama de la Construcción de proyectos
                  industriales y Comerciales, sabemos que toda inversión requiere de soluciones integrales, es por eso
                  que damos resultados óptimos y seguros que cumple con las necesidades, prioridades y exigencias de
                  nuestros clientes, utilizando las técnicas y herramientas más modernos de la Construcción y
                  Remodelación, brindándoles la confianza de una inversión segura.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ OBJETIVOS ══ */}
      <section className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-4">
            <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Lo que buscamos</p>
            <h2 className="font-display text-5xl text-white font-light leading-tight mb-3">
              Nuestros <span className="font-bold">Objetivos</span>
            </h2>
            <p className="font-sans text-sm leading-relaxed max-w-2xl mb-12" style={{ color: "rgba(255,255,255,0.5)" }}>
              Nuestro objetivo, más allá de ofrecer un buen servicio, es el compromiso continuo en la búsqueda
              constante de nuevas alternativas para su prestación, contribuyendo de esta manera, en la competitividad
              de su empresa.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2px]">
            {objectives.map((obj) => {
              const Icon = obj.icon;
              return (
                <div
                  key={obj.title}
                  className="p-8 group transition-colors duration-200"
                  style={{ background: "#141e2b", borderBottom: "3px solid transparent" }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.background = "#1a2638";
                    el.style.borderBottomColor = "#C8272D";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.background = "#141e2b";
                    el.style.borderBottomColor = "transparent";
                  }}
                >
                  <div className="w-10 h-10 flex items-center justify-center mb-5"
                    style={{ border: "1px solid rgba(200,39,45,0.5)", background: "rgba(200,39,45,0.12)" }}>
                    <Icon size={18} className="text-primary" />
                  </div>
                  <h3 className="font-sans font-bold text-white text-base mb-2">{obj.title}</h3>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {obj.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ VALORES ══ */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Lo que nos guía</p>
            <h2 className="font-display text-5xl text-navy font-light leading-tight">
              Nuestros <span className="font-bold">Valores</span>
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="flex items-start gap-6 p-8 transition-colors duration-200"
                  style={{ background: "#f9f9f7", borderTop: "3px solid transparent" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderTopColor = "#C8272D";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderTopColor = "transparent";
                  }}
                >
                  <div className="w-12 h-12 bg-primary flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-navy text-lg mb-2">{val.title}</h3>
                    <p className="font-sans text-base leading-relaxed" style={{ color: "rgba(13,17,23,0.6)" }}>
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ VISIÓN ══ */}
      <section className="bg-navy py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <SkylineSVG />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <p className="text-primary font-sans text-xs tracking-widest uppercase mb-6">Nuestra visión</p>
          <span className="font-display text-8xl font-bold leading-none select-none block mb-2" style={{ color: "rgba(200,39,45,0.25)" }}>&ldquo;</span>
          <p className="font-display text-3xl md:text-4xl text-white font-light leading-snug -mt-8">
            Queremos ser reconocidos por la calidad en la ejecución de nuestros proyectos, como una empresa líder en
            mantenimiento industrial, residencial, comercial y construcción de obras civiles para posicionarnos a nivel
            nacional y en el exterior como la mejor alternativa del mercado.
          </p>
          <span className="font-display text-8xl font-bold leading-none select-none block mt-2" style={{ color: "rgba(200,39,45,0.25)" }}>&rdquo;</span>
        </div>
      </section>

      {/* ══ EQUIPO ══ */}
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Las personas detrás</p>
            <h2 className="font-display text-5xl text-navy font-light leading-tight">
              Nuestro <span className="font-bold">equipo</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center gap-4">
                <div className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ border: "2px solid rgba(200,39,45,0.4)", background: "#0d1117" }}>
                  <span className="font-display text-2xl font-bold text-navy">{member.initials}</span>
                </div>
                <div>
                  <p className="font-sans font-semibold text-navy text-sm leading-snug">{member.name}</p>
                  <p className="font-sans text-xs text-primary mt-1 tracking-wide">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="bg-navy py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display text-5xl text-white font-light leading-tight mb-4">
            ¿Listo para proyectar <span className="font-bold">tu idea?</span>
          </h2>
          <p className="font-sans text-base mb-8" style={{ color: "rgba(255,255,255,0.5)" }}>
            Cuéntanos tu proyecto y uno de nuestros especialistas te contactará en menos de 24 horas.
          </p>
          <Link
            href="/#contacto"
            className="inline-flex items-center gap-2 bg-primary text-white font-sans font-medium text-sm px-8 py-4 hover:bg-red-700 transition-colors duration-200"
          >
            Contáctenos <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
