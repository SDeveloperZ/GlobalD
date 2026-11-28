"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { CarDropMenu, type CarItem } from "@/components/ui/car-drop-menu";
import { PRECIOS, waLink } from "@/lib/negocio";

const vehiculos: CarItem[] = [
  { id: "auto", name: "Auto", subtitle: PRECIOS.auto, description: `auto, lavado ${PRECIOS.auto}`, body: "hatch", color: "#c8312b", examples: "Sedanes y hatchbacks" },
  { id: "moto", name: "Motos", subtitle: PRECIOS.moto, description: `moto, lavado ${PRECIOS.moto}`, body: "moto", color: "#3a8fdb", examples: "Todas las motos" },
  { id: "camioneta", name: "Camionetas", subtitle: PRECIOS.camioneta, description: `camioneta, lavado ${PRECIOS.camioneta}`, body: "suv", color: "#2a2c31", examples: "Duster, EcoSport, S10, Spin y similares" },
  { id: "utilitario", name: "Utilitarios", subtitle: PRECIOS.utilitario, description: `utilitario, lavado ${PRECIOS.utilitario}`, body: "van", color: "#eef0f2", examples: "Partner, Kangoo, Fiorino y similares" },
  { id: "altagama", name: "Alta gama", subtitle: PRECIOS.altaGama, description: `alta gama, lavado ${PRECIOS.altaGama}`, body: "raptor", color: "#d8572a", examples: "Hilux, Ranger, RAM, Amarok, Toro y similares" },
];

const nombres: Record<string, string> = { auto: "mi auto", moto: "mi moto", camioneta: "mi camioneta", utilitario: "mi utilitario", altagama: "mi camioneta (alta gama)" };

export function PriceMenu() {
  const [value, setValue] = React.useState("auto");
  const v = vehiculos.find((x) => x.id === value) ?? vehiculos[0];
  return (
    <div className="mx-auto max-w-5xl">
      <CarDropMenu items={vehiculos} value={value} onValueChange={setValue} />
      <div className="mt-4 flex justify-center">
        <a
          href={waLink(`Hola! Quiero lavar ${nombres[v.id]}, ¿tienen lugar hoy?`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-strong"
        >
          <MessageCircle className="size-4" aria-hidden />
          Quiero lavar {nombres[v.id]} · {v.subtitle}
        </a>
      </div>
    </div>
  );
}
