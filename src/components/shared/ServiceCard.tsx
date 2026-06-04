"use client";

import { ArrowUpRight } from "lucide-react";

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  featured: boolean;
}

export default function ServiceCard({ svc }: { svc: Service }) {
  const Icon = svc.icon;
  const iconBoxStyle = svc.featured
    ? { border: "1px solid rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.15)" }
    : { border: "1px solid rgba(200,39,45,0.5)", background: "rgba(200,39,45,0.12)" };

  const baseStyle: React.CSSProperties = svc.featured
    ? { background: "#C8272D" }
    : { background: "#141e2b", borderBottom: "3px solid transparent" };

  return (
    <div
      className="relative p-8 flex flex-col justify-between min-h-[220px] group cursor-pointer transition-colors duration-200"
      style={baseStyle}
      onMouseEnter={
        svc.featured
          ? undefined
          : (e) => {
              const el = e.currentTarget as HTMLDivElement;
              el.style.background = "#1a2638";
              el.style.borderBottomColor = "#C8272D";
            }
      }
      onMouseLeave={
        svc.featured
          ? undefined
          : (e) => {
              const el = e.currentTarget as HTMLDivElement;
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
    </div>
  );
}
