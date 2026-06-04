"use client";

import { useState } from "react";
import { sendEmailWithFallback } from "@/lib/email";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const result = await sendEmailWithFallback(form);
    if (result.ok) {
      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } else {
      setStatus("error");
      setErrorMsg(result.error ?? "Error desconocido");
    }
  };

  const inputClass =
    "w-full bg-white border border-gray-200 px-4 py-3 text-navy font-sans text-sm placeholder-gray-400 focus:outline-none focus:border-primary transition-colors duration-200";

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <CheckCircle size={48} className="text-primary" />
        <h3 className="font-display text-2xl text-navy font-semibold">
          ¡Mensaje enviado!
        </h3>
        <p className="text-navy/60 font-sans text-sm max-w-xs">
          Nos pondremos en contacto contigo a la brevedad posible.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-primary font-sans text-sm underline hover:no-underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Nombre completo *"
          required
          value={form.name}
          onChange={handleChange}
          className={inputClass}
        />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico *"
          required
          value={form.email}
          onChange={handleChange}
          className={inputClass}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="tel"
          name="phone"
          placeholder="Teléfono"
          value={form.phone}
          onChange={handleChange}
          className={inputClass}
        />
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className={inputClass}
          style={{ color: form.subject ? "#0d1117" : "#9ca3af" }}
        >
          <option value="">Tipo de proyecto</option>
          <option value="Industrial">Construcción Industrial</option>
          <option value="Residencial">Edificación Residencial</option>
          <option value="Oficinas">Oficinas y Locales</option>
          <option value="Remodelación">Remodelación y Acabados</option>
          <option value="Muebles">Muebles de Cocina</option>
          <option value="Corte">Corte de Precisión</option>
          <option value="Otro">Otro</option>
        </select>
      </div>
      <textarea
        name="message"
        placeholder="Cuéntanos sobre tu proyecto *"
        required
        rows={5}
        value={form.message}
        onChange={handleChange}
        className={inputClass + " resize-none"}
      />

      {status === "error" && (
        <div className="flex items-center gap-2 text-red-600 font-sans text-sm">
          <AlertCircle size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="flex items-center justify-center gap-2 bg-primary text-white font-sans font-medium text-sm px-6 py-3.5 hover:bg-red-700 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send size={15} />
            Enviar mensaje
          </>
        )}
      </button>
    </form>
  );
}
