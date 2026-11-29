"use client";

import * as React from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/negocio";

const VEHICULOS = ["Auto", "Moto", "Camioneta", "Utilitario", "Alta gama (Hilux, Ranger, Amarok…)"];
const SERVICIOS = ["Lavado completo", "Lavado + tapizados", "Lavado + limpieza de interiores", "Lavado + encerado", "Full (todo)"];

// Turnos cada 30 minutos de 9:00 a 17:00 (cierra 18:00).
const HORAS = Array.from({ length: 17 }, (_, i) => {
  const m = 9 * 60 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${m % 60 === 0 ? "00" : "30"}`;
});

function hoyISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function fechaLinda(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
}

const field =
  "w-full rounded-xl border border-line bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30";

export function BookingForm() {
  const [nombre, setNombre] = React.useState("");
  const [vehiculo, setVehiculo] = React.useState(VEHICULOS[0]);
  const [servicio, setServicio] = React.useState(SERVICIOS[0]);
  const [dia, setDia] = React.useState("");
  const [hora, setHora] = React.useState("10:00");
  const [nota, setNota] = React.useState("");
  const [listo, setListo] = React.useState(false);
  const [min, setMin] = React.useState("");

  React.useEffect(() => {
    const h = hoyISO();
    setMin(h);
    setDia((d) => d || h);
  }, []);

  const mensaje =
    `Hola Global D! Quiero reservar un turno.\n` +
    `• Nombre: ${nombre || "-"}\n` +
    `• Vehículo: ${vehiculo}\n` +
    `• Servicio: ${servicio}\n` +
    `• Día: ${fechaLinda(dia)}\n` +
    `• Hora: ${hora}\n` +
    (nota ? `• Comentario: ${nota}\n` : "") +
    `Avísenme por acá cuando el auto esté listo. Gracias!`;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setListo(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-line bg-card p-6 sm:grid-cols-2 sm:p-8">
      <label className="grid gap-1.5 text-sm sm:col-span-2">
        <span className="text-muted">Tu nombre</span>
        <input id="turno-nombre" required value={nombre} onChange={(e) => { setNombre(e.target.value); setListo(false); }} placeholder="Ej: Juan Pérez" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">Vehículo</span>
        <select id="turno-vehiculo" value={vehiculo} onChange={(e) => { setVehiculo(e.target.value); setListo(false); }} className={field}>
          {VEHICULOS.map((v) => <option key={v}>{v}</option>)}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">Servicio</span>
        <select id="turno-servicio" value={servicio} onChange={(e) => { setServicio(e.target.value); setListo(false); }} className={field}>
          {SERVICIOS.map((v) => <option key={v}>{v}</option>)}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">Día</span>
        <input id="turno-dia" type="date" required min={min} value={dia} onChange={(e) => { setDia(e.target.value); setListo(false); }} className={field} />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">Hora</span>
        <select id="turno-hora" value={hora} onChange={(e) => { setHora(e.target.value); setListo(false); }} className={field}>
          {HORAS.map((h) => <option key={h}>{h}</option>)}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm sm:col-span-2">
        <span className="text-muted">Comentario (opcional)</span>
        <input id="turno-nota" value={nota} onChange={(e) => { setNota(e.target.value); setListo(false); }} placeholder="Ej: tiene pelos de perro en los asientos" className={field} />
      </label>

      {!listo ? (
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-strong sm:col-span-2">
          <CalendarCheck className="size-4" aria-hidden /> Reservar turno
        </button>
      ) : (
        <div className="grid gap-3 rounded-2xl border border-brand/40 bg-brand/10 p-4 text-sm sm:col-span-2">
          <p className="font-semibold">Último paso: mandanos el turno por WhatsApp</p>
          <pre className="whitespace-pre-wrap font-sans text-xs text-muted">{mensaje}</pre>
          <a
            href={waLink(mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <MessageCircle className="size-4" aria-hidden /> Enviar por WhatsApp
          </a>
          <p className="text-xs text-muted">Te confirmamos el turno por el mismo chat.</p>
        </div>
      )}
    </form>
  );
}
