import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/shared/ContactForm";
import InteractiveMap from "@/components/maps/InteractiveMap";
import ServicesGrid from "@/components/shared/ServicesGrid";
import AdvantageCard from "@/components/shared/AdvantageCard";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

/* ─── Hero Skyline SVG ─── */
function SkylineSVG() {
  const windows: [number, number][] = [
    [140, 80], [150, 80], [160, 80],
    [140, 100], [155, 100],
    [195, 60], [210, 60], [225, 60], [237, 60],
    [195, 80], [220, 80], [235, 80],
    [195, 100], [208, 100], [230, 100],
    [270, 40], [285, 40], [300, 40],
    [270, 60], [292, 60],
    [270, 80], [280, 80], [295, 80], [308, 80],
    [335, 75], [355, 75], [370, 75],
    [335, 95], [362, 95],
    [480, 90], [495, 90], [510, 90],
    [480, 110], [500, 110], [515, 110],
  ];

  return (
    <svg
      viewBox="0 0 600 420"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d1117" />
          <stop offset="100%" stopColor="#141e2b" />
        </linearGradient>
        <clipPath id="diagClip">
          <polygon points="80,0 600,0 600,420 0,420" />
        </clipPath>
      </defs>
      <rect width="600" height="420" fill="url(#skyGrad)" />
      <g clipPath="url(#diagClip)" opacity="0.85">
        <rect x="20" y="200" width="40" height="220" fill="rgba(255,255,255,0.04)" />
        <rect x="65" y="180" width="55" height="240" fill="rgba(255,255,255,0.05)" />
        <rect x="125" y="220" width="35" height="200" fill="rgba(255,255,255,0.04)" />
        <rect x="165" y="160" width="45" height="260" fill="rgba(255,255,255,0.05)" />
        <rect x="215" y="240" width="30" height="180" fill="rgba(255,255,255,0.04)" />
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
        {windows.map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="6" height="4" fill="rgba(255,230,130,0.55)" />
        ))}
        <rect x="282" y="5" width="2" height="18" fill="rgba(255,255,255,0.3)" />
        <circle cx="283" cy="4" r="2" fill="rgba(200,39,45,0.8)" />
      </g>
    </svg>
  );
}

/* ─── Data ─── */
const projects = [
  { name: "PH Dalmares", category: "Residencial", bg: "linear-gradient(135deg, #1a2942 0%, #0d1117 100%)" },
  { name: "PH Founder", category: "Penthouse", bg: "linear-gradient(135deg, #1a3a2a 0%, #0d2015 100%)" },
  { name: "The Sands", category: "Residencial", bg: "linear-gradient(135deg, #2a1a10 0%, #1a0d08 100%)" },
  { name: "The Point", category: "Corporativo", bg: "linear-gradient(135deg, #1a2030 0%, #0d1420 100%)" },
  { name: "Parque Norte", category: "Mixto", bg: "linear-gradient(135deg, #1e1a2a 0%, #120d1a 100%)" },
];

const advantages = [
  { num: "01", title: "Responsabilidad", description: "Conocemos a fondo las necesidades del cliente y determinamos los costos con precisión." },
  { num: "02", title: "Control Presupuestal", description: "Manejo riguroso para cumplir metas de presupuesto y plazos de entrega." },
  { num: "03", title: "Costo / Beneficio", description: "Identificación cuidadosa de cada requerimiento para garantizar el mayor valor." },
  { num: "04", title: "Integridad ISO", description: "Sistemas de gestión de calidad que aseguran procesos claros en todas las fases." },
  { num: "05", title: "Compromiso", description: "Personal calificado para cada etapa y sistema constructivo." },
  { num: "06", title: "Trabajo en Equipo", description: "Vínculos sólidos para mejorar productividad y elevar estándares de entrega." },
];

const team = [
  { initials: "AA", name: "Arq. Armando Archbold", role: "Gerente de Proyecto" },
  { initials: "LV", name: "Arq. Lisbeth Valencia", role: "Gerente de Proyecto" },
  { initials: "AT", name: "Alexander Torres", role: "Arquitecto Residente" },
  { initials: "MA", name: "Mitzila Arguelles", role: "Directora de Publicidad" },
];

const contactInfo = [
  { icon: Phone, label: "Teléfonos", value: "507 6521-0818 / 507 6955-7776" },
  { icon: Mail, label: "Email", value: "constructorajavac@gmail.com" },
  { icon: MapPin, label: "Ubicación", value: "Ciudad de Panamá, Panamá" },
];

/* ─── PAGE ─── */
export default function HomePage() {
  return (
    <>
      <Header />

      {/* ══ HERO ══ */}
      <section id="inicio" className="relative flex flex-col bg-navy overflow-hidden" style={{ minHeight: "100svh" }}>
        <div className="absolute right-0 top-0 bottom-0 w-full md:w-[58%]" style={{ opacity: 0.9 }}>
          <SkylineSVG />
        </div>
        <div className="absolute inset-0 hidden md:block" style={{ background: "linear-gradient(100deg, #0d1117 42%, transparent 62%)" }} />
        <div className="absolute inset-0 md:hidden" style={{ background: "rgba(13,17,23,0.78)" }} />

        <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-6 pt-24 pb-32">
          <div className="max-w-[460px]">
            <p className="text-primary font-sans text-xs tracking-widest uppercase mb-5">
              Panamá · Desde 2011
            </p>
            <h1 className="font-display text-6xl md:text-7xl leading-[1.05] text-white mb-6">
              <span className="font-light block">Proyectamos</span>
              <span className="font-bold block">tus ideas</span>
            </h1>
            <p className="font-sans text-base leading-relaxed mb-8 max-w-[380px]" style={{ color: "rgba(255,255,255,0.55)" }}>
              Especialistas en construcción industrial, residencial y acabados de alta calidad en Ciudad de Panamá.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#proyectos" className="inline-flex items-center gap-2 bg-primary text-white font-sans font-medium text-sm px-7 py-3.5 hover:bg-red-700 transition-colors duration-200">
                Ver proyectos
              </a>
              <a href="#contacto" className="inline-flex items-center gap-2 font-sans font-medium text-sm px-7 py-3.5 transition-colors duration-200"
                style={{ border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.85)" }}>
                <Phone size={14} />
                Hablemos
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 w-full" style={{ background: "#C8272D" }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-3">
              {[
                { value: "13+", label: "Años de exp." },
                { value: "50+", label: "Proyectos" },
                { value: "100%", label: "Calidad" },
              ].map((stat, i) => (
                <div key={i} className="py-5 flex flex-col items-center justify-center"
                  style={{ borderRight: i < 2 ? "1px solid rgba(0,0,0,0.15)" : "none" }}>
                  <span className="font-display text-3xl font-bold text-white leading-none">{stat.value}</span>
                  <span className="font-sans text-xs tracking-wide uppercase mt-1" style={{ color: "rgba(255,255,255,0.75)" }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ SERVICIOS ══ */}
      <section id="servicios" className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Lo que hacemos</p>
            <h2 className="font-display text-5xl text-white font-light leading-tight">
              Servicios <span className="font-bold">especializados</span>
            </h2>
          </div>
          <ServicesGrid />
        </div>
      </section>

      {/* ══ PROYECTOS ══ */}
      <section id="proyectos" className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Nuestro trabajo</p>
              <h2 className="font-display text-5xl text-navy font-light leading-tight">
                Proyectos <span className="font-bold">destacados</span>
              </h2>
            </div>
            <a href="#contacto" className="hidden sm:inline-flex items-center gap-2 text-navy font-sans text-sm font-medium hover:text-primary transition-colors duration-200">
              Ver todos <ArrowRight size={15} />
            </a>
          </div>
          <div className="grid grid-cols-3 gap-[3px]" style={{ height: "420px" }}>
            {/* Large card */}
            <div className="col-span-2 row-span-2 relative overflow-hidden group cursor-pointer" style={{ background: projects[0].bg }}>
              <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500" style={{ background: projects[0].bg }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }} />
              <div className="absolute bottom-0 left-0 p-6 z-10">
                <span className="text-primary font-sans text-xs tracking-widest uppercase block mb-1">{projects[0].category}</span>
                <h3 className="text-white font-display text-3xl font-bold">{projects[0].name}</h3>
                <p className="font-sans text-xs mt-1 flex items-center gap-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                  <MapPin size={11} /> Ciudad de Panamá
                </p>
              </div>
            </div>
            {/* Small cards */}
            {projects.slice(1).map((proj) => (
              <div key={proj.name} className="relative overflow-hidden group cursor-pointer" style={{ background: proj.bg }}>
                <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500" style={{ background: proj.bg }} />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }} />
                <div className="absolute bottom-0 left-0 p-4 z-10">
                  <span className="text-primary font-sans text-[10px] tracking-widest uppercase block mb-0.5">{proj.category}</span>
                  <h3 className="text-white font-display text-lg font-bold leading-tight">{proj.name}</h3>
                  <p className="font-sans text-[10px] mt-0.5 flex items-center gap-1" style={{ color: "rgba(255,255,255,0.45)" }}>
                    <MapPin size={9} /> Ciudad de Panamá
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ VENTAJAS ══ */}
      <section id="ventajas" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Por qué elegirnos</p>
            <h2 className="font-display text-5xl text-navy font-light leading-tight">
              Ventajas <span className="font-bold">competitivas</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-100">
            {advantages.map((adv) => (
              <AdvantageCard key={adv.num} adv={adv} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ EQUIPO ══ */}
      <section id="equipo" className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Quiénes somos</p>
            <h2 className="font-display text-5xl text-white font-light leading-tight">
              Nuestro <span className="font-bold">equipo</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center gap-4">
                <div className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ border: "2px solid rgba(200,39,45,0.4)", background: "#141e2b" }}>
                  <span className="font-display text-2xl font-bold text-white">{member.initials}</span>
                </div>
                <div>
                  <p className="font-sans font-semibold text-white text-sm leading-snug">{member.name}</p>
                  <p className="font-sans text-xs text-primary mt-1 tracking-wide">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACTO ══ */}
      <section id="contacto" className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            <div>
              <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Contáctenos</p>
              <h2 className="font-display text-5xl text-navy font-light leading-tight mb-8">
                Hablemos de <span className="font-bold">tu proyecto</span>
              </h2>
              <div className="flex flex-col gap-5 mb-8">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center shrink-0">
                        <Icon size={16} className="text-white" />
                      </div>
                      <div>
                        <p className="font-sans text-xs tracking-wide uppercase mb-0.5" style={{ color: "rgba(13,17,23,0.5)" }}>{item.label}</p>
                        <p className="font-sans text-sm text-navy font-medium">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="h-48 overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                <InteractiveMap />
              </div>
            </div>
            <div>
              <p className="font-sans text-sm leading-relaxed mb-6" style={{ color: "rgba(13,17,23,0.6)" }}>
                Cuéntanos los detalles de tu proyecto y uno de nuestros especialistas te contactará en menos de 24 horas.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
