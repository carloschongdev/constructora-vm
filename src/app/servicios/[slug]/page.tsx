import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Building2,
  Home,
  Briefcase,
  Paintbrush,
  UtensilsCrossed,
  Scissors,
  Check,
  ArrowRight,
  MapPin,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { services } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Home,
  Briefcase,
  Paintbrush,
  UtensilsCrossed,
  Scissors,
};

const relatedProjects = [
  { name: "PH Dalmares", category: "Residencial", bg: "linear-gradient(135deg, #1a2942 0%, #0d1117 100%)" },
  { name: "The Point", category: "Corporativo", bg: "linear-gradient(135deg, #1a2030 0%, #0d1420 100%)" },
  { name: "Parque Norte", category: "Mixto", bg: "linear-gradient(135deg, #1e1a2a 0%, #120d1a 100%)" },
];

const processSteps = [
  { num: "01", title: "Consulta inicial", description: "Evaluamos tus necesidades, el terreno y el alcance del proyecto en una reunión sin costo." },
  { num: "02", title: "Propuesta y presupuesto", description: "Presentamos un presupuesto detallado con desglose de materiales, mano de obra y tiempos." },
  { num: "03", title: "Ejecución", description: "Iniciamos la obra con supervisión técnica continua y reportes periódicos de avance." },
  { num: "04", title: "Entrega y garantía", description: "Hacemos entrega formal del proyecto con garantía escrita y manual de mantenimiento." },
];

export async function generateStaticParams() {
  return [
    { slug: "construccion-industrial" },
    { slug: "edificacion-residencial" },
    { slug: "oficinas-y-locales" },
    { slug: "remodelacion-y-acabados" },
    { slug: "muebles-de-cocina" },
    { slug: "corte-de-precision" },
  ];
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon] ?? Building2;

  return (
    <>
      <Header />

      {/* ══ HERO ══ */}
      <section className="bg-navy pt-24 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 80% 50%, rgba(200,39,45,0.08) 0%, transparent 65%)" }}
        />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <p className="text-primary font-sans text-xs tracking-widest uppercase mb-4">Nuestros Servicios</p>
          <h1 className="font-display text-6xl md:text-7xl text-white font-light leading-[1.05] mb-6 max-w-2xl">
            {service.title}
          </h1>
          <p className="font-sans text-base leading-relaxed max-w-[480px] mb-8" style={{ color: "rgba(255,255,255,0.55)" }}>
            {service.shortDescription}
          </p>
          <Link
            href="/#contacto"
            className="inline-flex items-center gap-2 bg-primary text-white font-sans font-medium text-sm px-7 py-3.5 hover:bg-red-700 transition-colors duration-200"
          >
            Solicitar cotización
          </Link>
        </div>
      </section>

      {/* ══ DESCRIPCIÓN ══ */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <div className="w-12 h-12 flex items-center justify-center mb-6"
                style={{ border: "1px solid rgba(200,39,45,0.5)", background: "rgba(200,39,45,0.08)" }}>
                <Icon size={22} className="text-primary" />
              </div>
              <div className="flex flex-col gap-5">
                {service.fullDescription.map((para, i) => (
                  <p key={i} className="font-sans text-base leading-relaxed" style={{ color: "rgba(13,17,23,0.65)" }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-sans font-bold text-navy text-base mb-6 tracking-wide uppercase text-xs" style={{ color: "rgba(13,17,23,0.5)" }}>
                ¿Qué incluye?
              </h3>
              <ul className="flex flex-col gap-4">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={11} className="text-white" />
                    </div>
                    <span className="font-sans text-sm leading-relaxed text-navy">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROCESO ══ */}
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Cómo trabajamos</p>
            <h2 className="font-display text-5xl text-navy font-light leading-tight">
              Nuestro <span className="font-bold">proceso</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2px]">
            {processSteps.map((step) => (
              <div key={step.num} className="bg-white p-8">
                <span className="font-display text-4xl font-bold text-primary block mb-4">{step.num}</span>
                <h3 className="font-sans font-bold text-navy text-base mb-2">{step.title}</h3>
                <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(13,17,23,0.55)" }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PROYECTOS RELACIONADOS ══ */}
      <section className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-primary font-sans text-xs tracking-widest uppercase mb-3">Trabajos recientes</p>
              <h2 className="font-display text-5xl text-white font-light leading-tight">
                Proyectos <span className="font-bold">relacionados</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[3px]" style={{ height: "260px" }}>
            {relatedProjects.map((proj) => (
              <div key={proj.name} className="relative overflow-hidden group cursor-pointer" style={{ background: proj.bg }}>
                <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500" style={{ background: proj.bg }} />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }} />
                <div className="absolute bottom-0 left-0 p-5 z-10">
                  <span className="text-primary font-sans text-[10px] tracking-widest uppercase block mb-0.5">{proj.category}</span>
                  <h3 className="text-white font-display text-xl font-bold leading-tight">{proj.name}</h3>
                  <p className="font-sans text-[10px] mt-0.5 flex items-center gap-1" style={{ color: "rgba(255,255,255,0.45)" }}>
                    <MapPin size={9} /> Ciudad de Panamá
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="bg-navy py-20 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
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
