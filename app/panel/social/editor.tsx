"use client";

import { useState } from "react";
import { limites, type Red } from "@/app/lib/social/tipos";

/**
 * Area de texto con contador vivo.
 *
 * El contador no es un adorno: Threads corta en 500 caracteres y el
 * dispatcher rechaza el post antes de mandarlo. Sin ver el numero mientras
 * escribes, te enteras del problema cuando ya lo aprobaste.
 */
export function AreaConContador({
  etiqueta,
  nombre,
  red,
  valor,
  filas = 8,
}: {
  etiqueta: string;
  nombre: string;
  red: Red;
  valor: string;
  filas?: number;
}) {
  const [texto, setTexto] = useState(valor);
  const maximo = limites[red];
  const restantes = maximo - texto.length;
  const pasado = restantes < 0;

  return (
    <label className="grid gap-1.5 text-xs font-semibold text-gray-400">
      <span className="flex items-center justify-between">
        {etiqueta}
        <span
          className={`tabular-nums font-bold ${
            pasado ? "text-red-400" : restantes < maximo * 0.1 ? "text-amber-400" : "text-gray-600"
          }`}
        >
          {texto.length}/{maximo}
          {pasado && ` · sobran ${-restantes}`}
        </span>
      </span>
      <textarea
        name={nombre}
        rows={filas}
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        className={`w-full resize-y rounded-lg border bg-black px-3 py-2 text-sm leading-6 text-white outline-none transition focus:border-lime-400 ${
          pasado ? "border-red-500/70" : "border-gray-800"
        }`}
      />
    </label>
  );
}

/** Bloque plegable: la lista de borradores es larga y abrirlos todos no cabe. */
export function Plegable({
  resumen,
  children,
  abiertoPorDefecto = false,
}: {
  resumen: React.ReactNode;
  children: React.ReactNode;
  abiertoPorDefecto?: boolean;
}) {
  return (
    <details
      open={abiertoPorDefecto}
      className="group rounded-lg border border-gray-800 bg-gray-950 open:border-gray-700"
    >
      <summary className="cursor-pointer list-none px-5 py-4 transition hover:bg-gray-900/50">
        {resumen}
      </summary>
      <div className="border-t border-gray-800 px-5 py-4">{children}</div>
    </details>
  );
}
