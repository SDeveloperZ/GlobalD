"use client";

import * as React from "react";
import { MoveHorizontal } from "lucide-react";

export interface ParAntesDespues {
  id: string;
  titulo: string;
  antes: string;
  despues: string;
}

/** Comparador antes/después: arrastrá la barra (o usá las flechas del teclado). */
export function BeforeAfter({ par }: { par: ParAntesDespues }) {
  const [pos, setPos] = React.useState(50);
  const ref = React.useRef<HTMLDivElement>(null);
  const dragging = React.useRef(false);

  const moveTo = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <figure className="grid gap-3">
      <div
        ref={ref}
        className="relative aspect-[3/4] w-full cursor-ew-resize touch-none overflow-hidden rounded-3xl ring-1 ring-line select-none"
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          moveTo(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <img src={par.despues} alt={`${par.titulo}: después del lavado`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        <img
          src={par.antes}
          alt={`${par.titulo}: antes del lavado`}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          draggable={false}
        />
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">Antes</span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">Después</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)]" style={{ left: `${pos}%` }} />
        <button
          type="button"
          role="slider"
          aria-label={`Comparar antes y después: ${par.titulo}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
          }}
          className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-background shadow-xl outline-none focus-visible:ring-4 focus-visible:ring-brand/60"
          style={{ left: `${pos}%` }}
        >
          <MoveHorizontal className="size-5" aria-hidden />
        </button>
      </div>
      <figcaption className="text-center text-sm font-semibold">{par.titulo}</figcaption>
    </figure>
  );
}
