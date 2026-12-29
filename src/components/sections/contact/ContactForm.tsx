"use client";

import type { FormEvent } from "react";

import { contactData } from "@/data/contact";

const fields = [
  { name: "name", label: "Nombre completo", type: "text", autoComplete: "name" },
  { name: "email", label: "Correo electrónico", type: "email", autoComplete: "email" },
  { name: "subject", label: "Asunto", type: "text", autoComplete: "off" },
] as const;

const inputClass =
  "w-full rounded-xl border border-white/15 bg-brand-slate px-5 py-4 text-white " +
  "placeholder:text-gray-500 transition-[border-color] duration-150 ease-out " +
  "focus:border-brand-yellow focus:outline-none";

/**
 * Sin backend todavía: al enviar, abre el cliente de correo del visitante con
 * el mensaje ya redactado y dirigido al correo oficial de la Liga.
 */
export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const subject = String(data.get("subject") || "Contacto desde la web");
    const body = [
      String(data.get("message") ?? ""),
      "",
      `— ${data.get("name")} (${data.get("email")})`,
    ].join("\n");

    window.location.href = `mailto:${contactData.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {fields.map((field) => (
        <div key={field.name}>
          <label
            htmlFor={`contact-${field.name}`}
            className="mb-2 block text-sm font-medium text-gray-200"
          >
            {field.label}
          </label>
          <input
            id={`contact-${field.name}`}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            required={field.name !== "subject"}
            className={inputClass}
          />
        </div>
      ))}

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-medium text-gray-200"
        >
          Mensaje
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-xl bg-brand-yellow px-6 py-3 font-semibold text-brand-black transition-[transform,filter] duration-150 ease-out hover:brightness-110 motion-safe:active:scale-[0.97]"
      >
        Enviar mensaje
      </button>

      <p className="text-sm text-gray-400">
        Se abrirá tu aplicación de correo con el mensaje listo para enviar a{" "}
        {contactData.email}.
      </p>
    </form>
  );
}
