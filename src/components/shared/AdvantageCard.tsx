"use client";

interface Advantage {
  num: string;
  title: string;
  description: string;
}

export default function AdvantageCard({ adv }: { adv: Advantage }) {
  return (
    <div
      className="bg-white p-8 relative overflow-hidden cursor-pointer"
      style={{ borderTop: "3px solid #e5e7eb", transition: "border-color 0.2s" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderTopColor = "#C8272D";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderTopColor = "#e5e7eb";
      }}
    >
      <span
        className="absolute top-4 right-4 font-display text-7xl font-bold leading-none select-none pointer-events-none"
        style={{ color: "rgba(200,39,45,0.10)" }}
      >
        {adv.num}
      </span>
      <h3 className="font-sans font-bold text-navy text-base mb-3 relative z-10">{adv.title}</h3>
      <p
        className="font-sans text-sm leading-relaxed relative z-10"
        style={{ color: "rgba(13,17,23,0.55)" }}
      >
        {adv.description}
      </p>
    </div>
  );
}
