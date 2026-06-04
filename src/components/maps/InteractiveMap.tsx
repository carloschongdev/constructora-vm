"use client";

import { MapPin } from "lucide-react";

export default function InteractiveMap() {
  return (
    <div
      className="w-full h-full min-h-[200px] relative overflow-hidden"
      style={{ background: "#e8e4dc" }}
    >
      {/* Grid of lines to simulate map */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#9e9a8e" strokeWidth="0.5" />
          </pattern>
          <pattern id="map-roads" width="128" height="128" patternUnits="userSpaceOnUse">
            <rect width="128" height="128" fill="url(#map-grid)" />
            <path d="M 64 0 L 64 128" fill="none" stroke="#9e9a8e" strokeWidth="2" />
            <path d="M 0 64 L 128 64" fill="none" stroke="#9e9a8e" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#map-roads)" />
      </svg>

      {/* Center pin */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col items-center gap-1">
          <div className="bg-primary p-2 rounded-full shadow-lg">
            <MapPin size={18} className="text-white" />
          </div>
          <span className="text-xs font-sans font-medium text-navy bg-white px-2 py-0.5 shadow">
            Constructora VM
          </span>
        </div>
      </div>
    </div>
  );
}
